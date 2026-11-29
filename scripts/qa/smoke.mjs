#!/usr/bin/env node
/**
 * QA smoke suite.
 *
 * Covers the five pages a visitor lands on, every link they can follow from
 * those pages, the anchors inside them, and the widgets that need JavaScript:
 * cookie banner, mobile menu, header CTA, language switch, FAQ, calculator,
 * contact form and chat.
 *
 * The form and the chat are exercised against intercepted responses, so the
 * suite never sends an email and never calls the real chatbot backend. The
 * endpoints themselves are checked separately with curl.
 *
 * Usage:
 *   pnpm qa:smoke                 build required; owns the server lifecycle
 *   QA_BASE_URL=http://host:port pnpm qa:smoke     against a running server
 *   QA_CHROMIUM=/path/to/chrome pnpm qa:smoke      explicit browser binary
 */
import { spawn } from "node:child_process"
import { existsSync, readdirSync } from "node:fs"
import { createServer } from "node:net"
import { join } from "node:path"
import { chromium } from "playwright-core"

const PAGES = ["/", "/en", "/blog", "/en/blog", "/politica-privacidad"]
const VIEWPORT_DESKTOP = { width: 1440, height: 900 }
const VIEWPORT_MOBILE = { width: 390, height: 844 }
const REAL_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

const results = []
const record = (ok, name, detail = "") => {
  results.push({ ok, name, detail })
  console.log(`  ${ok ? "OK   " : "FALLO"} ${name}${detail ? `  (${detail})` : ""}`)
}

/* ------------------------------------------------------------------ browser */

function findChromium() {
  if (process.env.QA_CHROMIUM) return process.env.QA_CHROMIUM
  const candidates = []

  // Playwright's own cache, newest build first.
  const cache = process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "ms-playwright")
  if (cache && existsSync(cache)) {
    for (const dir of readdirSync(cache).filter((d) => d.startsWith("chromium-")).sort().reverse()) {
      candidates.push(join(cache, dir, "chrome-win64", "chrome.exe"))
    }
  }
  // Browsers already installed on the machine: no download needed.
  candidates.push(
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  )
  const found = candidates.find((c) => c && existsSync(c))
  if (!found) {
    console.error(
      "No Chromium found. Install Chrome or Edge, or point QA_CHROMIUM at a browser binary.",
    )
    process.exit(2)
  }
  return found
}

/* ------------------------------------------------------------------- server */

function freePort() {
  return new Promise((resolve, reject) => {
    const srv = createServer()
    srv.on("error", reject)
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address()
      srv.close(() => resolve(port))
    })
  })
}

async function waitForServer(base, timeoutMs = 90000) {
  const started = Date.now()
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(base, { redirect: "manual" })
      if (res.status > 0) return true
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  return false
}

async function startServer() {
  if (process.env.QA_BASE_URL) {
    const base = process.env.QA_BASE_URL.replace(/\/$/, "")
    if (!(await waitForServer(base, 15000))) {
      console.error(`QA_BASE_URL is not responding: ${base}`)
      process.exit(2)
    }
    console.log(`Using running server at ${base}`)
    return { base, stop: async () => {} }
  }

  if (!existsSync(".next/BUILD_ID")) {
    console.error("No build found. Run `pnpm build` first, or set QA_BASE_URL.")
    process.exit(2)
  }
  const port = await freePort()
  const base = `http://127.0.0.1:${port}`
  const nextBin = join("node_modules", "next", "dist", "bin", "next")
  const child = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
    stdio: ["ignore", "pipe", "pipe"],
  })
  // next writes its startup banner on stdout; keep it out of the report.
  child.stdout.resume()
  child.stderr.resume()

  const stop = async () => {
    if (child.exitCode !== null) return
    if (process.platform === "win32") {
      await new Promise((r) => spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" }).on("exit", r))
    } else {
      child.kill("SIGTERM")
    }
    await new Promise((r) => setTimeout(r, 500))
  }

  if (!(await waitForServer(base))) {
    await stop()
    console.error("The site did not start within 90s.")
    process.exit(2)
  }
  console.log(`Started the site at ${base}`)
  return { base, stop }
}

/* ------------------------------------------------------------------- checks */

const IGNORED_CONSOLE = [/_vercel\/insights/, /Failed to load resource: the server responded with a status of 404 \(Not Found\)$/]

