import Image from "next/image"

const COPY = {
  es: {
    kicker: "Sin cambiar de programas",
    title: "Nos conectamos con los programas que ya usas.",
    body: "No tienes que migrar nada ni aprender otra herramienta. La IA trabaja dentro de tu ERP, tu CRM, tu correo y tu WhatsApp.",
    other: "Tu ERP o CRM",
  },
  en: {
    kicker: "No need to switch software",
    title: "We connect to the software you already use.",
    body: "Nothing to migrate and no new tool to learn. The AI works inside your ERP, your CRM, your email and your WhatsApp.",
    other: "Your ERP or CRM",
  },
}

const TOOLS = [
  { name: "Holded", logo: "holded" },
  { name: "Sage", logo: "sage" },
  { name: "Odoo", logo: "odoo" },
  { name: "A3", mark: "A3", color: "#E05A2B" },
  { name: "Microsoft 365", logo: "microsoft-365" },
  { name: "Google Workspace", logo: "google-workspace" },
  { name: "WhatsApp", logo: "whatsapp" },
]

export function IntegrationsStrip({ lang = "es" }: { lang?: "es" | "en" }) {
  const t = COPY[lang]

  return (
    <div className="nx">
      <section className="nx-integ" aria-labelledby="integrations-heading">
        <div className="wrap">
          <div className="nx-ibox">
            <div className="nx-itxt">
              <span className="kick">{t.kicker}</span>
              <h2 id="integrations-heading">{t.title}</h2>
              <p>{t.body}</p>
            </div>
            <div className="nx-igrid">
              {TOOLS.map((tool) => (
                <span key={tool.name}>
                  {tool.logo ? (
                    <i className="lg">
                      <Image src={`/images/integrations/${tool.logo}.png`} alt="" width={22} height={22} />
                    </i>
                  ) : (
                    <i aria-hidden="true" style={{ background: tool.color }}>{tool.mark}</i>
                  )}
                  {tool.name}
                </span>
              ))}
              <span>
                <i aria-hidden="true" style={{ background: "#08102A" }}>+</i>
                {t.other}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
