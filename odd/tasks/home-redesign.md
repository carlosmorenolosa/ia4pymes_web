# Home redesign (ES + EN)
Branch: feat/home-redesign. Delivery: ask-on-risk. No unit test runner; checks: tsc (compare with base), next build, scripts/qa/smoke.mjs, screenshots.
Design source: https://claude.ai/artifact/N11roBTUd8ceTE6zR3nzJs

## Specs
- S1: "cambia la home tanto en español como en inglés" following the design.
- S2: "mete lo de la franja de integraciones" in both homes.
- S3: "y galeria de ejemplos" (12 cards, filters, 3-up carousel, step animations), server-rendered text, both languages.
- S4: "pon los colros y la fuente también": design colors; fonts are Inter and Geist Mono (already loaded), used as the design uses them.
- S5 (accepted proposal): keep the hero sentences "IA4PYMES es una empresa de desarrollo de software especializada en inteligencia artificial" and "en España".
- Constraints: keep URLs, heading hierarchy, structured data. Keep the 3D chip (removal was not requested). Styles scoped to the homes.

- S6: apply "el mismo estilo de textos y fuentes y colores" to the four service pages (ES and EN).

## Tasks
- T1 (S4) design tokens and visual layer — inline — done (see commit "feat(home)")
- T2 (S1, S4, S5) hero ES/EN — inline — done (see commit "feat(home)")
- T3 (S2) integrations strip — inline — done (see commit "feat(home)")
- T4 (S3) examples gallery — inline — done (see commit "feat(home)")
- T5 (S4) update DESIGN.md (design introduces gradients it currently bans) — inline — done (see commit "feat(home)")

- T6 (S6) service pages — inline — done

## Log
- L1: "sí, cambia la home tanto en español como en inglés, mete lo de la franja de integraciones y galeria de ejemplos, y pon los colros y la fuente también."
- L2: Evidence: next build ok; qa:smoke 57/57; browser check ES/EN desktop and mobile (gallery paging, filters, one h1, no horizontal overflow). tsc: no errors in new files or both home pages.
- L3: Not ported: cursor spotlight, methodology progress line, card scroll-reveal (existing FadeIn kept). Header opacity tweak not re-captured visually. components/hero-es.tsx is now only used by the orphan home-hero-wrapper.
- L4: Risk: none.
- L5: "claro pero a estas paginaas: [Agentes de IA para empresas, Software a medida, Automatización de procesos, Consultoría de IA], habra que aplicarlees el mismo estilo de textos y fuentes y colores no? cambiaalo"
- L6: user reported unreadable text at the bottom of the contact section ("esto se ve muy mal"). Fixed trust indicators and back link; also narrowed the intro rule that had washed out the privacy note. qa:smoke 57/57; recaptured ES/EN.
- L7: user reported the final "y" of "multiply" looked clipped. Gradient paint area widened on hero and h2 spans. qa:smoke 57/57; 2x zoom captures checked.
- L8: user: "me gusta, pues mergea a main y publica, asegurate de noo romper nada del SEO ni del GEO ni de redirecciones de links". Compared 418 sitemap URLs main vs branch: status, lang, title, meta, canonical/alternate, JSON-LD, H1, internal link status, redirects, robots, llms, sitemap and security headers unchanged. Only home headings/links added; only old hero button labels removed. Fixed first: H1 subtitle and "de procesos".
