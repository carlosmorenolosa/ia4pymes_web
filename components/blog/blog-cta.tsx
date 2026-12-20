import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { CONSTRUCTION_LANDING } from "@/lib/construction"

const COPY = {
  es: {
    lead: "Presupuestos de obra con",
    highlight: "tus propios precios",
    text: "Estamos desarrollando una herramienta para constructoras y empresas de reformas. Subes tus presupuestos anteriores y el desglose de la obra nueva, y te devuelve un borrador con los precios que ya cobraste. Todavía no está abierta: puedes apuntarte a la lista de espera.",
    href: "https://presupuestos.ia4pymes.tech/#empezar",
    label: "Apúntate a la lista de espera",
  },
  en: {
    lead: "Construction estimates with",
    highlight: "your own prices",
    text: "We are building a tool for construction and renovation companies. You upload your past estimates and the bill of quantities for a new job, and it returns a draft priced with what you already charged. It is not open yet: you can join the waitlist.",
    href: "https://presupuestos.ia4pymes.tech/en#empezar",
    label: "Join the waitlist",
  },
} as const

const CONSTRUCTION_COPY = {
  es: {
    lead: "Menos papeleo,",
    highlight: "más obra",
    text: "En un diagnóstico gratuito de 30 minutos por videollamada vemos qué parte del papeleo de tu constructora o empresa de reformas se puede automatizar. Sin compromiso.",
    href: CONSTRUCTION_LANDING,
    label: "Pedir diagnóstico gratuito",
  },
  en: {
    lead: "Less paperwork,",
    highlight: "more building",
    text: "In a free 30-minute video call we look at which part of your construction or renovation company's paperwork can be automated. No commitment. The booking page is in Spanish.",
    href: CONSTRUCTION_LANDING,
    label: "Book the free diagnostic",
  },
} as const

export function BlogCta({ lang, variant }: { lang: "es" | "en"; variant?: "construction" }) {
  const copy = (variant === "construction" ? CONSTRUCTION_COPY : COPY)[lang]

  return (
    <section className="svc-cta py-20 sm:py-28" aria-labelledby="blog-cta-heading">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <header className="text-center">
          <h2 id="blog-cta-heading" className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-6">
            {copy.lead} <span className="text-blue-600">{copy.highlight}</span>
          </h2>
          <p className="text-base sm:text-xl leading-relaxed mb-10 max-w-[60ch] mx-auto">{copy.text}</p>
          <Link
            href={copy.href}
            className="inline-flex items-center justify-center gap-3 bg-blue-600 text-white font-bold px-8 py-4 text-base"
          >
            {copy.label}
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </header>
      </div>
    </section>
  )
}
