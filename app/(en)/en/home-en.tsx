"use client"

import type React from "react"
import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import {
  BarChart2,
  Bot,
  Code,
  Settings,
  CheckCircle,
  ArrowRight,
  Mail,
  X,
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
} from "lucide-react"
import Link from "next/link"
import { ScrollTopLink } from "@/components/scroll-top-link"

import dynamic from "next/dynamic"

import { ParticlesBackground } from "@/components/particles-background"

// Lazy load heavy components
const SuccessCasesCarousel = dynamic(
  () => import("@/components/success-cases-carousel").then((mod) => mod.SuccessCasesCarousel),
  {
    loading: () => <div className="h-[400px] bg-slate-50/50 rounded-3xl" />
  }
)

const ContactForm = dynamic(() => import("@/components/contact-form").then((mod) => mod.ContactForm), {
  })

const CostCalculator = dynamic(() => import("@/components/cost-calculator").then((mod) => mod.CostCalculator), {
  })

const FaqSection = dynamic(() => import("@/components/faq-section").then((mod) => mod.FaqSection), {
  })

const ReviewsSection = dynamic(() => import("@/components/reviews-section").then((mod) => mod.ReviewsSection), {
  })

import { ConsultingSection } from "@/components/consulting-section"
import { CompactSteps } from "@/components/compact-steps"
import { FadeIn } from "@/components/fade-in"
import { HOME_FAQS } from "@/lib/home-faqs"
import { HomeHeader } from "@/components/home-header"
import { HomeHero } from "@/components/home-redesign/home-hero"
import { IntegrationsStrip } from "@/components/home-redesign/integrations-strip"
import { ExamplesGallery } from "@/components/home-redesign/examples-gallery"
import "@/components/home-redesign/home-redesign.css"
import { Counter } from "@/components/counter"

