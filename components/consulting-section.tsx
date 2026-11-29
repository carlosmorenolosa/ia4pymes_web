"use client"

import { useEffect } from "react"
import { ShieldCheck, HelpCircle } from "lucide-react"
import Link from "next/link"
import { Founders } from "./founders"
import { CalIframeEmbed } from "./cal-iframe-embed"

const i18n = {
  es: {
    heading: "Consultoría de IA: Diseña tu ",
    headingHighlight: "Hoja de Ruta",
    headingSuffix: " para PYMEs",
    subtitle: "En 60 minutos por videollamada sabrás si tu proyecto es viable, cómo se haría y una estimación de fases y costes. Después decides si lo haces por tu cuenta o con nosotros.",
    guarantee1Title: "Se descuenta si desarrollas con nosotros",
    guarantee1Desc: "Si después contratas el desarrollo, te descontamos el 100% de la sesión (361,79 €) del presupuesto final.",
    guarantee2Title: "Garantía de Viabilidad de 15 Minutos",
    guarantee2Desc: "Si en los primeros 15 minutos de la videollamada vemos que tu negocio no se puede beneficiar directamente de la IA, cancelamos la sesión y te reembolsamos el 100% del importe.",
    priceTitle: "Precio de la Sesión",
    price: "299 €",
    plusVat: "+ IVA",
    totalVat: "(Total: 361,79 € IVA incluido)",
    titleIframe: "Reserva tu Consultoría con IA4PYMES",
    calUrl: "https://app.eu.cal.com/ia4pymes.tech/consultoria-diagnostica-y-roadmap-de-ia?embed=true&locale=es",
    secureText: "Pasarela de pago y reserva segura",
    detailsLabel: "Qué incluye la sesión",
    detailsHref: "/consultoria-ia-pymes",
  },
  en: {
    heading: "AI Consulting: Design Your ",
    headingHighlight: "AI Roadmap",
    headingSuffix: " for SMEs",
    subtitle: "In a 60-minute video call you find out whether your project is viable, how it would be done and an estimate of phases and costs. Then you decide whether to build it yourself or with us.",
    guarantee1Title: "Deducted if you build with us",
    guarantee1Desc: "If you then hire us for development, we deduct 100% of the session (361.79 €) from the final budget.",
    guarantee2Title: "15-Minute Viability Guarantee",
    guarantee2Desc: "If in the first 15 minutes of the video call we see that your business cannot benefit from AI, we cancel the session and refund 100% of the cost.",
    priceTitle: "Session Price",
    price: "299 €",
    plusVat: "+ VAT",
    totalVat: "(Total: 361.79 € VAT included)",
    titleIframe: "Book your Consultation with IA4PYMES",
    calUrl: "https://app.eu.cal.com/ia4pymes.tech/consultoria-diagnostica-y-roadmap-de-ia?embed=true&locale=en",
    secureText: "Secure checkout and booking",
    detailsLabel: "What the session includes",
    detailsHref: "/en/ai-consulting-smes",
  }
}

export function ConsultingSection({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = i18n[lang]

  useEffect(() => {
    let originalScrollY = window.scrollY;
    let shouldLockScroll = false;
    let lockTimeout: any = null;

    const startScrollLock = () => {
      originalScrollY = window.scrollY;
      shouldLockScroll = true;
      if (lockTimeout) clearTimeout(lockTimeout);
      lockTimeout = setTimeout(() => {
        shouldLockScroll = false;
      }, 800); // Bloquear scroll temporalmente para evitar el salto automático del foco
    };

    const handleScroll = () => {
      if (shouldLockScroll) {
        if (window.scrollY !== originalScrollY) {
          window.scrollTo(0, originalScrollY);
        }
      }
    };

    // Interceptar cuando la ventana pierde el foco hacia el iframe
    window.addEventListener("blur", startScrollLock);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("blur", startScrollLock);
      window.removeEventListener("scroll", handleScroll);
      if (lockTimeout) clearTimeout(lockTimeout);
    };
  }, []);

  return (
    <section id="consultoria" className="py-16 sm:py-24 bg-white relative overflow-hidden scroll-mt-16">
      <div id="consulting" className="absolute -top-24 pointer-events-none" />
      {/* Decorative background grid (subtle) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start text-center lg:text-left">
          
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-[1.1]">
                {t.heading}<span className="text-blue-600">{t.headingHighlight}</span>{t.headingSuffix}
              </h2>
              <p className="text-xl sm:text-xl text-slate-600 leading-relaxed max-w-[70ch] mx-auto lg:mx-0">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-3 gap-y-1">
              <span className="sr-only">{t.priceTitle}</span>
              <span className="text-3xl sm:text-5xl font-black text-slate-900">{t.price}</span>
              <span className="text-xl font-bold text-slate-600">{t.plusVat}</span>
              <span className="text-base text-slate-600">{t.totalVat}</span>
            </div>

            <Founders lang={lang} />

            <div className="space-y-4">
              <div className="flex gap-4 items-start text-center lg:text-left bg-blue-50/50 border-blue-100/60 rounded-2xl p-5">
                <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-base">{t.guarantee1Title}</h4>
                  <p className="text-slate-600 text-base mt-1 max-w-[70ch]">
                    {t.guarantee1Desc}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start text-center lg:text-left bg-slate-50 border-slate-200/60 rounded-2xl p-5">
                <HelpCircle className="w-8 h-8 text-slate-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-base">{t.guarantee2Title}</h4>
                  <p className="text-slate-600 text-base mt-1 max-w-[70ch]">
                    {t.guarantee2Desc}
                  </p>
                </div>
              </div>
            </div>

            <Link href={t.detailsHref} className="inline-block text-blue-600 hover:text-blue-800 text-base font-bold hover:underline">
              {t.detailsLabel}
            </Link>
          </div>

          <div id="cal-booking-widget-container" className="lg:col-span-6 w-full relative">
            <div className="w-full bg-slate-50 rounded-[2.5rem] border border-slate-200 overflow-hidden relative">
              <div className="h-12 bg-slate-100 border-b border-slate-200 flex items-center px-6 gap-2">
                <span className="w-2.5 h-2.5 rounded-lg bg-slate-300 block"></span>
                <span className="w-2.5 h-2.5 rounded-lg bg-slate-300 block"></span>
                <span className="w-2.5 h-2.5 rounded-lg bg-slate-300 block"></span>
                <span className="text-xs font-semibold text-slate-600 ml-4 select-none">{t.secureText}</span>
              </div>
              
              <div className="w-full bg-white" style={{ height: "720px" }}>
                <CalIframeEmbed url={t.calUrl} title={t.titleIframe} lang={lang} />
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

