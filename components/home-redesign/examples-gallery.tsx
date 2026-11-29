"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { ExampleCards } from "./example-cards"
import { EXAMPLES_EN } from "./examples-en"

const COPY = {
  es: {
    kicker: "Ejemplos",
    title: "Ejemplos de IA para pymes: doce proyectos para tu empresa.",
    lead: "Cada uno es un ejemplo de algo que hacemos a medida. Si una tarea se repite en tu negocio, probablemente se parece a alguno de estos.",
    filterLabel: "Filtrar ejemplos",
    filters: ["Todos", "Automatización", "Agentes de IA", "Software a medida"],
    prev: "Ejemplos anteriores",
    next: "Más ejemplos",
    of: "de",
  },
  en: {
    kicker: "Examples",
    title: "Examples of AI for SMEs: twelve projects for your company.",
    lead: "Each one is an example of something we build to order. If a task keeps repeating in your business, it probably looks like one of these.",
    filterLabel: "Filter examples",
    filters: ["All", "Automation", "AI agents", "Custom software"],
    prev: "Previous examples",
    next: "More examples",
    of: "of",
  },
}

const FILTER_KEYS = ["all", "auto", "ia", "sw"]
const GAP = 18
const TICK_MS = 850

/** Draws one animation frame of a mock-up, driven by its data attributes. */
function paint(card: HTMLElement, step: number) {
  card.querySelectorAll<HTMLElement>("[data-s]").forEach((el) => el.classList.toggle("on", step >= Number(el.dataset.s)))
  card.querySelectorAll<HTMLElement>("[data-h]").forEach((el) => el.classList.toggle("off", step >= Number(el.dataset.h)))
  card.querySelectorAll<HTMLElement>("[data-w]").forEach((el) => {
    el.style.width = `${step >= 1 ? el.dataset.w : 0}%`
  })
  const bars = card.querySelector<HTMLElement>("[data-bars]")
  if (!bars) return
  const frames = (bars.dataset.bars ?? "").split("|")
  const values = frames[Math.min(step, frames.length - 1)].split(",")
  bars.querySelectorAll("i").forEach((bar, index) => {
    bar.style.height = `${values[index]}%`
    bar.style.background = Number(values[index]) < 20 ? "#DC4A3D" : index === 4 && step >= 4 ? "#14A06A" : ""
  })
}

export function ExamplesGallery({ lang = "es" }: { lang?: "es" | "en" }) {
  const copy = COPY[lang]
  const translate = useCallback((text: string) => (lang === "en" ? EXAMPLES_EN[text] ?? text : text), [lang])
  const galleryRef = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState("all")
  const [counter, setCounter] = useState("")

  const getCards = useCallback(
    () => Array.from(galleryRef.current?.querySelectorAll<HTMLElement>(".nx-ex") ?? []),
    [],
  )

  const getPage = useCallback(() => {
    const first = getCards().find((card) => !card.hidden)
    if (!first || !galleryRef.current) return { width: 1, perPage: 1 }
    const width = first.getBoundingClientRect().width + GAP
    return { width, perPage: Math.max(1, Math.round((galleryRef.current.clientWidth + GAP) / width)) }
  }, [getCards])

  const updateCounter = useCallback(() => {
    const total = getCards().filter((card) => !card.hidden).length
    const { width, perPage } = getPage()
    const first = Math.min(total - 1, Math.round((galleryRef.current?.scrollLeft ?? 0) / width)) + 1
    const last = Math.min(total, first + perPage - 1)
    setCounter(`${perPage > 1 ? `${first}–${last}` : first} ${copy.of} ${total}`)
  }, [copy.of, getCards, getPage])

  useEffect(() => {
    getCards().forEach((card) => {
      card.hidden = !(filter === "all" || card.dataset.c === filter)
    })
    if (galleryRef.current) galleryRef.current.scrollLeft = 0
    updateCounter()
  }, [filter, getCards, updateCounter])

  useEffect(() => {
    window.addEventListener("resize", updateCounter)
    return () => window.removeEventListener("resize", updateCounter)
  }, [updateCounter])

  // Only the cards on screen animate; reduced motion shows the final frame.
  useEffect(() => {
    const cards = getCards()
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => paint(card, 99))
      return
    }
    const steps = new Map(cards.map((card) => [card, 0]))
    const visible = new Set<HTMLElement>()
    cards.forEach((card) => paint(card, 0))
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        const card = entry.target as HTMLElement
        if (entry.isIntersecting) visible.add(card)
        else visible.delete(card)
      }),
      { threshold: 0.3 },
    )
    cards.forEach((card) => observer.observe(card))
    const timer = window.setInterval(() => {
      visible.forEach((card) => {
        const next = (steps.get(card) ?? 0) + 1
        const step = next > Number(card.dataset.n) + 3 ? 0 : next
        steps.set(card, step)
        paint(card, step)
      })
    }, TICK_MS)
    return () => {
      window.clearInterval(timer)
      observer.disconnect()
    }
  }, [getCards, lang])

  const slide = (direction: 1 | -1) => {
    const { width, perPage } = getPage()
    galleryRef.current?.scrollBy({ left: direction * width * perPage, behavior: "smooth" })
  }

  return (
    <div className="nx">
      <section id="ejemplos" className="nx-ej" aria-labelledby="examples-heading">
        <div className="wrap">
          <div className="nx-head">
            <span className="kick">{copy.kicker}</span>
            <h2 className="h2" id="examples-heading">{copy.title}</h2>
            <p className="lead">{copy.lead}</p>
          </div>
          <div className="nx-filt" role="group" aria-label={copy.filterLabel}>
            {FILTER_KEYS.map((key, index) => (
              <button key={key} type="button" className="nx-fb" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {copy.filters[index]}
              </button>
            ))}
          </div>
          <div className="nx-gal" ref={galleryRef} onScroll={updateCounter}>
            <ExampleCards t={translate} />
          </div>
          <div className="nx-nav">
            <button type="button" className="nx-ar" aria-label={copy.prev} onClick={() => slide(-1)}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <span aria-live="polite">{counter}</span>
            <button type="button" className="nx-ar" aria-label={copy.next} onClick={() => slide(1)}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