/** Retired URLs that must keep resolving to the page that replaced them. */
const REDIRECTS = {
  "/blog/cuanto-cuesta-automatizar-negocio-pequeno": "/blog/cuanto-cuesta-implementar-inteligencia-artificial-pyme-precios",
}

async function checkRedirects(base) {
  console.log("\n=== Redirecciones ===")
  for (const [from, to] of Object.entries(REDIRECTS)) {
    const res = await fetch(base + from, { redirect: "manual" })
    const location = res.headers.get("location") || ""
    record(res.status === 308 && location.endsWith(to), `${from} redirige`, `${res.status} ${location}`)
  }
}

/** One post per language: both templates must keep linking to related posts and to the cost guide. */
const POSTS = {
  "/blog/conectar-crm-erp-antes-de-ia-pymes": "/blog/cuanto-cuesta-implementar-inteligencia-artificial-pyme-precios",
  "/en/blog/connect-crm-erp-before-ai-smes": "/en/blog/how-much-does-it-cost-implement-ai-sme-real-prices",
}

async function checkSitemap(base) {
  console.log("\n=== Sitemap ===")
  const xml = await (await fetch(base + "/sitemap.xml")).text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  const repeated = urls.filter((u, i) => urls.indexOf(u) !== i)
  record(urls.length > 0 && repeated.length === 0, "el sitemap no repite URLs", `${urls.length} URLs, ${repeated.length} repetidas`)
}

const HOME_KEYWORD = { "/": "ia para pymes", "/en": "ai for smes" }
const SERVICE_PAGES = {
  es: ["/agentes-ia-empresas", "/desarrollo-software-a-medida-pymes", "/automatizacion-procesos-ia", "/consultoria-ia-pymes"],
  en: ["/en/ai-agents-for-business", "/en/custom-software-development-smes", "/en/ai-process-automation", "/en/ai-consulting-smes"],
}

function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]))
}

async function checkSearchCopy(base) {
  console.log("\n=== Textos y datos estructurados ===")
  for (const [path, keyword] of Object.entries(HOME_KEYWORD)) {
    const html = await (await fetch(base + path)).text()
    const text = (re) => (html.match(re)?.[0] ?? "").replace(/<[^>]+>/g, "").toLowerCase()
    record(text(/<title>.*?<\/title>/s).includes(keyword), `${path} lleva "${keyword}" en el título`)
    record(text(/<h1.*?<\/h1>/s).includes(keyword), `${path} lleva "${keyword}" en el h1`)
    record(
      !/ROI estimado|estimated ROI/i.test(html) && /(Gestionan más de|more than) 270/.test(html),
      `${path} muestra los casos sin ROI estimado`,
    )
    const schemas = jsonLd(html)
    const all = JSON.stringify(schemas)
    record(!all.includes("600-000-000") && !all.includes("aggregateRating"), `${path} no marca teléfono ficticio ni valoraciones propias`)
    record(schemas.filter((x) => x["@type"] === "Organization").length === 1, `${path} declara una sola Organization`)
    record(schemas.find((x) => x["@type"] === "WebSite")?.inLanguage === (path === "/" ? "es-ES" : "en"), `${path} declara su idioma en WebSite`)
  }
  for (const [lang, paths] of Object.entries(SERVICE_PAGES)) {
    const steps = []
    for (const path of paths) {
      const html = await (await fetch(base + path)).text()
      const block = html.match(/aria-labelledby="process-heading".*?<\/section>/s)?.[0] ?? ""
      steps.push(...[...block.matchAll(/<h[23][^>]*>(.*?)<\/h[23]>/gs)].map((m) => m[1].replace(/<[^>]+>/g, "")))
    }
    record(steps.length === 12 && new Set(steps).size === 12, `los servicios (${lang}) tienen un proceso propio`, `${new Set(steps).size} de ${steps.length} títulos distintos`)
  }
}

