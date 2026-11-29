const COPY = {
  es: {
    heading: "En la sesión estamos los dos fundadores",
    people: [
      { name: "Alejandro", role: "Negocio", text: "Ve contigo qué necesitas y si compensa hacerlo." },
      { name: "Carlos", role: "Ingeniero de inteligencia artificial", text: "Te dice cómo se haría y lo desarrolla." },
    ],
  },
  en: {
    heading: "Both founders join the session",
    people: [
      { name: "Alejandro", role: "Business", text: "Looks at what you need and whether it is worth doing." },
      { name: "Carlos", role: "Artificial intelligence engineer", text: "Tells you how it would be done, and builds it." },
    ],
  },
} as const

/** Who the client meets in the consultation. First names only, by the company's choice. */
export function Founders({ lang = "es", className = "" }: { lang?: "es" | "en"; className?: string }) {
  const copy = COPY[lang]

  return (
    <div className={`text-left ${className}`} data-founders>
      <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-4">{copy.heading}</h3>
      <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
        {copy.people.map((person) => (
          <div key={person.name} className="border-l-2 border-blue-600 pl-4">
            <dt className="text-base text-slate-900">
              <strong className="block font-bold">{person.name}</strong>
              <span className="block text-slate-600">{person.role}</span>
            </dt>
            <dd className="mt-1 text-base text-slate-700">{person.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
