import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getService, type ServiceLang } from "@/lib/services-data"
import { mapPostToServices } from "@/lib/blog-service-map"

interface RelatedServiceProps {
    post: { slug: string; title: string; category: string; description?: string }
    lang: ServiceLang
}

/** Spanish posts about construction link to the dedicated landing (separate subdomain). */
const CONSTRUCTION_POST = /constructora|construccion/
const CONSTRUCTION_LANDING = "https://construccion.ia4pymes.tech"

const COPY = {
    es: { heading: "Servicios", highlight: "relacionados", also: "Ver también:" },
    en: { heading: "Related", highlight: "services", also: "See also:" },
} as const

export function RelatedService({ post, lang }: RelatedServiceProps) {
    const match = mapPostToServices(post)
    const primary = getService(match.primary, lang)
    const secondary = match.secondary ? getService(match.secondary, lang) : null
    const copy = COPY[lang]
    const { guide } = primary.pricing

    return (
        <section className="py-16 sm:py-20">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
                <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tighter mb-8">
                    {copy.heading} <span className="text-blue-600">{copy.highlight}</span>
                </h2>

                <Link
                    href={primary.path}
                    className="group block svc-card p-6 sm:p-8 rounded-[2rem]"
                >
                    <span className="flex items-center justify-between gap-4 text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">
                        {primary.name}
                        <ArrowRight className="w-5 h-5 shrink-0 text-blue-600 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="block mt-3 text-slate-600 leading-relaxed">
                        {primary.meta.description}
                    </span>
                </Link>

                {secondary && (
                    <p className="mt-6 text-base font-semibold text-slate-600">
                        {copy.also}{" "}
                        <Link href={secondary.path} className="text-blue-700 hover:text-blue-900 underline underline-offset-4 transition-colors">
                            {secondary.name}
                        </Link>
                    </p>
                )}

                {!guide.href.endsWith(`/${post.slug}`) && (
                    <p className="mt-6 text-base font-semibold">
                        <Link href={guide.href} className="text-blue-700 hover:text-blue-900 underline underline-offset-4 transition-colors">
                            {guide.title}
                        </Link>
                    </p>
                )}

                {lang === "es" && CONSTRUCTION_POST.test(post.slug) && (
                    <p className="mt-6 text-base font-semibold text-slate-600">
                        ¿Tienes una constructora o empresa de reformas?{" "}
                        <a href={CONSTRUCTION_LANDING} className="text-blue-700 hover:text-blue-900 underline underline-offset-4 transition-colors">
                            IA para constructoras y empresas de reformas
                        </a>
                    </p>
                )}
            </div>
        </section>
    )
}