/** Facts and entities must read the same for people, search engines and AI assistants. */
async function checkConsistency(base) {
  console.log("\n=== Coherencia SEO y GEO ===")
  const get = async (path) => (await fetch(base + path)).text()
  const forbidden = /cero alucinaciones|zero hallucinations|300 ?ms|no necesita más IA|does not need more AI/i
  for (const path of ["/llms.txt", "/llms-full.txt", "/", "/en", ...SERVICE_PAGES.es, ...SERVICE_PAGES.en]) {
    const text = await get(path)
    record(!forbidden.test(text), `${path} no hace promesas retiradas`, text.match(forbidden)?.[0] ?? "")
  }
  for (const [lang, paths] of Object.entries(SERVICE_PAGES)) {
    for (const path of paths) {
      const html = await get(path)
      const main = html.match(/<main.*?<\/main>/s)?.[0] ?? ""
      record(main.includes("<h1"), `${path} tiene el h1 dentro de main`)
      record(paths.every((p) => p === path || main.includes(`href="${p}"`)), `${path} enlaza los otros servicios`)
      const faq = jsonLd(html).find((x) => x["@type"] === "FAQPage")?.mainEntity ?? []
      const headings = (main.match(/<h3[^>]*><button/g) || []).length
      record(faq.length > 0 && headings === faq.length, `${path} marca sus preguntas como encabezados`, `${headings} de ${faq.length}`)
      const services = jsonLd(html).filter((x) => x["@type"] === "Service")
      record(services.length === 1 && services[0].provider["@id"]?.endsWith("/#organization"), `${path} declara un solo Service unido a la organización`)
      record(/una estimación de|an estimate of/.test(main) && /si contratas|if you hire us/i.test(main), `${path} (${lang}) explica estimación y plazos`)
    }
  }
  for (const path of ["/", "/en"]) {
    const html = await get(path)
    const schemas = jsonLd(html)
    record(!schemas.some((x) => ["LocalBusiness", "ProfessionalService"].includes(x["@type"]) || x.potentialAction), `${path} no repite la entidad ni declara un buscador inexistente`)
    const faq = schemas.find((x) => x["@type"] === "FAQPage")?.mainEntity ?? []
    record(faq.length === 9 && (html.match(/<h3[^>]*><button/g) || []).length === 9, `${path} tiene sus 9 preguntas como encabezados`, String(faq.length))
  }
}

/** The pages must stay light: no repeated blocks, and never the whole blog in the browser bundle. */
async function checkWeight(browser, base) {
  console.log("\n=== Peso y ruido ===")
  for (const path of ["/", "/en", "/agentes-ia-empresas", "/en/ai-agents-for-business"]) {
    const page = await browser.newPage({ viewport: VIEWPORT_DESKTOP })
    let largest = 0
    const pending = []
    page.on("response", (res) => {
      if (res.request().resourceType() === "script" && res.url().startsWith(base)) {
        pending.push(res.body().then((b) => { largest = Math.max(largest, b.length) }).catch(() => {}))
      }
    })
    await page.goto(base + path, { waitUntil: "load" })
    for (let i = 0; i < 24; i++) {
      await page.evaluate(() => scrollBy(0, 800))
      await page.waitForTimeout(80)
    }
    await page.waitForTimeout(1000)
    await Promise.all(pending)
    record(largest > 0 && largest < 1_000_000, `${path} no descarga el blog entero`, `mayor script: ${Math.round(largest / 1024)} KB sin comprimir`)
    await page.close()
  }
  for (const path of ["/", "/en"]) {
    const html = await (await fetch(base + path)).text()
    record(!html.includes('id="newsletter"') && html.includes('href="https://newsletter.ia4pymes.tech"'), `${path} deja la newsletter solo en el pie`)
    record(!html.includes("#newsletter"), `${path} no enlaza una sección retirada`)
  }
}

/** The founders appear where the session is sold, and no copy implies a larger team. */
async function checkFounders(base) {
  console.log("\n=== Fundadores ===")
  const team = /nuestros ingenieros|equipo interno|in-house team|our engineers|quien programa tu proyecto|people who code/i
  for (const path of ["/", "/en", ...SERVICE_PAGES.es, ...SERVICE_PAGES.en, "/llms.txt"]) {
    const text = await (await fetch(base + path)).text()
    record(!team.test(text), `${path} no sugiere un equipo mayor`, text.match(team)?.[0] ?? "")
  }
  for (const path of ["/", "/en", "/consultoria-ia-pymes", "/en/ai-consulting-smes"]) {
    const html = await (await fetch(base + path)).text()
    const block = html.match(/data-founders.*?<\/dl>/s)?.[0] ?? ""
    record(block.includes("Alejandro") && block.includes("Carlos"), `${path} presenta a los dos fundadores`)
  }
}

