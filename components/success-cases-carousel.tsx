'use client'

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Sliders, MessageCircle, Shield, CheckCircle, Scale, ShoppingBag } from "lucide-react"

interface SuccessCase {
  title: string
  company: string
  description: string
  icon: typeof Scale
  color: "blue" | "orange" | "green" | "purple"
  benefit: string
  link?: { label: string; href: string }
}

/** Only figures the company can back up: no estimated ROI or hours saved. */
const caseData: Record<"es" | "en", SuccessCase[]> = {
  es: [
    {
      title: "Asociación Hostelera y Turística",
      company: "Dos chatbots de atención 24/7",
      description: "Un chatbot atiende a los visitantes de la web y otro a los asociados, con información de la base documental de la asociación. Gestionan más de 270 conversaciones al mes y se implantaron en 4 semanas.",
      icon: MessageCircle, color: "green",
      benefit: "Más de 270 conversaciones al mes",
      link: { label: "Leer el caso de los chatbots", href: "/blog/caso-real-chatbots-ia-hosteleria-navarra" },
    },
    {
      title: "Empresa de Construcción e Infraestructuras",
      company: "Generación de presupuestos",
      description: "Sistema que calcula presupuestos para el sector de la construcción y acelera la preparación de ofertas comerciales.",
      icon: Sliders, color: "orange",
      benefit: "Presupuestos preparados con IA",
    },
    {
      title: "Bufete de Abogados Corporativo",
      company: "Auditoría operativa y LegalTech",
      description: "Auditoría de los procesos legales para identificar ineficiencias y oportunidades de automatización. Entregamos un informe técnico con las soluciones de IA, el análisis de costes y el ROI proyectado.",
      icon: Scale, color: "blue",
      benefit: "Hoja de ruta técnica y análisis de ROI entregados",
    },
    {
      title: "Agencia de Viajes y Operador Turístico",
      company: "Asistente conversacional para clientes",
      description: "Asistente conversacional para el sector turismo que responde a las consultas de los clientes las 24 horas del día. Lleva 2 años activo.",
      icon: MessageCircle, color: "green",
      benefit: "Atención 24/7, 2 años activo",
    },
    {
      title: "Operador Logístico Portuario",
      company: "Mantenimiento y análisis predictivo",
      description: "Modelo de machine learning para logística portuaria que ayuda a anticipar incidencias y a planificar recursos. Lleva 2 años activo.",
      icon: Shield, color: "purple",
      benefit: "Análisis predictivo, 2 años activo",
    },
    {
      title: "Plataforma E-Commerce & Retail",
      company: "Plataforma web y tienda online",
      description: "Desarrollo e implantación de su plataforma web y su tienda online a medida.",
      icon: ShoppingBag, color: "blue",
      benefit: "Tienda online implantada",
    },
  ],
  en: [
    {
      title: "Hospitality & Tourism Association",
      company: "Two 24/7 support chatbots",
      description: "One chatbot serves website visitors and another serves members, using the association's own documents. They handle more than 270 conversations a month and were implemented in 4 weeks.",
      icon: MessageCircle, color: "green",
      benefit: "More than 270 conversations a month",
    },
    {
      title: "Construction & Infrastructure Firm",
      company: "Quote generation",
      description: "A system that calculates quotes for the construction sector and speeds up the preparation of commercial bids.",
      icon: Sliders, color: "orange",
      benefit: "Quotes prepared with AI",
    },
    {
      title: "Corporate Law Firm",
      company: "Operational and LegalTech audit",
      description: "An audit of legal processes to identify inefficiencies and automation opportunities. We delivered a technical report with the AI solutions, cost analysis and projected ROI.",
      icon: Scale, color: "blue",
      benefit: "Technical roadmap and ROI analysis delivered",
    },
    {
      title: "Travel Agency & Tour Operator",
      company: "Conversational customer assistant",
      description: "A conversational assistant for the tourism sector that answers customer enquiries 24 hours a day. It has been active for 2 years.",
      icon: MessageCircle, color: "green",
      benefit: "24/7 support, active for 2 years",
    },
    {
      title: "Port Logistics Operator",
      company: "Predictive maintenance and analytics",
      description: "A machine learning model for port logistics that helps anticipate incidents and plan resources. It has been active for 2 years.",
      icon: Shield, color: "purple",
      benefit: "Predictive analytics, active for 2 years",
    },
    {
      title: "E-Commerce & Retail Brand",
      company: "Web platform and online store",
      description: "Development and implementation of their custom web platform and online store.",
      icon: ShoppingBag, color: "blue",
      benefit: "Online store implemented",
    },
  ],
}

