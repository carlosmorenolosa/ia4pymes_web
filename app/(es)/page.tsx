import {
  BarChart2,
  Code,
  Settings,
  Bot,
  CheckCircle,
  ArrowRight,
  Mail,
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
} from "lucide-react"
import Link from "next/link"
import dynamic from "next/dynamic"
// framer-motion removed from Server Component
import { HomeHeader } from "@/components/home-header"
import { HomeHero } from "@/components/home-redesign/home-hero"
import { IntegrationsStrip } from "@/components/home-redesign/integrations-strip"
import { ExamplesGallery } from "@/components/home-redesign/examples-gallery"
import "@/components/home-redesign/home-redesign.css"
import { FadeIn } from "@/components/fade-in"
import { Counter } from "@/components/counter"
import { AnchorLink } from "@/components/anchor-link"
import { ScrollTopLink } from "@/components/scroll-top-link"
import {
  SuccessCasesCarousel,
  ContactForm,
  CostCalculator,
  ConsultingSection,
} from "@/components/home-dynamic-imports"

// SSR habilitado, contenido indexable por Google
const LatestArticles = dynamic(() =>
  import("@/components/latest-articles").then((mod) => mod.LatestArticles),
  { loading: () => <div className="h-[400px] bg-slate-50/50 rounded-3xl animate-pulse" /> }
)

const FaqSection = dynamic(() =>
  import("@/components/faq-section").then((mod) => mod.FaqSection)
)

const ReviewsSection = dynamic(() =>
  import("@/components/reviews-section").then((mod) => mod.ReviewsSection)
)