/** Legal and blog pages share the art direction of the home and the service pages. */
const STYLED = {
  "/aviso-legal": "/en/legal-notice",
  "/politica-privacidad": "/en/privacy-policy",
  "/politica-cookies": "/en/cookie-policy",
  "/terminos": "/en/terms",
  "/blog": "/en/blog",
  "/blog/conectar-crm-erp-antes-de-ia-pymes": "/en/blog/connect-crm-erp-before-ai-smes",
}

async function checkArtDirection(browser, base) {
  console.log("\n=== Sintonía visual ===")
  const page = await browser.newPage({ viewport: VIEWPORT_MOBILE })
  for (const [es, en] of Object.entries(STYLED)) {
    for (const [path, other] of [[es, en], [en, es]]) {
      await page.goto(base + path, { waitUntil: "load" })
      const info = await page.evaluate((target) => {
        const rgb = (v) => (v.match(/[\d.]+/g) || []).map(Number)
        const bright = (el) => {
          for (let n = el; n; n = n.parentElement) {
            const c = rgb(getComputedStyle(n).backgroundColor)
            if (c.length === 3 || c[3] > 0.9) return (c[0] + c[1] + c[2]) / 3
          }
          return 255
        }
        const h1 = document.querySelector(".nx-hero h1")
        const body = document.querySelector("article p, main section:not(.nx-hero):not(.svc-cta) p")
        const wide = [...document.querySelectorAll("main h1, main h2, main p, main li")].find((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest(".pg-table, .overflow-x-auto, pre"))
        return {
          hero: !!h1,
          h1s: document.querySelectorAll("h1").length,
          light: bright(document.querySelector("main")) > 200 && (!body || bright(body) > 200),
          nav: !!document.querySelector("header nav"),
          switches: !!document.querySelector(`header a[href="${target}"]`),
          icons: [...document.querySelectorAll("main h2 svg")].every((i) => !/, 0\)$|transparent/.test(getComputedStyle(i).color)),
          overflow: document.documentElement.scrollWidth > innerWidth || !!wide,
          jargon: /Retornar al|CORE_SYSTEM|Iniciar Despliegue|Start Deployment|Research Team|Leer Documento/i.test(document.body.innerText),
        }
      }, other)
      record(info.hero && info.h1s === 1 && info.light && info.nav && info.icons, `${path} comparte portada, fondo y menú con la home`, JSON.stringify(info))
      record(info.switches, `${path} cambia de idioma a su equivalente`)
      record(!info.overflow && !info.jargon, `${path} no desborda en móvil ni conserva la jerga anterior`)
    }
  }
  await page.close()
}

async function checkPostLinks(base) {
  console.log("\n=== Enlaces internos de los artículos ===")
  for (const [path, guide] of Object.entries(POSTS)) {
    const html = await (await fetch(base + path)).text()
    const block = html.match(/<nav[^>]*aria-labelledby="related-posts-heading"[\s\S]*?<\/nav>/)?.[0] ?? ""
    const links = (block.match(/<a /g) || []).length
    record(links === 4, `${path} enlaza 4 artículos relacionados`, `${links} enlaces`)
    record(html.includes(`href="${guide}"`), `${path} enlaza la guía de precios`)
  }
}

