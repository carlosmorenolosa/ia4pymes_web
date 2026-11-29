import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getAllPosts, getEnPosts } from "@/lib/blog-data"
import { getRelatedPosts } from "@/lib/related-posts"
import type { ServiceLang } from "@/lib/services-data"

const COPY = {
    es: { heading: "Artículos", highlight: "relacionados", base: "/blog" },
    en: { heading: "Related", highlight: "articles", base: "/en/blog" },
} as const

export function RelatedPosts({ slug, lang }: { slug: string; lang: ServiceLang }) {
    const related = getRelatedPosts(slug, lang === "en" ? getEnPosts() : getAllPosts())
    if (related.length === 0) return null
    const copy = COPY[lang]

    return (
        <nav className="py-16 sm:py-20 bg-white" aria-labelledby="related-posts-heading">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
                <h2 id="related-posts-heading" className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tighter mb-8">
                    {copy.heading} <span className="text-blue-600">{copy.highlight}</span>
                </h2>
                <ul className="grid sm:grid-cols-2 gap-4">
                    {related.map((post) => (
                        <li key={post.slug} className="flex">
                            <Link
                                href={`${copy.base}/${post.slug}`}
                                className="group flex w-full items-start justify-between gap-4 svc-card p-6 rounded-[1.5rem]"
                            >
                                <span className="text-base font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                                    {post.title}
                                </span>
                                <ArrowRight className="w-5 h-5 shrink-0 text-blue-600 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}
