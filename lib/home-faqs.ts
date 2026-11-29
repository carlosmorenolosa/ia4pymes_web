import { TIMELINE } from "@/lib/timeline"

/** Single source for the home FAQ: the visible accordion and the FAQPage schema both read it. */
export const HOME_FAQS: Record<"es" | "en", { question: string; answer: string }[]> = {
  es: [
    {
      question: "¿Qué es IA4PYMES?",
      answer:
        "IA4PYMES es una empresa de desarrollo de software especializada en inteligencia artificial para pymes en España. Diseñamos y desarrollamos software a medida, agentes de IA privados y automatizaciones de procesos. Calculamos el ROI esperado de cada proyecto antes de desarrollar: si los números no salen, no avanzamos.",
    },
    {
      question: "¿Qué servicios de IA para pymes ofrecéis?",
      answer:
        "Cuatro: desarrollo de software a medida, automatización de procesos con IA, agentes de IA para web, WhatsApp, correo y teléfono, y consultoría de IA. Nuestro equipo interno diseña, programa e integra cada proyecto.",
    },
    {
      question: "¿Cuánto cuesta implementar IA en una pyme?",
      answer:
        "La consultoría inicial cuesta 299 € + IVA y la descontamos al 100% si desarrollamos el proyecto. El desarrollo depende del alcance; al pedir presupuesto eliges entre 2.000-10.000 €, 10.000-30.000 €, 30.000-50.000 € o más de 50.000 €.",
    },
    {
      question: "¿Con qué programas os integráis?",
      answer:
        "Con Holded, Sage, A3, Odoo y SAP, con CRM como Salesforce o HubSpot, y con Gmail, Outlook y WhatsApp. No tienes que cambiar los programas que ya usas.",
    },
    {
      question: "¿Es útil esta solución para mi sector?",
      answer:
        "La clave no es a qué te dedicas, sino qué procesos lentos o repetitivos tienes. Si hay tareas que se repiten en tu negocio, calculamos si compensa automatizarlas.",
    },
    {
      question: "¿Mis empleados necesitan entender de Inteligencia Artificial?",
      answer:
        "No. Al ser proyectos a medida, les explicamos el funcionamiento de viva voz, paso a paso y de forma clara.",
    },
    {
      question: "¿Qué pasa si la inversión no sale a cuenta?",
      answer:
        "Antes de desarrollar calculamos el retorno de inversión esperado. Si los números no te benefician, no avanzamos.",
    },
    {
      question: "¿Están a salvo los datos de mi empresa?",
      answer:
        "Sí. Cumplimos con el RGPD, firmamos un acuerdo de confidencialidad y tu información no se usa para entrenar modelos de IA públicos.",
    },
    { question: "¿Cuáles son los plazos de entrega?", answer: TIMELINE.es },
  ],
  en: [
    {
      question: "What is IA4PYMES?",
      answer:
        "IA4PYMES is a software development company specialized in artificial intelligence for SMEs in Spain. We design and build custom software, private AI agents and process automation. We calculate each project's expected ROI before building: if the numbers don't work, we don't go ahead.",
    },
    {
      question: "Which AI services for SMEs do you offer?",
      answer:
        "Four: custom software development, AI process automation, AI agents for web, WhatsApp, email and phone, and AI consulting. Our in-house team designs, codes and integrates each project.",
    },
    {
      question: "How much does it cost to implement AI in an SME?",
      answer:
        "The initial consultation costs 299 € + VAT and we deduct all of it if we build the project. Development depends on scope; when you request a quote you choose between 2,000-10,000 €, 10,000-30,000 €, 30,000-50,000 € or more than 50,000 €.",
    },
    {
      question: "Which software do you integrate with?",
      answer:
        "Holded, Sage, A3, Odoo and SAP, CRMs such as Salesforce or HubSpot, and Gmail, Outlook and WhatsApp. You keep the software you already use.",
    },
    {
      question: "Is this solution useful for my industry?",
      answer:
        "What matters is which slow or repetitive processes you have. If tasks repeat in your business, we calculate whether automating them pays off.",
    },
    {
      question: "Do my employees need to understand Artificial Intelligence?",
      answer: "No. Since these are custom projects, we explain how everything works in person, clearly and step by step.",
    },
    {
      question: "What if the investment doesn't pay off?",
      answer:
        "Before building we calculate the expected return on investment. If the numbers don't work in your favour, we don't go ahead.",
    },
    {
      question: "Is my company's data safe?",
      answer:
        "Yes. We comply with GDPR, sign a confidentiality agreement, and your information is not used to train public AI models.",
    },
    { question: "What are the delivery timelines?", answer: TIMELINE.en },
  ],
}
