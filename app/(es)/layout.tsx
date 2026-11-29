import type React from "react"
import type { Metadata } from "next"
import { RootDocument } from "@/components/root-document"

export const metadata: Metadata = {
  title: "IA para pymes: software a medida y automatización | IA4PYMES",
  description:
    "Desarrollamos IA para pymes en España: software a medida, agentes de IA y automatización conectados a tu ERP. Calculamos el ROI antes de empezar.",
  keywords: [
    // Intención comercial y entidad corporativa
    "IA4PYMES",
    "empresa de desarrollo de software con IA España",
    "desarrollo de software a medida con inteligencia artificial",
    "desarrollo software ia para pymes",
    "agentes de IA para PYMES",
    "consultoría inteligencia artificial PYME Madrid Barcelona Valencia",
    "integración agentes IA ERP CRM",
    "automatizar procesos empresa con IA",
    // Long-tail por sector y caso de uso B2B
    "automatización tareas repetitivas pequeña empresa",
    "automatizar atención al cliente con IA",
    "agente IA para ventas y gestión comercial",
    "cuánto cuesta implementar IA en una empresa España",
    "reducir costes operativos con inteligencia artificial",
    "ROI inteligencia artificial PYME",
  ],
  authors: [{ name: "IA4PYMES" }],
  creator: "IA4PYMES",
  publisher: "IA4PYMES",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://ia4pymes.tech"),
  alternates: {
    canonical: "https://ia4pymes.tech",
    languages: {
      "es": "https://ia4pymes.tech",
      "es-ES": "https://ia4pymes.tech",
      "en": "https://ia4pymes.tech/en",
      "x-default": "https://ia4pymes.tech",
    },
  },
  openGraph: {
    title: "IA para pymes: software a medida y automatización | IA4PYMES",
    description:
      "Desarrollamos IA para pymes en España: software a medida, agentes de IA y automatización conectados a tu ERP. Calculamos el ROI antes de empezar.",
    url: "https://ia4pymes.tech",
    siteName: "IA4PYMES",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "IA4PYMES - Empresa de desarrollo de software con IA para PYMES en España",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IA para pymes: software a medida y automatización | IA4PYMES",
    description:
      "Desarrollamos IA para pymes en España: software a medida, agentes de IA y automatización conectados a tu ERP. Calculamos el ROI antes de empezar.",
    images: ["/og-image.png"],
    creator: "@ia4pymes",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // verification: {
  //   google: "TU-CODIGO-AQUI", // Añade tu código de Google Search Console
  // },

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RootDocument lang="es">{children}</RootDocument>
}
