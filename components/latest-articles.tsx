import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getAllPosts, getEnPosts } from "@/lib/blog-data"

const COPY = {
  es: { heading: "Blog y Guías de", base: "/blog", cta: "Ver todas las guías" },
  en: { heading: "Articles & Guides:", base: "/en/blog", cta: "View all articles" },
} as const

/** Server component: `blog-data` holds every article and must never be imported by client code. */
export function LatestArticles({ lang = "es" }: { lang?: "es" | "en" }) {
  const copy = COPY[lang]
  const posts = (lang === "en" ? getEnPosts() : getAllPosts()).slice(0, 3)

  return (
    <section className="py-16 sm:py-20 relative bg-white" aria-labelledby="latest-articles-heading">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <h2 id="latest-articles-heading" className="text-3xl sm:text-5xl font-black tracking-tighter text-slate-900 mb-8 text-center">
          {copy.heading} <span className="text-blue-600">IA4PYMES</span>
        </h2>
        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`${copy.base}/${post.slug}`}
                prefetch={false}
                className="group flex items-center justify-between gap-6 py-5 text-base sm:text-xl font-semibold text-slate-900 hover:text-blue-600 transition-colors"
              >
                {post.title}
                <ArrowRight className="w-5 h-5 shrink-0 text-blue-600" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link href={copy.base} className="text-base font-bold text-blue-600 hover:text-blue-800 hover:underline">
            {copy.cta}
          </Link>
        </p>
      </div>
    </section>
  )
}
