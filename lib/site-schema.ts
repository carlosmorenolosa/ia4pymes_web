import { getService, ORGANIZATION_ID, SERVICES, SITE_URL, type ServiceId, type ServiceLang } from "@/lib/services-data"

const COPY = {
  es: {
    site: "Software a medida, agentes de IA y automatización para pymes en España",
    organization:
      "Empresa de desarrollo de software especializada en inteligencia artificial para pymes en España: diseñamos y desarrollamos software a medida, agentes de IA privados y automatizaciones de procesos.",
    knowsAbout: [
      "Desarrollo de software a medida",
      "Inteligencia artificial para pymes",
      "Automatización de procesos empresariales",
      "Agentes de IA y chatbots RAG",
      "Agentes de voz con inteligencia artificial",
      "Despliegue de modelos de lenguaje privados",
      "Integración con ERP y CRM",
    ],
    catalog: "Servicios de IA para pymes",
  },
  en: {
    site: "Custom software, AI agents and automation for SMEs in Spain",
    organization:
      "Software development company specialized in artificial intelligence for SMEs in Spain: we design and build custom software, private AI agents and process automation.",
    knowsAbout: [
      "Custom software development",
      "Artificial intelligence for SMEs",
      "Business process automation",
      "AI agents and RAG chatbots",
      "AI voice agents",
      "Private language model deployment",
      "ERP and CRM integration",
    ],
    catalog: "AI services for SMEs",
  },
} as const

/** Site-wide structured data. Pages refer to the organization by its @id instead of redefining it. */
export function buildSiteJsonLd(lang: ServiceLang) {
  const copy = COPY[lang]
  const home = lang === "en" ? `${SITE_URL}/en` : SITE_URL

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${home}/#website`,
      name: "IA4PYMES",
      url: home,
      description: copy.site,
      inLanguage: lang === "en" ? "en" : "es-ES",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "IA4PYMES",
      alternateName: "IA 4 PYMES",
      description: copy.organization,
      url: SITE_URL,
      logo: `${SITE_URL}/LOGO.png`,
      image: `${SITE_URL}/og-image.png`,
      email: "contacto@ia4pymes.tech",
      knowsAbout: copy.knowsAbout,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        availableLanguage: ["Spanish", "English"],
        email: "contacto@ia4pymes.tech",
      },
      address: { "@type": "PostalAddress", addressCountry: "ES" },
      areaServed: [
        { "@type": "Country", name: "Spain" },
        { "@type": "AdministrativeArea", name: "European Union" },
      ],
      sameAs: [
        "https://es.linkedin.com/company/ia4pymestech",
        "https://x.com/Ia4Pymes",
        "https://www.youtube.com/@IA4PYMES",
        "https://www.tiktok.com/@ia4pymes",
        "https://www.facebook.com/profile.php?id=61560704600913",
        "https://www.instagram.com/ia4pymes/",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: copy.catalog,
        itemListElement: (Object.keys(SERVICES) as ServiceId[]).map((id) => {
          const service = getService(id, lang)
          return {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${SITE_URL}${service.path}#service`,
              name: service.name,
              url: `${SITE_URL}${service.path}`,
            },
          }
        }),
      },
    },
  ]
}
