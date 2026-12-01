import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { CONSTRUCTION_LANDING } from "@/lib/construction"

const COPY = {
  es: {
    lead: "Pasa de la teoría a la",
    highlight: "ejecución",
    text: "En una sesión de 60 minutos sabrás si tu proyecto es viable, cómo se haría y una estimación de fases y costes. Si en los primeros 15 minutos vemos que la IA no encaja en tu negocio, te devolvemos el 100%. Si desarrollamos el proyecto, te descontamos la sesión.",
    href: "/#consultoria",
    label: "Reservar Consultoría",
  },
  en: {
    lead: "From theory to",
    highlight: "execution",
    text: "In a 60-minute session you find out whether your project is viable, how it would be done and an estimate of phases and costs. If in the first 15 minutes we see that AI does not fit your business, we refund 100%. If we build the project, we deduct the session.",
    href: "/en#consultoria",
    label: "Book Consultation",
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