// 3D Tilt Card Component
const TiltCard = ({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20 // Reducido de /10 a /20 para ser más sutil
    const rotateY = (centerX - x) / 20 // Reducido de /10 a /20 para ser más sutil
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)` // Reducido translateZ de 20px a 10px
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  }

  return (
    <div
      ref={cardRef}
      className={`transition-transform duration-500 ease-out ${className}`} // Cambiado de duration-300 a duration-500
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  )
}

export const SuccessCasesCarousel = ({ lang = "es" }: { lang?: "es" | "en" }) => {
  const successCases = caseData[lang]
  const counterLabel = lang === "en" ? "of" : "de"
  const counterSuffix = lang === "en" ? "success cases" : "casos de éxito"
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % successCases.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev + 1) % successCases.length)
  }

  const prevSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev - 1 + successCases.length) % successCases.length)
  }

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentSlide(index)
  }

  return (
    <div className="relative max-w-5xl mx-auto py-12 sm:py-16 px-4 sm:px-8" style={{ zIndex: 100 }}>
      <div className="relative overflow-hidden" style={{ zIndex: 100 }}>
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {successCases.map((case_, index) => {
            const IconComponent = case_.icon
            return (
              <div key={index} className="w-full flex-shrink-0 px-4 sm:px-12">
                <div className="mx-auto max-w-3xl" style={{ zIndex: 1000 }}>
                  <TiltCard className="relative" style={{ zIndex: 1000 }}>
                    <div
                      className="flex flex-col p-8 sm:p-10 lg:p-12 rounded-3xl h-full text-left bg-white border border-slate-200 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 cursor-pointer group relative"
                      style={{
                        zIndex: 1000,
                        position: "relative",
                        isolation: "isolate",
                      }}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start mb-6 relative z-10 gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl sm:text-3xl font-bold text-slate-800 mb-2 break-words group-hover:text-slate-900 transition-colors duration-300">
                            {case_.title}
                          </h3>
                          <p className="text-xl sm:text-xl font-semibold text-slate-600 break-words group-hover:text-slate-700 transition-colors duration-300">
                            {case_.company}
                          </p>
                        </div>
                        <div
                          className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center shrink-0 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600"
                        >
                          <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 transition-transform duration-500 group-hover:scale-110" />
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed flex-grow mb-6 sm:mb-8 text-base sm:text-xl relative z-10 group-hover:text-gray-800 transition-colors duration-300 whitespace-pre-line">
                        {case_.description}
                      </p>
                      <div className="mt-auto pt-6 sm:pt-8 border-t border-gray-200/80 relative z-10 group-hover:border-gray-300/80 transition-colors duration-300">
                        <div className="flex items-center gap-3">
                          <CheckCircle
                            className={`w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 transition-all duration-500 group-hover:scale-110 ${case_.color === "blue"
                              ? "text-blue-600 group-hover:text-blue-700"
                              : case_.color === "orange"
                                ? "text-orange-600 group-hover:text-orange-700"
                                : case_.color === "green"
                                  ? "text-green-600 group-hover:text-green-700"
                                  : "text-purple-600 group-hover:text-purple-700"
                              }`}
                          />
                          <p className="text-base sm:text-xl font-semibold text-slate-700 break-words group-hover:text-slate-800 transition-colors duration-300">
                            {case_.benefit}
                          </p>
                        </div>
                        {case_.link ? (
                          <Link
                            href={case_.link.href}
                            tabIndex={index === currentSlide ? undefined : -1}
                            className="inline-block mt-4 text-base font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                          >
                            {case_.link.label}
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      {/* Navigation Arrows */}
      <motion.button
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        onClick={prevSlide}
        className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-0 xl:-left-20 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-white/95 shadow-lg rounded-full hover:bg-white transition-colors duration-300 border border-gray-200"
        style={{ zIndex: 1001 }}
        aria-label={lang === "en" ? "Previous slide" : "Anterior caso de éxito"}
      >
        <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        onClick={nextSlide}
        className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-0 xl:-right-20 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-white/95 shadow-lg rounded-full hover:bg-white transition-colors duration-300 border border-gray-200"
        style={{ zIndex: 1001 }}
        aria-label={lang === "en" ? "Next slide" : "Siguiente caso de éxito"}
      >
        <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
      </motion.button>
      {/* Dot Navigation */}
      <div className="flex justify-center mt-8 gap-3" style={{ zIndex: 1001 }}>
        {successCases.map((_, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => goToSlide(index)}
            aria-label={lang === "en" ? `Go to slide ${index + 1}` : `Ir al caso de éxito ${index + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? "bg-blue-600 shadow-lg scale-125" : "bg-gray-300 hover:bg-gray-400"
              }`}
          />
        ))}
      </div>
      {/* Progress Bar */}
      <div className="mt-6 w-full bg-gray-200 rounded-full h-1 overflow-hidden" style={{ zIndex: 1001 }}>
        <div
          className="bg-blue-600 h-1 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${((currentSlide + 1) / successCases.length) * 100}%` }}
        >
        </div>
      </div>
      {/* Case Counter */}
      <div className="text-center mt-4 text-base text-gray-600" style={{ zIndex: 1001 }}>
        <span className="font-semibold text-blue-600">{currentSlide + 1}</span>{" "}
        {counterLabel}{" "}
        <span className="font-semibold">{successCases.length}</span> {counterSuffix}
      </div>
    </div>
  )
}