export default function Home() {

  const homeFaqs = [
    {
      question: "¿Qué es IA4PYMES?",
      answer: "IA4PYMES es una empresa de desarrollo de software especializada en inteligencia artificial para PYMES. Diseñamos y desarrollamos software a medida, agentes de IA privados y automatizaciones de procesos que reducen costes operativos y aumentan márgenes. Calculamos el ROI esperado de cada proyecto antes de desarrollar: si los números no salen, no avanzamos.",
    },
    {
      question: "¿Es útil esta solución para mi sector?",
      answer: "La clave no es a qué te dedicas, sino qué procesos lentos o ineficientes tienes. Si hay tareas repetitivas en tu negocio, podemos optimizarlas.",
    },
    {
      question: "¿Tengo que cambiar los programas que ya utilizo?",
      answer: "Para nada. Adaptamos la IA a tu forma de trabajar actual, integrándola en tus sistemas de siempre sin cortes operativos ni migraciones dolorosas.",
    },
    {
      question: "¿Mis empleados necesitan entender de Inteligencia Artificial?",
      answer: "Cero. Al ser proyectos a medida, nos encargamos de explicarles todo el funcionamiento de viva voz, paso a paso y de forma muy clara para que lo manejen sin problema.",
    },
    {
      question: "¿Qué pasa si la inversión no sale a cuenta?",
      answer: "Antes de crear nada, trazamos un mapa de ruta para calcular el retorno de inversión esperado. Si vemos que los números no te benefician, simplemente no avanzamos.",
    },
    {
      question: "¿Están a salvo los datos de mi empresa?",
      answer: "Por supuesto. Cumplimos con el RGPD, firmamos un acuerdo de confidencialidad y tu información jamás se usa para entrenar modelos de IA públicos.",
    },
    {
      question: "¿Cuáles son los plazos de entrega?",
      answer: "El diagnóstico inicial nos toma unas 2 o 3 semanas. Después, el desarrollo y la puesta en marcha de los sistemas dura entre 1 y 4 meses.",
    },
  ]

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "IA4PYMES",
    "url": "https://ia4pymes.tech",
    "logo": "https://ia4pymes.tech/LOGO.png",
    "description": "Empresa de desarrollo de software especializada en inteligencia artificial para PYMES en España: software a medida, agentes de IA privados y automatización de procesos.",
    "email": "contacto@ia4pymes.tech",
    "sameAs": [
      "https://es.linkedin.com/company/ia4pymestech",
      "https://www.instagram.com/ia4pymes/",
      "https://www.youtube.com/@IA4PYMES",
      "https://x.com/Ia4Pymes",
      "https://www.tiktok.com/@ia4pymes",
      "https://www.facebook.com/profile.php?id=61560704600913"
    ]
  }

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "IA4PYMES - Consultoría y Desarrollo de IA para PYMEs",
    "url": "https://ia4pymes.tech",
    "image": "https://ia4pymes.tech/og-image.png",
    "priceRange": "€€",
    "telephone": "+34-600-000-000",
    "email": "contacto@ia4pymes.tech",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "ES"
    },
    "areaServed": [
      { "@type": "Country", "name": "Spain" },
      { "@type": "AdministrativeArea", "name": "European Union" }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "3",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Organization",
          "name": "Apartamento Club, Creative Agency"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Buscábamos una web de agencia con máximo rendimiento sin los presupuestos inflados ni retrasos habituales. La comunicación con IA4PYMES fue directa y la entrega, impecable y en tiempo récord."
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Organization",
          "name": "Vandalverse"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Montaron un e-commerce rápido y automatizaron la gestión de pedidos a una fracción del coste de otros proveedores. El soporte post-lanzamiento ha sido inmejorable."
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Organization",
          "name": "Asociación de Hostelería y Turismo de Navarra"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Desarrollaron un chatbot con IA que atiende al instante las consultas de asociados y visitantes en nuestra web. El equipo ha sido extraordinariamente diligente, rápido y resolutivo en cada ajuste."
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Servicios de Inteligencia Artificial y Automatización",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Automatización de Procesos Operativos (BPA + IA)",
            "description": "Extracción OCR de facturas, conciliación contable y generación de presupuestos conectada a ERP/CRM."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Agentes Conversacionales RAG 24/7",
            "description": "Chatbots para WhatsApp, web y email conectados a bases de conocimiento internas con cero alucinaciones."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Centralitas Telefónicas y Agentes de Voz con IA",
            "description": "Atención de llamadas en lenguaje natural (<300ms) y agendamiento automático de citas."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Infraestructura de LLMs Locales y Privados",
            "description": "Despliegue de modelos abiertos en la nube europea u on-premise para máxima confidencialidad y cumplimiento RGPD."
          }
        }
      ]
    }
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": homeFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": "https://ia4pymes.tech"
      }
    ]
  }

  return (
    <div className="home-v2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <HomeHeader splashFinished={true} />
      <main className="bg-transparent">
        <HomeHero />
        <IntegrationsStrip />

        {/* What We Do Section, indexable entity definition (SEO + GEO) */}
        <section id="que-hacemos" className="py-16 sm:py-24 bg-white relative" aria-labelledby="que-hacemos-heading">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <FadeIn>
              <header className="text-center mb-12 sm:mb-16">
                <h2 id="que-hacemos-heading" className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6 leading-[1.1]">
                  Qué hacemos: <span className="text-blue-600">desarrollo de software con IA</span> para tu PYME
                </h2>
                <p className="max-w-3xl mx-auto text-base sm:text-xl lg:text-xl text-slate-600 px-4">
                  Tres líneas de trabajo, un mismo equipo interno que escribe y mantiene el código: entregamos en producción, no presentaciones.
                </p>
              </header>
              <div className="grid md:grid-cols-3 gap-6 sm:gap-10 max-w-6xl mx-auto">
                {[
                  {
                    icon: Code,
                    title: "Desarrollo de software a medida",
                    description:
                      "Aplicaciones web, herramientas internas y sistemas de gestión conectados a tu ERP o CRM (Holded, Sage, Odoo). Código propio que evoluciona con tu negocio, sin dependencia de plataformas cerradas.",
                    benefit: "Código propio, sin lock-in",
                    href: "/desarrollo-software-a-medida-pymes",
                    linkSr: "sobre el desarrollo de software a medida para pymes",
                  },
                  {
                    icon: Settings,
                    title: "Automatización de procesos operativos",
                    description:
                      "Facturas, albaranes, presupuestos y correos procesados automáticamente con validación humana en un clic. Cada automatización arranca con el ahorro en horas cuantificado en euros.",
                    benefit: "Ahorro cuantificado en euros",
                    href: "/automatizacion-procesos-ia",
                    linkSr: "sobre la automatización de procesos con IA",
                  },
                  {
                    icon: Bot,
                    title: "Agentes de IA privados (RGPD)",
                    description:
                      "Chatbots y agentes de voz conectados a tu base de conocimiento, desplegados en la nube europea o en tus propios servidores, siempre con datos aislados y cifrados: tus datos nunca entrenan modelos públicos.",
                    benefit: "Nube europea u on-premise",
                    href: "/agentes-ia-empresas",
                    linkSr: "sobre los agentes de IA para empresas",
                  },
                ].map((service) => {
                  const IconComponent = service.icon
                  return (
                    <div
                      key={service.title}
                      className="relative group bg-slate-50 rounded-[2.5rem] p-8 sm:p-10 text-center sm:text-left transition-all duration-500"
                    >
                      <h3 className="text-xl sm:text-xl font-bold text-slate-900 mb-4 tracking-tight flex items-center justify-center sm:justify-start gap-2.5">
                        <IconComponent className="w-5 h-5 text-blue-600 shrink-0" aria-hidden="true" />
                        {service.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed mb-6 max-w-[70ch]">{service.description}</p>
                      <div className="inline-flex items-center gap-2 mt-auto">
                        <CheckCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />
                        <span className="text-base font-semibold text-slate-700 group-hover:text-blue-700">{service.benefit}</span>
                      </div>
                      <div className="mt-4">
                        <Link href={service.href} className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-base font-bold transition-colors group/link">
                          Saber más<span className="sr-only"> {service.linkSr}</span>
                          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Cost Calculator Section */}
        <ExamplesGallery />

        <section id="calculadora" className="py-16 sm:py-24 bg-white relative">
          <FadeIn>
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
              <CostCalculator />
            </div>
          </FadeIn>
        </section>

        {/* Consulting Section */}
        <ConsultingSection />



        {/* Newsletter Section */}
        <section
          id="newsletter"
          className="py-20 sm:py-32 relative overflow-hidden bg-transparent"
          aria-labelledby="newsletter-heading"
        >
          {/* Aesthetic Background removed for pure white theme */}
          <div className="absolute inset-0 bg-transparent pointer-events-none"></div>

          <FadeIn>
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                
                <div className="lg:col-span-7 text-center lg:text-left">
                  <h2
                    id="newsletter-heading"
                    className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6 leading-[1.1]"
                  >
                    Newsletter de IA: <span className="text-blue-600">Casos Prácticos para tu Empresa</span>
                  </h2>
                  
                  <p className="text-xl sm:text-xl text-slate-600 max-w-2xl leading-relaxed mb-10 mx-auto lg:mx-0">
                    Explicamos semanalmente cómo aplicar la Inteligencia Artificial y la automatización de procesos en situaciones operativas reales. Recibe herramientas y arquitecturas listas para implementar en tu negocio.
                  </p>

                  <ul className="space-y-5 text-slate-700 font-medium hidden sm:block text-xl">
                    <li className="flex items-center justify-center lg:justify-start gap-4">
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                      Casos de uso reales paso a paso
                    </li>
                    <li className="flex items-center justify-center lg:justify-start gap-4">
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                      Automatizaciones listas para tu PYME
                    </li>
                    <li className="flex items-center justify-center lg:justify-start gap-4">
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                      Herramientas que ahorran tiempo real
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-5 relative mt-8 lg:mt-0">
                  {/* Aesthetic Background removed for pure white theme */}
                  
                  <div className="bg-slate-50 rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden group">
                    <h3 className="text-xl font-bold text-slate-900 mb-6 text-center tracking-tight flex items-center justify-center gap-2.5">
                      <Mail className="w-5 h-5 text-blue-600 shrink-0" aria-hidden="true" />
                      Únete a cientos de PYMES
                    </h3>
                    
                    <div className="relative group/btn w-full mt-8 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300">
                      <div className="absolute -inset-1 bg-blue-600 rounded-lg blur opacity-30 group-hover/btn:opacity-75 transition duration-500"></div>
                      <Link
                        href="https://newsletter.ia4pymes.tech"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative flex items-center justify-center gap-3 w-full bg-blue-600 text-white font-bold py-5 px-8 rounded-lg hover:bg-blue-700 transition-all duration-300 text-xl sm:text-xl"
                      >
                        Suscribirse Ahora
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                    
                    <p className="text-slate-500 text-base mt-6 text-center italic max-w-[70ch] mx-auto">
                      * Sin spam, solo contenido de alto valor<br className="hidden sm:block" /> técnico y estratégico.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </FadeIn>
        </section>

        {/* Process Section */}
        <section
          id="proceso"
          className="py-16 sm:py-24 bg-white overflow-hidden"
          aria-labelledby="process-heading"
        >
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
              <FadeIn delay={0.1}>
                <header className="text-center mb-10 sm:mb-14">
                  <h2
                    id="process-heading"
                    className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6"
                  >
                    Metodología en 3 Pasos: <span className="text-blue-600">Auditoría, Integración y Despliegue</span>
                  </h2>
                  <p className="max-w-3xl mx-auto text-base sm:text-xl lg:text-xl text-slate-600 px-4">
                    Un proceso de ingeniería transparente diseñado para maximizar el retorno de inversión y blindar la privacidad de tus datos.
                  </p>
                </header>
              </FadeIn>

              <div
                className="max-w-4xl mx-auto space-y-10 sm:space-y-14 relative"
                itemScope
                itemType="https://schema.org/HowTo"
              >
                <meta itemProp="name" content="Proceso de desarrollo de IA para PYMES" />
                <meta itemProp="description" content="Proceso de 3 pasos para crear herramientas de IA personalizadas" />

                { [
                  {
                    icon: BarChart2,
                    step: "01",
                    title: "Auditoría Técnica y Diagnóstico de Fugas",
                    description:
                      "Estudiamos a fondo los flujos operativos de tu empresa para identificar cuellos de botella y cuantificar las horas desperdiciadas en tareas manuales que la IA puede automatizar.",
                    benefit: "Fugas de Tiempo Cuantificadas",
                  },
                  {
                    icon: Code,
                    step: "02",
                    title: "Arquitectura de Agentes e Integración ERP/CRM",
                    description:
                      "Diseñamos y desarrollamos agentes de IA privados conectando directamente con tus sistemas de gestión (ERP, CRM, bases de datos), garantizando un ROI positivo en tiempo récord.",
                    benefit: "Integración con tus sistemas",
                  },
                  {
                    icon: Settings,
                    step: "03",
                    title: "Despliegue Privado y Escalado Continuo",
                    description:
                      "Implementamos la solución bajo los más estrictos estándares de privacidad de datos, monitorizando el rendimiento en tiempo real y optimizando los modelos periódicamente.",
                    benefit: "Privacidad y Control Total",
                  },
                ].map((process, index, array) => {
                  const IconComponent = process.icon
                  return (
                    <FadeIn key={index} delay={0.2 + index * 0.15}>
                      <article
                      className="group relative"
                      itemProp="step"
                      itemScope
                      itemType="https://schema.org/HowToStep"
                    >
                      <meta itemProp="position" content={`${index + 1}`} />
                      <meta itemProp="name" content={process.title} />
                      <meta itemProp="text" content={process.description} />

                      <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center md:items-start text-center md:text-left">
                        {/* Step Indicator & Icon */}
                        <div className="flex flex-col items-center md:items-start shrink-0">
                          <span aria-hidden="true" className="text-6xl sm:text-6xl font-black text-blue-600 mb-2 leading-none group-hover:text-blue-700 transition-colors duration-500">
                            {process.step}
                          </span>
                          <div className="mb-4 text-blue-600">
                            <IconComponent className="w-6 h-6" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-grow pt-2">
                          <h3 className="text-xl sm:text-3xl font-bold text-slate-900 mb-4 tracking-tight">
                            {process.title}
                          </h3>
                          <p className="text-xl sm:text-xl text-slate-600 leading-relaxed max-w-2xl mb-6">
                            {process.description}
                          </p>
                          
                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors duration-300">
                            <CheckCircle className="w-4 h-4 text-blue-600" />
                            <span className="text-base font-semibold text-slate-700 group-hover:text-blue-700">
                              {process.benefit}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Divider logic */}
                      {index !== array.length - 1 && (
                        <div className="mt-16 sm:mt-24 border-b border-slate-100 w-full" />
                      )}
                    </article>
                  </FadeIn>
                )
              })}
              </div>

              {/* Added CTA button here as requested */}
              <FadeIn delay={0.6}>
                <div className="mt-12 sm:mt-16 text-center">
                  <AnchorLink
                    href="/#consultoria"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap tracking-tight rounded-lg font-bold transition-all duration-300 text-white bg-blue-600 border-blue-600 hover:bg-blue-700 px-6 sm:px-8 py-3 sm:py-4 text-base group"
                  >
                    <span>Reservar Consultoría</span>
                    <ArrowRight
                      className="w-4 sm:w-5 h-4 sm:h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </AnchorLink>
                </div>
              </FadeIn>
            </div>
          </section>

        {/* Success Cases Section */}
        <section
          id="casos-exito"
          className="py-16 sm:py-24 bg-transparent relative"
          style={{ zIndex: 1 }}
          aria-labelledby="success-cases-heading"
        >
          <FadeIn>
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
              <header className="text-center mb-16 sm:mb-20">
                <h2 
                  id="success-cases-heading"
                  className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6"
                >
                  Casos de Éxito: <span className="text-blue-600">Automatización e IA en Empresas Reales</span>
                </h2>
                <p className="max-w-3xl mx-auto text-base sm:text-xl lg:text-xl text-slate-600 px-4">
                  Clínicas, logística, despachos de abogados y <a href="https://construccion.ia4pymes.tech" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-600 transition-colors">construcción</a>: definimos el retorno esperado antes de empezar y lo medimos después.
                </p>
              </header>

              {/* Stats Section - Premium Redesigned Cards */}
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 mb-16 sm:mb-24 max-w-5xl mx-auto px-4"
                itemScope
                itemType="https://schema.org/ItemList"
              >
                {[
                  { value: 15, prefix: "", suffix: " min", label: "Garantía de viabilidad o reembolso íntegro" },
                  { value: 100, prefix: "", suffix: "%", label: "Consultoría descontada si desarrollas con nosotros" },
                  { value: 24, prefix: "", suffix: "/7", label: "Agentes de IA operando sin turnos" }
                ].map((stat, idx) => (
                  <FadeIn key={idx} delay={idx * 0.1}>
                    <div 
                      className="relative group bg-slate-50 p-8 sm:p-10 rounded-[2.5rem] text-center transition-all duration-500"
                      itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem"
                    >
                    <div className="text-5xl sm:text-6xl font-black tracking-tighter mb-3 text-slate-900 group-hover:text-blue-600 transition-colors duration-300" itemProp="name">
                      <Counter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                    </div>
                    <div className="text-slate-600 text-base sm:text-base font-semibold tracking-wide leading-snug">{stat.label}</div>
                    <meta itemProp="position" content={(idx + 1).toString()} />
                    </div>
                  </FadeIn>
                ))}
              </div>
              <SuccessCasesCarousel />

              {/* CTA Button for Success Cases */}
              <div className="mt-12 sm:mt-16 text-center">
                <AnchorLink
                  href="/#consultoria"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap tracking-tight rounded-lg font-bold transition-all duration-300 text-white bg-blue-600 border-blue-600 hover:bg-blue-700 px-6 sm:px-8 py-3 sm:py-4 text-base group"
                  aria-label="Reservar Consultoría"
                >
                  <span>Reservar Consultoría</span>
                  <ArrowRight
                    className="w-4 sm:w-5 h-4 sm:h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </AnchorLink>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Reviews Section */}
        <ReviewsSection />

        {/* FAQ Section */}
        <FaqSection />

        {/* Contact Section */}
        <section id="contacto" className="py-20 sm:py-32 relative bg-transparent overflow-hidden">
          {/* Aesthetic Background removed for pure white theme */}
          <div className="absolute inset-0 bg-transparent pointer-events-none" aria-hidden="true"></div>
          <FadeIn>
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
              <header className="text-center mb-16 sm:mb-20">
                <h2
                  id="contact-heading"
                  className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6"
                >
                  Solicita tu Diagnóstico Gratuito: <span className="text-blue-600">Hablemos de Tu Proyecto</span>
                </h2>
                <p className="max-w-4xl mx-auto text-base sm:text-xl lg:text-xl xl:text-xl text-slate-600 leading-relaxed px-4">
                  Comienza hoy tu transformación operativa aportándonos detalles sobre tus procesos. Nuestro equipo de ingenieros analizará tu caso para diseñar la mejor arquitectura de Inteligencia Artificial.
                </p>
              </header>

              {/* Removed the 'What to expect' 3-column cards grid as requested */}

              {/* Custom Contact Form */}
              <ContactForm />

              {/* Trust indicators */}
              <div className="contact-trust text-center mt-8 sm:mt-12">
                <ul className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-8 text-slate-600 list-none">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500" aria-hidden="true" />
                    <span className="font-medium text-base sm:text-base">100% Gratuito</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500" aria-hidden="true" />
                    <span className="font-medium text-base sm:text-base">Sin Compromiso</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500" aria-hidden="true" />
                    <span className="font-medium text-base sm:text-base">Respuesta Inmediata</span>
                  </li>
                </ul>
                <Link
                  href="#inicio"
                  className="mt-6 sm:mt-8 text-blue-600 hover:text-blue-800 font-semibold text-base sm:text-xl hover:underline transition-colors duration-300 flex items-center gap-2 mx-auto"
                  aria-label="Volver al inicio de la página"
                >
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 rotate-180" aria-hidden="true" />
                  Volver al Inicio
                </Link>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Latest Articles Section */}
        <LatestArticles />

        {/* Footer */}
        <footer className="bg-white pt-20 pb-12 relative overflow-hidden border-t border-slate-100">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
              
              {/* Column 1: Brand */}
              <FadeIn delay={0.2}>
                <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                  <Link href="/" className="inline-flex items-center group">
                  <div className="flex items-center relative tracking-tighter">
                    <span className="text-xl font-extrabold text-blue-600">IA</span>
                    <span className="text-xl font-black text-slate-900">4</span>
                    <span className="ml-1 text-xl font-bold text-slate-900 uppercase tracking-tight">PYMES</span>
                  </div>
                </Link>
                <p className="text-slate-500 text-base leading-relaxed max-w-xs">
                  Empresa de desarrollo de software con IA para PYMES: diseñamos, desarrollamos e integramos el software que reduce tus costes operativos. Resultados reales y ROI medible.
                </p>
                <div className="pt-1">
                  <a
                    href="https://kribaia.com/proveedor/ia4pymes-tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block transition-transform hover:scale-105 active:scale-95"
                    title="Sello kriterion de Kribaia - Proveedor Verificado de IA"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://kribaia.com/badge/ia4pymes-tech.svg"
                      alt="Sello kriterion de Kribaia"
                      width={180}
                      height={48}
                      className="h-auto w-auto max-w-[180px]"
                      loading="lazy"
                    />
                  </a>
                </div>
                </div>
              </FadeIn>

              {/* Column 2: Soluciones */}
              <FadeIn delay={0.3}>
                <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                  <h4 className="text-base font-black text-slate-900st">Soluciones</h4>
                <ul className="space-y-4">
                  <li>
                    <Link href="/agentes-ia-empresas" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Agentes de IA para empresas</Link>
                  </li>
                  <li>
                    <Link href="/desarrollo-software-a-medida-pymes" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Software a medida</Link>
                  </li>
                  <li>
                    <Link href="/automatizacion-procesos-ia" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Automatización de procesos</Link>
                  </li>
                  <li>
                    <Link href="/consultoria-ia-pymes" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Consultoría de IA</Link>
                  </li>
                  <li>
                    <Link href="/blog" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Blog de Noticias</Link>
                  </li>
                </ul>
                </div>
              </FadeIn>

              {/* Column 3: Explorar */}
              <FadeIn delay={0.4}>
                <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                  <h4 className="text-base font-black text-slate-900st">Explorar</h4>
                <ul className="space-y-4">
                  <li>
                    <AnchorLink href="/#que-hacemos" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Sobre nosotros</AnchorLink>
                  </li>
                  <li>
                    <AnchorLink href="#faq" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Preguntas Frecuentes</AnchorLink>
                  </li>
                  <li>
                    <AnchorLink href="/#consultoria" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Reservar Consultoría</AnchorLink>
                  </li>
                  <li>
                    <AnchorLink href="#newsletter" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Newsletter Semanal</AnchorLink>
                  </li>
                </ul>
                </div>
              </FadeIn>

              {/* Column 4: Legal */}
              <FadeIn delay={0.5}>
                <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                  <h4 className="text-base font-black text-slate-900st">Legal</h4>
                <ul className="space-y-4">
                  <li>
                    <Link href="/aviso-legal" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Aviso Legal</Link>
                  </li>
                  <li>
                    <Link href="/politica-privacidad" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Privacidad</Link>
                  </li>
                  <li>
                    <Link href="/politica-cookies" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Cookies</Link>
                  </li>
                  <li>
                    <Link href="/terminos" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Términos</Link>
                  </li>
                </ul>
                </div>
              </FadeIn>

              {/* Column 5: Conecta */}
              <FadeIn delay={0.5}>
                <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                  <h4 className="text-base font-black text-slate-900st">Conecta</h4>
                <div className="space-y-4">
                  <a href="mailto:contacto@ia4pymes.tech" className="flex items-center justify-center md:justify-start gap-3 text-slate-500 hover:text-blue-600 transition-colors group">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="text-base font-medium tracking-tight">contacto@ia4pymes.tech</span>
                  </a>
                    <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
                      <a href="https://es.linkedin.com/company/ia4pymestech?trk=public_post_feed-actor-image" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 active:scale-95" aria-label="LinkedIn">
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a href="https://www.facebook.com/profile.php?id=61560704600913" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-[#1877F2] hover:text-white transition-all transform hover:scale-110 active:scale-95" aria-label="Facebook">
                        <Facebook className="w-5 h-5" />
                      </a>
                      <a href="https://www.instagram.com/ia4pymes/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-pink-600 hover:text-white transition-all transform hover:scale-110 active:scale-95" aria-label="Instagram">
                        <Instagram className="w-5 h-5" />
                      </a>
                      <a href="https://www.tiktok.com/@ia4pymes" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all transform hover:scale-110 active:scale-95" aria-label="TikTok">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.05a9.14 9.14 0 0 0 5.25 1.63V7.23a5.27 5.27 0 0 1-1.34-.54z" />
                        </svg>
                      </a>
                      <a href="https://www.youtube.com/@IA4PYMES" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-red-600 hover:text-white transition-all transform hover:scale-110 active:scale-95" aria-label="YouTube">
                        <Youtube className="w-5 h-5" />
                      </a>
                      <a href="https://x.com/Ia4Pymes" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all transform hover:scale-110 active:scale-95" aria-label="X (Twitter)">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-600 text-xs font-semibold max-w-[70ch]">
                © 2026 IA4PYMES. Todos los derechos reservados.
              </p>
              <div className="flex items-center gap-4 md:gap-6 flex-wrap justify-center">
                <Link href="#contacto" className="text-slate-600 hover:text-blue-600 text-xs font-semibold transition-colors">Contacto</Link>
                <AnchorLink href="/#consultoria" className="text-blue-600 hover:text-blue-700 text-xs font-bold transition-colors">Reservar Consultoría</AnchorLink>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
