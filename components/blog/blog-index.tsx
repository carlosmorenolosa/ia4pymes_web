import Image from "next/image"
import Link from "next/link"
import { HomeHeader } from "@/components/home-header"
import { SiteFooter } from "@/components/site-footer"
import { BlogCta } from "@/components/blog/blog-cta"
import { formatPostDate } from "@/components/blog/format-post-date"
import type { BlogPost } from "@/lib/blog-data"
import "@/components/home-redesign/home-redesign.css"

const COPY = {
  es: {
    base: "/blog",
    other: "/en/blog",
    title: (
      <>
        Blog de <span>IA4PYMES</span>
      </>
    ),
    lead: "Guías técnicas, casos reales y arquitecturas de automatización con IA para PYMEs. Aprende a integrar agentes autónomos, desplegar LLMs privados y reducir costes operativos en tu empresa.",
    latest: "Último",
    empty: "Todavía no hay artículos publicados.",
  },
  en: {
    base: "/en/blog",
    other: "/blog",
    title: (
      <>
        Blog <span>IA4PYMES</span> EN
      </>
    ),
    lead: "Technical guides, real-world case studies, and AI automation architectures for SMEs. Learn how to integrate autonomous agents, deploy private LLMs, and cut operational costs in your business.",
    latest: "Latest",
    empty: "No articles published yet.",
  },
} as const

/** Blog listing, shared by both languages. */
export function BlogIndex({ posts, lang }: { posts: BlogPost[]; lang: "es" | "en" }) {
  const copy = COPY[lang]

  return (
    <div className="home-v2 svc pg">
      <HomeHeader splashFinished={true} lang={lang} switchHref={copy.other} />
      <main className="bg-transparent">
        <div className="nx">
          <section id="inicio" className="nx-hero" aria-labelledby="blog-heading">
            <div className="wrap">
              <h1 id="blog-heading">{copy.title}</h1>
              <p className="lead">{copy.lead}</p>
              {lang === "en" ? (
                <p className="pg-note">
                  Most of our content is published in <Link href="/blog">Spanish first</Link>. New articles from April 2026
                  are published in both languages.
                </p>
              ) : null}
            </div>
          </section>
        </div>

        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            {posts.length === 0 ? (
              <p className="text-center text-xl text-slate-600">{copy.empty}</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {posts.map((post, index) => (
                  <Link key={post.slug} href={`${copy.base}/${post.slug}`} prefetch={false} className="group block">
                    <article className="svc-card h-full flex flex-col rounded-[2rem] overflow-hidden">
                      <div className="relative h-52 bg-slate-100">
                        {post.image ? (
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover"
                          />
                        ) : null}
                      </div>
                      <div className="p-6 sm:p-8 flex flex-col flex-grow">
                        <p className="text-base font-semibold text-blue-700 mb-3">
                          {index === 0 ? `${copy.latest} · ` : ""}
                          {post.category}
                        </p>
                        <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug tracking-tight group-hover:text-blue-700 transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-base text-slate-600 leading-relaxed mb-6 line-clamp-3">{post.description}</p>
                        <p className="mt-auto text-base text-slate-600">
                          <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time> · {post.readingTime}
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <BlogCta lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  )
}
