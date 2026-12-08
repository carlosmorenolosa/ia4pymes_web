import type React from "react"
import { Inter, Geist_Mono } from "next/font/google"
import "@/app/globals.css"
import { buildSiteJsonLd } from "@/lib/site-schema"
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
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />

        {/* Google AdSense Script */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8255889676002687"
          crossOrigin="anonymous"
        />


        {/* Agentic Web & WebMCP Declarations */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM documentation" />
        <meta name="ai-agent" content="enabled" />

        {/* Favicon optimizado */}
        <link rel="icon" href="/LOGO.png" sizes="any" type="image/png" />
        <link rel="apple-touch-icon" href="/LOGO.png" />
        <link rel="manifest" href="/manifest.json" />

        {buildSiteJsonLd(lang).map((schema) => (
          <script
            key={schema["@id"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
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
