/** Numbered steps in one row on desktop and a short list on mobile. */
export function CompactSteps({ steps }: { steps: readonly { title: string; description: string }[] }) {
  return (
    <ol className="grid md:grid-cols-3 gap-8 sm:gap-10 max-w-6xl mx-auto list-none">
      {steps.map((step, index) => (
        <li key={step.title} className="flex md:block items-start gap-5 text-left">
          <span aria-hidden="true" className="block text-3xl font-black text-blue-600 leading-none md:mb-4 shrink-0">
            {index + 1}
          </span>
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">{step.title}</h3>
            <p className="text-base text-slate-600 leading-relaxed max-w-[70ch]">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