async function visitEachPage(browser, base) {
  const ctx = await browser.newContext({ viewport: VIEWPORT_DESKTOP, ignoreHTTPSErrors: true })
  const page = await ctx.newPage()
  const collected = { links: new Map(), anchors: [], console: [], sections: {} }

  console.log("\n=== Páginas: estado, HTML crítico y consola ===")
  for (const path of PAGES) {
    const errors = []
    const onConsole = (msg) => {
      if (msg.type() !== "error") return
      const text = msg.text()
      if (IGNORED_CONSOLE.some((re) => re.test(text))) return
      errors.push(text.slice(0, 120))
    }
    const onError = (err) => errors.push(`pageerror: ${String(err.message).slice(0, 100)}`)
    page.on("console", onConsole)
    page.on("pageerror", onError)

    const res = await page.goto(base + path, { waitUntil: "domcontentloaded" })
    await page.waitForTimeout(600)
    const info = await page.evaluate(() => {
      const h1 = document.querySelector("h1")
      const anchors = [...document.querySelectorAll("a[href]")]
        .map((a) => a.getAttribute("href"))
        .filter(Boolean)
      const hashIds = anchors.filter((h) => h.startsWith("#")).map((h) => h.slice(1))
      const metaDescription = document.querySelector('meta[name="description"]')
      const title = document.title
      return {
        lang: document.documentElement.lang,
        desc: metaDescription ? metaDescription.getAttribute("content") || "" : "",
        titleLength: title.length,
        h1: h1 ? h1.innerText.replace(/\s+/g, " ").trim() : "",
        sections: [...document.querySelectorAll("section[id]")].map((s) => s.id),
        body: (document.body.innerText || "").trim(),
        internal: anchors.filter((h) => h.startsWith("/")),
        hashes: hashIds,
        missingHash: hashIds.filter((id) => !document.getElementById(id)),
      }
    })

    record(res && res.status() === 200, `${path} responde 200`, res ? String(res.status()) : "sin respuesta")
    const expectedLang = path === "/en" || path.startsWith("/en/") ? "en" : "es"
    record(info.lang === expectedLang, `${path} declara su idioma`, `lang="${info.lang}"`)
    record(info.h1.length > 0, `${path} entrega su h1 en el HTML`, info.h1.slice(0, 48))
    if (path === "/" || path === "/en") {
      record(info.sections.length >= 5, `${path} entrega sus secciones`, `${info.sections.length} secciones`)
    } else {
      record(info.body.length > 400, `${path} entrega contenido en el HTML`, `${info.body.length} caracteres`)
    }
    record(info.missingHash.length === 0, `${path} no tiene anclas rotas`, info.missingHash.join(", "))
    // Google truncates around 155-160 characters, so a longer one is wasted text.
    record(
      info.desc.length >= 70 && info.desc.length <= 160,
      `${path} tiene una meta descripción que Google no corta`,
      `${info.desc.length} caracteres`,
    )
    record(info.titleLength <= 65, `${path} tiene un título que no se corta`, `${info.titleLength} caracteres`)
    record(errors.length === 0, `${path} sin errores de consola`, errors[0] || "")
    collected.sections[path] = info.sections
    for (const href of info.internal) {
      const clean = href.split("#")[0]
      if (clean && clean !== path) collected.links.set(clean, path)
    }
    collected.anchors.push(...info.hashes.map((id) => `${path}#${id}`))

    page.off("console", onConsole)
    page.off("pageerror", onError)
  }

  // Both languages must render the same sections: this is what caught the
  // English home silently missing a whole section.
  const es = collected.sections["/"] || []
  const en = collected.sections["/en"] || []
  record(
    es.length === en.length && es.length > 0,
    "las dos homes entregan el mismo número de secciones",
    `es=${es.length} en=${en.length}`,
  )

  console.log(`\n=== Enlaces internos encontrados en esas páginas (${collected.links.size}) ===`)
  let broken = []
  for (const [path, from] of collected.links) {
    try {
      const res = await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 20000 })
      if (!res || res.status() >= 400) broken.push(`${path} -> ${res ? res.status() : "?"} (desde ${from})`)
    } catch (err) {
      broken.push(`${path} no resolvió (desde ${from})`)
    }
  }
  record(broken.length === 0, "todos los enlaces internos responden", broken.slice(0, 3).join(" | "))

  await ctx.close()
}

