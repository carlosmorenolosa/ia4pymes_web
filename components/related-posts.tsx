import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getAllPosts, getEnPosts } from "@/lib/blog-data"
import { getRelatedPosts } from "@/lib/related-posts"
import type { ServiceLang } from "@/lib/services-data"

const COPY = {
    es: { heading: "Artículos relacionados", base: "/blog" },
    en: { heading: "Related articles", base: "/en/blog" },
} as const

export function RelatedPosts({ slug, lang }: { slug: string; lang: ServiceLang }) {
    const related = getRelatedPosts(slug, lang === "en" ? getEnPosts() : getAllPosts())
    if (related.length === 0) return null
    const copy = COPY[lang]

    return (
        <nav className="py-20 bg-[#020617] border-t border-white/5" aria-labelledby="related-posts-heading">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
                <h2 id="related-posts-heading" className="text-2xl sm:text-3xl font-black text-white tracking-tighter mb-8">
                    {copy.heading}
                </h2>
                <ul className="grid sm:grid-cols-2 gap-4">
                    {related.map((post) => (
                        <li key={post.slug} className="flex">
                            <Link
                                href={`${copy.base}/${post.slug}`}
                                className="group flex w-full items-start justify-between gap-4 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                            >
                                <span className="text-base font-bold text-white leading-snug group-hover:text-blue-400 transition-colors">
                                    {post.title}
                                </span>
                                <ArrowRight className="w-5 h-5 shrink-0 text-blue-400 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}