/** `latestArticles` is rendered on the server: its data must not reach the browser bundle. */
export function HomeEN({ latestArticles }: { latestArticles: React.ReactNode }) {

  const goToSection = (id: string) => (e?: React.MouseEvent) => {
    const target = document.getElementById(id)
    if (!target) return
    if (e) e.preventDefault()
    target.scrollIntoView({ behavior: "smooth", block: "start" })
    window.history.pushState(null, "", `/en#${id}`)
  }
  const scrollToConsulting = (e?: React.MouseEvent) => {
    const target = document.getElementById("consultoria") || document.getElementById("consulting")
    if (target) {
      if (e) e.preventDefault()
      target.scrollIntoView({ behavior: "smooth" })
      window.history.pushState(null, "", "/en#consultoria")
    }
  }


  const faqSchemaEN = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": HOME_FAQS.en.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  }

  const breadcrumbSchemaEN = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://ia4pymes.tech/en"
      }
    ]
  }

  return (
    <div className="home-v2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaEN) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchemaEN) }}
      />
      <main className="bg-transparent">
        {/* Navigation */}
        <HomeHeader splashFinished={true} lang="en" />

        <HomeHero lang="en" />
        <IntegrationsStrip lang="en" />

        {/* Cost Calculator Section */}
        {/* What We Do Section, indexable entity definition (SEO + GEO) */}
        <section id="what-we-do" className="py-16 sm:py-24 bg-white relative" aria-labelledby="what-we-do-heading">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <FadeIn>
              <header className="text-center mb-12 sm:mb-16">
                <h2 id="what-we-do-heading" className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6 leading-[1.1]">
                  <span className="text-blue-600">AI services</span> for SMEs
                </h2>
                <p className="max-w-3xl mx-auto text-base sm:text-xl lg:text-xl text-slate-600 px-4">
                  You talk directly to the people who code your project. The same team designs, builds and maintains it.
                </p>
              </header>
              <div className="grid md:grid-cols-3 gap-6 sm:gap-10 max-w-6xl mx-auto">
                {[
                  {
                    icon: Code,
                    title: "Custom software development",
                    description:
                      "Web applications, internal tools and management systems connected to your ERP or CRM (Holded, Sage, Odoo). Your own codebase, evolving with your business, with no dependency on closed platforms.",
                    benefit: "Your own code, no lock-in",
                    href: "/en/custom-software-development-smes",
                    linkSr: "about custom software development for SMEs",
                  },
                  {
                    icon: Settings,
                    title: "Operational process automation",
                    description:
                      "Invoices, delivery notes, quotes and email processed automatically with one-click human validation. Every automation starts with the hours saved quantified in euros.",
                    benefit: "Savings quantified in euros",
                    href: "/en/ai-process-automation",
                    linkSr: "about AI process automation",
                  },
                  {
                    icon: Bot,
                    title: "Private AI agents (GDPR)",
                    description:
                      "Chatbots and voice agents connected to your knowledge base, deployed on European cloud or on your own servers, always with isolated and encrypted data: your data never trains public models.",
                    benefit: "European cloud or on-premise",
                    href: "/en/ai-agents-for-business",
                    linkSr: "about AI agents for business",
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
                          Learn more<span className="sr-only"> {service.linkSr}</span>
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

        <ExamplesGallery lang="en" />

        <section id="calculator" className="py-16 sm:py-24 bg-white relative">
          <FadeIn>
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
              <CostCalculator lang="en" />
            </div>
          </FadeIn>
        </section>

        {/* Consulting Section */}
        <ConsultingSection lang="en" />


        {/* Process Section */}
        <section
          id="process"
          className="py-16 sm:py-24 bg-white overflow-hidden"
          aria-labelledby="process-heading"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <FadeIn delay={0.1}>
              <h2
                id="process-heading"
                className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-10 sm:mb-14 text-center"
              >
                How we work: <span className="text-blue-600">diagnosis, integration and deployment</span>
              </h2>
              <CompactSteps
                steps={[
                  { title: "Diagnosis", description: "We measure the hours that go into manual tasks and calculate the expected return." },
                  { title: "Development and integration", description: "We code the solution and connect it to your ERP, your CRM and your data." },
                  { title: "Deployment and maintenance", description: "We put it into production on European cloud or your own servers, and we maintain it." },
                ]}
              />
            </FadeIn>
          </div>
        </section>

        {/* Success Cases Section */}
        <section
          id="cases"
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
                  Case Studies: <span className="text-blue-600">Real-World AI & Automation for SMEs</span>
                </h2>
                <p className="max-w-3xl mx-auto text-base sm:text-xl lg:text-xl text-slate-600 px-4">
                  Hospitality, tourism, logistics, retail, law firms and construction: we define the expected return before we start.
                </p>
              </header>

              <SuccessCasesCarousel lang="en" />

              <div className="mt-12 sm:mt-16 text-center">
                <Link
                  href="/en#consultoria"
                  onClick={scrollToConsulting}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap tracking-tight rounded-lg font-bold transition-all duration-300 text-white bg-blue-600 border-blue-600 hover:bg-blue-700 px-6 sm:px-8 py-3 sm:py-4 text-base group"
                  aria-label="Book Consultation"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Reviews Section */}
        <ReviewsSection lang="en" />

        {/* FAQ Section */}
        <FaqSection lang="en" />

        {/* Contact Section */}
        <section id="contact" className="py-20 sm:py-32 relative bg-transparent overflow-hidden">
          <div className="absolute inset-0 bg-transparent pointer-events-none" aria-hidden="true"></div>
          <FadeIn>
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
              <header className="text-center mb-16 sm:mb-20">
                <h2
                  id="contact-heading"
                  className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6"
                >
                  Request a quote with no commitment: <span className="text-blue-600">Let&apos;s Discuss Your Project</span>
                </h2>
                <p className="max-w-4xl mx-auto text-base sm:text-xl lg:text-xl xl:text-xl text-slate-600 leading-relaxed px-4">
                  Tell us which task or process you want to improve and which software you use.
                </p>
              </header>

              <ContactForm lang="en" />

              <div className="contact-trust text-center mt-8 sm:mt-12">
                <ul className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-8 text-slate-600 list-none">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500" aria-hidden="true" />
                    <span className="font-medium text-base sm:text-base">Free request</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500" aria-hidden="true" />
                    <span className="font-medium text-base sm:text-base">No Commitment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500" aria-hidden="true" />
                    <span className="font-medium text-base sm:text-base">GDPR-compliant data handling</span>
                  </li>
                </ul>
                <Link
                  href="/en"
                  className="mt-6 sm:mt-8 text-blue-600 hover:text-blue-800 font-semibold text-base sm:text-xl hover:underline transition-colors duration-300 flex items-center gap-2 mx-auto"
                  aria-label="Back to top"
                >
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 rotate-180" aria-hidden="true" />
                  Back to Top
                </Link>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Latest Articles EN */}
        {latestArticles}

        {/* Footer */}
        <footer className="bg-white pt-20 pb-12 relative overflow-hidden border-t border-slate-100">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

              {/* Column 1: Brand */}
              <div
                className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left"
              >
                <Link href="/en" className="inline-flex items-center group">
                  <div className="flex items-center relative tracking-tighter">
                    <span className="text-xl font-extrabold text-blue-600">IA</span>
                    <span className="text-xl font-black text-slate-900">4</span>
                    <span className="ml-1 text-xl font-bold text-slate-900 uppercase tracking-tight">PYMES</span>
                  </div>
                </Link>
                <p className="text-slate-500 text-base leading-relaxed max-w-xs">
                  AI software development company for SMEs: we design, build and integrate the software that cuts your operational costs. Real results and measurable ROI.
                </p>
                <div className="pt-1">
                  <a
                    href="https://kribaia.com/proveedor/ia4pymes-tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block transition-transform hover:scale-105 active:scale-95"
                    title="Kribaia Kriterion Quality Seal - Verified AI Provider"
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

              {/* Column 2: Solutions */}
              <div
                className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left"
              >
                <h4 className="text-base font-black text-slate-900 uppercase tracking-widest">Solutions</h4>
                <ul className="space-y-4">
                  <li><Link href="/en/ai-agents-for-business" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">AI Agents for Business</Link></li>
                  <li><Link href="/en/custom-software-development-smes" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Custom Software</Link></li>
                  <li><Link href="/en/ai-process-automation" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Process Automation</Link></li>
                  <li><Link href="/en/ai-consulting-smes" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">AI Consulting</Link></li>
                  <li><Link href="/en/blog" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">News Blog</Link></li>
                </ul>
              </div>

              {/* Column 3: Explore */}
              <div
                className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left"
              >
                <h4 className="text-base font-black text-slate-900 uppercase tracking-widest">Explore</h4>
                <ul className="space-y-4">
                  <li><Link href="/en#what-we-do" onClick={goToSection("what-we-do")} className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">About Us</Link></li>
                  <li><Link href="/en#faq" onClick={goToSection("faq")} className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">FAQ</Link></li>
                  <li><Link href="/en#consultoria" onClick={scrollToConsulting} className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium cursor-pointer">Book Consultation</Link></li>
                  <li><Link href="https://newsletter.ia4pymes.tech" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Weekly Newsletter</Link></li>
                </ul>
              </div>

              {/* Column 4: Legal */}
              <FadeIn delay={0.5}>
                <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
                  <h4 className="text-base font-black text-slate-900 uppercase tracking-widest">Legal</h4>
                <ul className="space-y-4">
                  <li>
                    <Link href="/en/legal-notice" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Legal Notice</Link>
                  </li>
                  <li>
                    <Link href="/en/privacy-policy" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Privacy</Link>
                  </li>
                  <li>
                    <Link href="/en/cookie-policy" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Cookies</Link>
                  </li>
                  <li>
                    <Link href="/en/terms" className="text-slate-500 hover:text-blue-600 transition-colors text-base font-medium">Terms</Link>
                  </li>
                </ul>
                </div>
              </FadeIn>

              {/* Column 5: Connect */}
              <div
                className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left"
              >
                <h4 className="text-base font-black text-slate-900 uppercase tracking-widest">Connect</h4>
                <div className="space-y-4">
                  <a href="mailto:contacto@ia4pymes.tech" className="flex items-center justify-center md:justify-start gap-3 text-slate-500 hover:text-blue-600 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="text-base font-medium tracking-tight">contacto@ia4pymes.tech</span>
                  </a>
                  <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
                    <a href="https://es.linkedin.com/company/ia4pymestech?trk=public_post_feed-actor-image" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-sm" aria-label="LinkedIn">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=61560704600913" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-[#1877F2] hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-sm" aria-label="Facebook">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="https://www.instagram.com/ia4pymes/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-pink-600 hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-sm" aria-label="Instagram">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="https://www.tiktok.com/@ia4pymes" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-sm" aria-label="TikTok">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.05a9.14 9.14 0 0 0 5.25 1.63V7.23a5.27 5.27 0 0 1-1.34-.54z" />
                      </svg>
                    </a>
                    <a href="https://www.youtube.com/@IA4PYMES" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-red-600 hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-sm" aria-label="YouTube">
                      <Youtube className="w-5 h-5" />
                    </a>
                    <a href="https://x.com/Ia4Pymes" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all transform hover:scale-110 active:scale-95 shadow-sm" aria-label="X (Twitter)">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-600 text-xs font-semibold">
                © 2026 IA4PYMES. All rights reserved.
              </p>
              <div className="flex items-center gap-4 md:gap-6 flex-wrap justify-center">
                <Link href="#contact" className="text-slate-600 hover:text-blue-600 text-xs font-semibold transition-colors">Contact</Link>
                <Link href="/en#consultoria" onClick={scrollToConsulting} className="text-blue-600 hover:text-blue-700 text-xs font-bold transition-colors cursor-pointer">Book Consultation</Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