async function checkDesktopWidgets(browser, base) {
  const ctx = await browser.newContext({ viewport: VIEWPORT_DESKTOP, userAgent: REAL_USER_AGENT })
  // The site swaps the chat for a placeholder when it detects automation.
  await ctx.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false })
  })
  const page = await ctx.newPage()

  console.log("\n=== Banner de cookies ===")
  await page.goto(base + "/", { waitUntil: "domcontentloaded" })
  const banner = page.locator("text=/Aceptar|Accept/i").first()
  const visible = await banner.waitFor({ state: "visible", timeout: 6000 }).then(() => true).catch(() => false)
  record(visible, "el banner de cookies aparece")
  if (visible) {
    await page.getByRole("button", { name: /Aceptar|Accept/i }).first().click()
    await page.waitForTimeout(700)
    const stored = await page.evaluate(() => JSON.stringify(localStorage))
    record(!(await page.locator("text=/Aceptar|Accept/i").first().isVisible().catch(() => false)), "al aceptar desaparece")
    record(/accept/i.test(stored), "el consentimiento queda guardado", stored.slice(0, 40))
  }

  console.log("\n=== Cabecera y navegación ===")
  const cta = page.locator('a[href*="#consultoria"]').first()
  record((await cta.count()) > 0, "el CTA de la cabecera apunta a consultoría")
  if (await cta.count()) {
    const llega = async () => {
      const box = await page.locator("#consultoria").boundingBox()
      return !!box && box.y < (await page.evaluate(() => window.innerHeight)) * 0.8 && box.y + box.height > 0
    }
    await cta.click()
    await page.waitForTimeout(1200)
    record(await llega(), "al pulsarlo se ve la sección de consultoría")
    // Second click from far away: the hash is already set, and that is exactly
    // the case where a plain anchor stops working.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(400)
    await cta.scrollIntoViewIfNeeded()
    await cta.click()
    await page.waitForTimeout(1200)
    record(await llega(), "y también la segunda vez que se pulsa")
  }
  await page.goto(base + "/", { waitUntil: "domcontentloaded" })
  await page.waitForTimeout(500)
  const switcher = page.locator('a[href="/en"]').first()
  record((await switcher.count()) > 0, "hay conmutador de idioma")
  if (await switcher.count()) {
    await switcher.click()
    await page.waitForTimeout(1200)
    record(page.url().includes("/en"), "el conmutador lleva a /en", page.url())
  }

  console.log("\n=== FAQ ===")
  const questions = page.locator("#faq button, #faq [role=button]")
  const nQuestions = await questions.count()
  record(nQuestions >= 5, `el FAQ tiene preguntas desplegables`, String(nQuestions))
  if (nQuestions > 0) {
    const first = questions.first()
    const before = await first.getAttribute("aria-expanded")
    await first.click()
    await page.waitForTimeout(500)
    const after = await first.getAttribute("aria-expanded")
    record(before !== after, "al pulsar una pregunta cambia su estado", `${before} -> ${after}`)
  }

  console.log("\n=== Calculadora ===")
  await page.goto(base + "/", { waitUntil: "domcontentloaded" })
  await page.waitForTimeout(800)
  await page.locator("#calculadora").scrollIntoViewIfNeeded()
  const readFigures = () =>
    page.evaluate(() => {
      const sec = document.getElementById("calculadora")
      return [...sec.querySelectorAll("span")]
        .map((s) => s.textContent.trim())
        .filter((t) => /^[\d.]+ €$/.test(t))
        .join(" / ")
    })
  const beforeFigures = await readFigures()
  const range = page.locator("#calculadora input[type=range]").first()
  await range.focus()
  for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowRight")
  await page.waitForTimeout(800)
  record(beforeFigures !== (await readFigures()), "mover un campo cambia la cifra", `${beforeFigures} -> ${await readFigures()}`)

  console.log("\n=== Formulario de contacto (respuesta simulada) ===")
  await page.route("**/api/contact", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }),
  )
  await page.goto(base + "/", { waitUntil: "domcontentloaded" })
  await page.waitForTimeout(900)
  const form = page.locator("#contacto")
  await form.scrollIntoViewIfNeeded()
  const fields = form.locator("input:visible, textarea:visible")
  const nFields = await fields.count()
  for (let i = 0; i < nFields; i++) {
    const field = fields.nth(i)
    const type = (await field.getAttribute("type")) || "text"
    if (type === "email") await field.fill("qa@example.com")
    else if (type === "tel") await field.fill("600123456")
    else if (type === "checkbox") await field.check({ force: true })
    else if (type !== "hidden") {
      const tag = await field.evaluate((el) => el.tagName.toLowerCase())
      await field.fill(tag === "textarea" ? "Mensaje de prueba automatizada con longitud suficiente." : "Datos QA")
    }
  }
  const select = form.locator("select")
  if (await select.count()) await select.first().selectOption({ index: 1 })
  await form.locator("button[type=submit]").click()
  await page.waitForTimeout(1500)
  record(
    (await page.locator("text=/Solicitud Enviada|Request Sent/i").count()) > 0,
    "el formulario envía y muestra la confirmación",
    `${nFields} campos`,
  )

  console.log("\n=== Chat (respuesta simulada) ===")
  await page.route("**/api/chat", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ response: "Respuesta de prueba del asistente." }),
    }),
  )
  await page.goto(base + "/", { waitUntil: "networkidle" })
  await page.waitForTimeout(2500)
  const input = page.locator('input[placeholder*="mensaje"], input[placeholder*="message"]').first()
  const hasChat = (await input.count()) > 0
  record(hasChat, "el chat está disponible para un visitante normal")
  if (hasChat) {
    await input.fill("¿Qué hacéis?")
    const send = page.locator('[aria-label*="Enviar"], [aria-label*="Send"]').first()
    if (await send.count()) await send.click()
    else await input.press("Enter")
    await page.waitForTimeout(2000)
    record((await page.locator("text=/Respuesta de prueba del asistente/").count()) > 0, "el chat envía y pinta la respuesta")
  }

  await ctx.close()
}

