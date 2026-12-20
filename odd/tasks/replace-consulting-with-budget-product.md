# Replace consulting with the budget-automation product
Objective: remove the paid consultation (299 EUR) from the whole site and promote the budget product landing instead. Branch: feat/replace-consulting-with-budget-product. Delivery: single branch, commits per task, push only when the user asks. Runner: pnpm build + pnpm qa:smoke.

## Specs
S1. "quiero quitar esa sección, tanto de la home como en el blog, en todas las partes que se redirija ahí" (consulting section, home and blog, every place that redirects there).
S2. "vamos a reemplazarlo por otra cosa ... una sección que hable sobre este producto y lo redirija hacia la landing, tanto en la home como en la parte del blog donde estaba la redirección de la consultoría". Landing: https://presupuestos.ia4pymes.tech/ (status "Próximamente", waitlist CTA https://presupuestos.ia4pymes.tech/#empezar, planned price 29 EUR/month + IVA, 14 days free trial planned).
S3. "Prefiero retirarla por completo" (remove the consultation entirely).
S4. "dejarlo todo como está, pero quitar solo la parte de la consultoría. Quitarlo de la manera más limpia que tenga sentido."
S5 (assumption). Copy must say the product is coming soon and use the waitlist; never claim it can be bought. Legal texts (terms, privacy) are left untouched and flagged to the user.

## Tasks
- [x] T1 (S1,S2,S4) Home ES+EN: replace ConsultingSection with product section; retarget header, hero, footers, FAQ and calculator CTAs. Route: inline.
- [x] T2 (S1,S2,S4) Blog: BlogCta -> product block; remove the 198 inline consultation links/sentences in lib/blog-data.ts. Route: inline.
- [x] T3 (S3,S4) Remove the AI consulting service: pages, redirects, sitemap, llms files, smoke test; strip the "initial consultation 299 EUR" wording from the other services and home FAQs. Route: inline.
- [x] T4 Verify: build, smoke, grep for leftovers. Route: inline.

## Log
L1 (user, 2026-12-20): "quiero quitar esa sección, tanto de la home como en el blog ... Y vamos a reemplazarlo por otra cosa. Ahora mismo estamos desarrollando un producto que es un automatizador de presupuestos ... La idea es cambiar esa sección de la consultoría por una sección que hable sobre este producto y lo redirija hacia la landing".
L2 (user): "Prefiero retirarla por completo".
L3 (user): "Yo lo que haría es dejarlo todo como está, pero quitar solo la parte de la consultoría. Quitarlo de la manera más limpia que tenga sentido."

L4 (2026-12-20): Decisions taken. CTAs that said "Reservar consultoria" now go to the home contact form ("Solicitar presupuesto"); footers link to the product section. Removed: ConsultingSection, Founders (its copy was about "la sesion"), CalIframeEmbed, both consulting pages (301 to home), the ES-only article "auditoria-tecnica-ia-empresas-como-implantar-ia" (301 to the cost guide), 198 inline blog CTAs, the 299 EUR wording in 3 services, home FAQs, llms files, sitemap, schema Offer (price 299). Rewritten: cost guide and "montar IA por tu cuenta" articles (ES+EN). Left untouched on purpose: legal texts (terms/privacy mention the consultation), free 15-minute Calendly CTAs in ~25 articles, construction free-diagnostic CTA.
L5 evidence: pnpm build OK; qa:smoke 179/179 (checks on founders and consulting pages removed with the features); /consultoria-ia-pymes and /en/ai-consulting-smes answer 308 to home; sitemap has no consulting URL; no "299 EUR"/"consultoria" text on home, services, cost guide, llms. Screenshots desktop and mobile ES/EN checked, no horizontal overflow.
