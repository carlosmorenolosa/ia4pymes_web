"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { AnchorLink } from "@/components/anchor-link"
import { ThreeAnimatedChip } from "@/components/hero-chip-client"

const COPY = {
  es: {
    titleStart: "IA para pymes que reduce costes y",
    titleAccent: "multiplica",
    titleEnd: "márgenes",
    subStart: "Tu negocio no necesita más herramientas. Necesita",
    subAccent: "mejor software",
    entity: "es una empresa de desarrollo de software especializada en inteligencia artificial: diseñamos y desarrollamos",
    offer: "software a medida, agentes de IA privados y automatizaciones de procesos",
    audience: "para pequeñas y medianas empresas en España. Calculamos el ROI de tu proyecto antes de escribir la primera línea de código.",
    primary: { href: "/#consultoria", label: "Reservar consultoría" },
    secondary: { href: "/#ejemplos", label: "Explorar ejemplos" },
  },
  en: {
    titleStart: "AI for SMEs to cut costs and",
    titleAccent: "multiply",
    titleEnd: "margins",
    subStart: "Your business does not need more tools. It needs",
    subAccent: "better software",
    entity: "is a software development company specialized in artificial intelligence: we design and build",
    offer: "custom software, private AI agents, and process automation",
    audience: "for small and medium-sized businesses in Spain. We calculate your project's ROI before writing a single line of code.",
    primary: { href: "/en#consultoria", label: "Book a consultation" },
    secondary: { href: "/en#ejemplos", label: "Explore examples" },
  },
}

export function HomeHero({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = COPY[lang]
  // decided after mount: the server cannot know the user agent, and a mismatch here
  // makes React throw a hydration error instead of just swapping the visual
  const [isBot, setIsBot] = useState(false)
  useEffect(() => {
    setIsBot(!!(window as any).__IS_BOT)
  }, [])

  return (
    <div className="nx">
      <section id="inicio" className="nx-hero" aria-labelledby="hero-heading">
        <div className="wrap">
          {/* The subtitle stays inside the H1: it is part of the indexed page heading */}
          <h1 id="hero-heading">
            <b className="nx-title">
              {t.titleStart} <span>{t.titleAccent}</span> {t.titleEnd}
            </b>{" "}
            <b className="nx-sub">
              {t.subStart} <em>{t.subAccent}</em>.
            </b>
          </h1>
          <p className="lead">
            <strong>IA4PYMES</strong> {t.entity} <strong>{t.offer}</strong> {t.audience}
          </p>
          <div className="nx-cta">
            <AnchorLink href={t.primary.href} className="btn btn-p">
              {t.primary.label}
              <ArrowRight size={17} aria-hidden="true" />
            </AnchorLink>
            <AnchorLink href={t.secondary.href} className="btn btn-g">
              {t.secondary.label}
            </AnchorLink>
          </div>
          <div className="mt-14 flex items-center justify-center w-full perspective-[1000px]">
            <div className="w-full max-w-sm sm:max-w-md min-h-[360px] text-left">
              {isBot ? (
                <div className="w-full max-w-sm aspect-[380/540] bg-slate-100 border-2 border-slate-200/80 rounded-[40px] mx-auto flex items-center justify-center text-slate-600 font-semibold">
                  IA4PYMES Chatbot
                </div>
              ) : (
                <ThreeAnimatedChip visible={true} lang={lang} />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