async function checkMobileWidgets(browser, base) {
  const ctx = await browser.newContext({ viewport: VIEWPORT_MOBILE, userAgent: REAL_USER_AGENT })
  const page = await ctx.newPage()
  console.log("\n=== Móvil 390x844 ===")
  await page.goto(base + "/", { waitUntil: "domcontentloaded" })
  await page.waitForTimeout(1600)

  const close = page.locator("button[aria-label]").first()
  if (await close.count()) {
    const box = await close.boundingBox()
    record(!!box && box.width >= 36 && box.height >= 36, "la X de cookies tiene área táctil suficiente", box ? `${Math.round(box.width)}x${Math.round(box.height)}` : "sin caja")
  }

  const burger = page.locator('button[aria-label*="menú"], button[aria-label*="menu"]').first()
  record((await burger.count()) > 0, "hay menú hamburguesa en móvil")
  if (await burger.count()) {
    const visibles = () =>
      page.locator('a[href*="#"]:visible').count()
    const before = await visibles()
    await burger.click()
    await page.waitForTimeout(900)
    const opened = await visibles()
    record(opened > before, "el menú móvil se abre", `${before} -> ${opened} enlaces visibles`)

    if (opened > before) {
      const y0 = await page.evaluate(() => window.scrollY)
      // Una opción de navegación del menú, no el logo: una ancla concreta.
      let clicked = false
      for (const hash of ["#que-hacemos", "#proceso", "#faq", "#contacto"]) {
        const option = page.locator(`a[href*="${hash}"]:visible`).first()
        if (await option.count()) {
          await option.click({ timeout: 5000 })
          clicked = true
          break
        }
      }
      record(clicked, "el menú ofrece opciones de navegación")
      await page.waitForTimeout(1400)
      const closed = await visibles()
      const y1 = await page.evaluate(() => window.scrollY)
      record(closed === before, "al elegir una opción el menú se cierra", `${closed} enlaces visibles`)
      record(y1 !== y0 || page.url().includes("#"), "y lleva al destino", `scroll ${y0} -> ${y1}`)
    }
  }

  await ctx.close()
}

/* --------------------------------------------------------------------- main */

const browserPath = findChromium()
const server = await startServer()
const browser = await chromium.launch({ executablePath: browserPath })
let failed = true
const runGroup = async (label, fn) => {
  try {
    await fn()
  } catch (err) {
    record(false, `${label} se ejecutó sin romperse`, String(err.message || err).slice(0, 120))
  }
}
try {
  await runGroup("redirecciones", () => checkRedirects(server.base))
  await runGroup("textos", () => checkSearchCopy(server.base))
  await runGroup("coherencia", () => checkConsistency(server.base))
  await runGroup("peso", () => checkWeight(browser, server.base))
  await runGroup("fundadores", () => checkFounders(server.base))
  await runGroup("sintonía", () => checkArtDirection(browser, server.base))
  await runGroup("sitemap", () => checkSitemap(server.base))
  await runGroup("enlaces de artículos", () => checkPostLinks(server.base))
  await runGroup("páginas y enlaces", () => visitEachPage(browser, server.base))
  await runGroup("widgets de escritorio", () => checkDesktopWidgets(browser, server.base))
  await runGroup("widgets de móvil", () => checkMobileWidgets(browser, server.base))
  failed = results.some((r) => !r.ok)
} finally {
  await browser.close().catch(() => {})
  await server.stop()
}

const total = results.length
const bad = results.filter((r) => !r.ok)
console.log(`\n================ RESUMEN ================`)
console.log(`comprobaciones  ${total - bad.length}/${total}`)
if (bad.length) {
  console.log("\nfallos:")
  for (const f of bad) console.log(`  - ${f.name}${f.detail ? `: ${f.detail}` : ""}`)
}
console.log(bad.length === 0 ? "\nTodo correcto." : `\n${bad.length} fallo(s).`)
process.exit(failed ? 1 : 0)
