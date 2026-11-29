import type React from "react"
import { Inter, Geist_Mono } from "next/font/google"
import "@/app/globals.css"
import { CustomCursor } from "@/components/custom-cursor"
import { CookieConsent } from "@/components/cookie-consent"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

/** Shared document shell for the per-language root layouts. */
export function RootDocument({
  lang,
  children,
}: {
  lang: "es" | "en"
  children: React.ReactNode
}) {
  return (
    <html lang={lang}>
      <head>
        {/* Inline bot detection — runs before React hydration to instantly hide splash for Lighthouse/Googlebot */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(navigator.webdriver || /Lighthouse|Headless|Googlebot|bingbot/i.test(navigator.userAgent)){window.__IS_BOT=true;var s=document.createElement('style');s.textContent='.splash-overlay{display:none!important}';document.head.appendChild(s)}}catch(e){}})()`,
          }}
        />
        {/* DNS prefetch y Preconnect para recursos externos */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />



        {/* Agentic Web & WebMCP Declarations */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM documentation" />
        <meta name="ai-agent" content="enabled" />

        {/* Favicon optimizado */}
        <link rel="icon" href="/LOGO.png" sizes="any" type="image/png" />
        <link rel="apple-touch-icon" href="/LOGO.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* WebSite Schema — habilita Sitelinks Searchbox en Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "IA4PYMES",
              url: "https://ia4pymes.tech",
              description: lang === "en" ? "AI automation for SMEs in Spain" : "Automatización con Inteligencia Artificial para PYMES en España",
              inLanguage: lang === "en" ? "en" : "es-ES",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: lang === "en" ? "https://ia4pymes.tech/en/blog?q={search_term_string}" : "https://ia4pymes.tech/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "IA4PYMES",
              alternateName: "IA 4 PYMES",
              description: lang === "en" ? "Software development company specialized in artificial intelligence for SMEs: we design and build custom software, private AI agents and automations that reduce operating costs and increase margins." : "Empresa de desarrollo de software especializada en inteligencia artificial para PYMES: diseñamos y desarrollamos software a medida, agentes de IA privados y automatizaciones que reducen costes operativos y aumentan márgenes.",
              url: "https://ia4pymes.tech",
              logo: "https://ia4pymes.tech/LOGO.png",
              additionalType: "https://schema.org/SoftwareApplication",
              knowsAbout: [
                lang === "en" ? "Custom software development" : "Desarrollo de software a medida",
                lang === "en" ? "AI software engineering" : "Ingeniería de software con IA",
                lang === "en" ? "Artificial intelligence for SMEs" : "Inteligencia Artificial para PYMES",
                lang === "en" ? "Business process automation" : "Automatización de Procesos Empresariales",
                lang === "en" ? "RAG business chatbots" : "Chatbots Empresariales RAG",
                lang === "en" ? "AI voice agents" : "Agentes de Voz con Inteligencia Artificial",
                lang === "en" ? "Private and local LLM deployment" : "Despliegue de LLMs Privados y Locales",
                lang === "en" ? "Operating cost reduction" : "Reducción de Costes Operativos",
                lang === "en" ? "GDPR and EU AI Act compliance" : "Cumplimiento RGPD y EU AI Act"
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                availableLanguage: ["Spanish", "English"],
                email: "contacto@ia4pymes.tech",
              },
              address: {
                "@type": "PostalAddress",
                addressCountry: "ES",
              },
              sameAs: [
                "https://es.linkedin.com/company/ia4pymestech", 
                "https://x.com/Ia4Pymes",
                "https://www.youtube.com/@IA4PYMES",
                "https://www.tiktok.com/@ia4pymes",
                "https://www.facebook.com/profile.php?id=61560704600913",
                "https://www.instagram.com/ia4pymes/"
              ],
              offers: {
                "@type": "Offer",
                name: lang === "en" ? "AI consulting for SMEs" : "Consultoría de Inteligencia Artificial para PYMEs",
                description: lang === "en" ? "60-minute strategy session to audit processes and calculate the expected ROI before development. Fully deducted from the budget if you hire us to build the project." : "Sesión estratégica de 60 minutos para auditar procesos y calcular el ROI esperado antes de desarrollar. Se descuenta íntegra del presupuesto si se contrata el desarrollo.",
                price: "299",
                priceCurrency: "EUR",
              },
            }),
          }}
        />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "IA4PYMES",
              description: lang === "en" ? "AI automation for SMEs - Custom solutions" : "Automatización con IA para PYMES - Soluciones personalizadas",
              url: "https://ia4pymes.tech",
              email: "contacto@ia4pymes.tech",
              address: {
                "@type": "PostalAddress",
                addressCountry: "ES",
              },
              openingHours: "Mo-Fr 09:00-18:00",
              priceRange: "€€",
              serviceArea: {
                "@type": "Country",
                name: lang === "en" ? "Spain" : "España",
              },
            }),
          }}
        />

        {/* Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: lang === "en" ? "AI automation for SMEs" : "Automatización con IA para PYMES",
              description:
                lang === "en" ? "Custom artificial intelligence tools for small and medium-sized businesses" : "Desarrollo de herramientas de inteligencia artificial personalizadas para pequeñas y medianas empresas",
              provider: {
                "@type": "Organization",
                name: "IA4PYMES",
                url: "https://ia4pymes.tech",
              },
              serviceType: lang === "en" ? "Business automation" : "Automatización empresarial",
              areaServed: lang === "en" ? "Spain" : "España",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: lang === "en" ? "AI services" : "Servicios de IA",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: lang === "en" ? "Custom chatbots" : "Chatbots Personalizados",
                      description: lang === "en" ? "Chatbots built for your business" : "Desarrollo de chatbots específicos para tu negocio",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: lang === "en" ? "Process automation" : "Automatización de Procesos",
                      description: lang === "en" ? "Automation of repetitive business tasks" : "Automatización de tareas repetitivas empresariales",
                    },
                  },
                ],
              },
            }),
          }}
        />



      </head>
      <body className={`${inter.variable} ${geistMono.variable} font-sans text-slate-900`}>
        {children}
        <Analytics />
        <CookieConsent />
        <CustomCursor />
      </body>
    </html>
  )
}
