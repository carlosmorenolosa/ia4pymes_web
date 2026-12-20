import { ArrowRight, Check, Clock } from "lucide-react"

const LANDING = "https://presupuestos.ia4pymes.tech"

const i18n = {
  es: {
    id: "presupuestos",
    badge: "Próximamente",
    badgeNote: "En desarrollo",
    heading: "Presupuestos de obra con ",
    headingHighlight: "tus propios precios",
    subtitle:
      "Pasas el desglose de la obra nueva y sale un borrador con los precios que ya cobraste en obras anteriores. Tú solo lo revisas y lo ajustas.",
    steps: [
      {
        title: "Sube tus obras anteriores",
        desc: "En Excel o PDF, tal cual. Cada partida entra en tu historial con su precio.",
      },
      {
        title: "Sube el desglose de la obra nueva",
        desc: "El PDF que te manda el estudio de arquitectura, sin tocarlo.",
      },
      {
        title: "Revisa el borrador",
        desc: "La IA busca, partida a partida, la más parecida que ya has cobrado y trae tu precio, con la obra de la que sale. Las líneas sin coincidencia cercana te las marca para que las valores tú.",
      },
    ],
    planLabel: "Plan único",
    priceNote: "Precio previsto",
    price: "29 €",
    perMonth: "/mes + IVA",
    trial: "Previsto al lanzamiento: 14 días de prueba gratis y sin permanencia.",
    points: [
      "Cada precio indica la obra de la que sale",
      "Tu historial es privado y no se mezcla con el de otras empresas",
    ],
    primary: { label: "Apúntate a la lista de espera", href: `${LANDING}/#empezar` },
    secondary: { label: "Ver cómo funciona", href: `${LANDING}/#como-funciona` },
  },
  en: {
    id: "estimates",
    badge: "Coming soon",
    badgeNote: "In development",
    heading: "Construction estimates with ",
    headingHighlight: "your own prices",
    subtitle:
      "Hand over the bill of quantities for a new job and get a draft priced with what you already charged on past ones. You just review and adjust it.",
    steps: [
      {
        title: "Upload your past jobs",
        desc: "Excel or PDF, just as they are. Every line item goes into your history with its price.",
      },
      {
        title: "Upload the new job's quantities",
        desc: "The PDF the architecture studio sends you, with no editing.",
      },
      {
        title: "Review the draft",
        desc: "The AI looks item by item for the closest one you have already priced and brings your price, along with the job it comes from. Lines with no close match are flagged so you can price them yourself.",
      },
    ],
    planLabel: "Single plan",
    priceNote: "Planned price",
    price: "€29",
    perMonth: "/month + VAT",
    trial: "Planned for launch: 14-day free trial and no minimum term.",
    points: [
      "Each price shows the job it comes from",
      "Your history is private and never mixed with other companies' data",
    ],
    primary: { label: "Join the waitlist", href: `${LANDING}/en#empezar` },
    secondary: { label: "See how it works", href: `${LANDING}/en#como-funciona` },
  },
}

export function BudgetProductSection({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = i18n[lang]

  return (
    <section id={t.id} className="py-16 sm:py-24 bg-white relative overflow-hidden scroll-mt-16" aria-labelledby={`${t.id}-heading`}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start text-center lg:text-left">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm font-bold text-blue-700">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>{t.badge}</span>
                <span className="text-blue-500 font-medium">· {t.badgeNote}</span>
              </div>
              <h2
                id={`${t.id}-heading`}
                className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-[1.1]"
              >
                {t.heading}
                <span className="text-blue-600">{t.headingHighlight}</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-[70ch] mx-auto lg:mx-0">{t.subtitle}</p>
            </div>

            <ol className="space-y-4 text-left">
              {t.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4 items-start bg-slate-50 border border-slate-200/60 rounded-2xl p-5">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-blue-600 text-white font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{step.title}</h3>
                    <p className="text-slate-600 text-base mt-1 max-w-[70ch]">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 w-full">
            <div className="bg-slate-50 rounded-[2rem] border border-slate-200 p-8 text-left space-y-6">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500">{t.planLabel}</p>
                <p className="text-sm text-slate-500 mt-1">{t.priceNote}</p>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-5xl font-black text-slate-900">{t.price}</span>
                  <span className="text-lg font-bold text-slate-600">{t.perMonth}</span>
                </p>
                <p className="text-base text-slate-600 mt-2">{t.trial}</p>
              </div>

              <ul className="space-y-3">
                {t.points.map((point) => (
                  <li key={point} className="flex gap-3 items-start text-slate-700 text-base">
                    <Check className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3">
                <a
                  href={t.primary.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-4 text-base transition-colors"
                >
                  {t.primary.label}
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href={t.secondary.href}
                  className="inline-flex items-center justify-center rounded-lg text-blue-600 hover:text-blue-800 font-bold px-6 py-3 text-base hover:underline"
                >
                  {t.secondary.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
