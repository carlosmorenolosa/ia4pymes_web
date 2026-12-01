import Link from "next/link"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { HomeHeader } from "@/components/home-header"
import { SiteFooter } from "@/components/site-footer"
import ReadingProgressBar from "@/components/reading-progress-bar"
import { RelatedService } from "@/components/related-service"
import { RelatedPosts } from "@/components/related-posts"
import { BlogCta } from "@/components/blog/blog-cta"
import { formatPostDate } from "@/components/blog/format-post-date"
import { promotesConstructionLanding } from "@/lib/construction"
import type { BlogPost } from "@/lib/blog-data"
import "@/components/home-redesign/home-redesign.css"

const COPY = {
  es: {
    base: "/blog",
    otherBase: "/en/blog",
    back: "Volver al blog",
    updated: "Actualizado el",
    translation: "Read this article in English",
    otherLang: "en",
  },
  en: {
    base: "/en/blog",
    otherBase: "/blog",
    back: "Back to the blog",
    updated: "Updated",
    translation: "Leer este artículo en español",
    otherLang: "es",
  },
} as const

/** Article page body, shared by both languages. */
export function ArticleView({ post, lang }: { post: BlogPost; lang: "es" | "en" }) {
  const copy = COPY[lang]
  const translation = post.translationSlug ? `${copy.otherBase}/${post.translationSlug}` : null

  return (
    <div className="home-v2 svc pg pg-article">
      <ReadingProgressBar />
      <HomeHeader splashFinished={true} lang={lang} switchHref={translation ?? copy.otherBase} />
      <main className="bg-transparent">
        <div className="nx">
          <section id="inicio" className="nx-hero" aria-labelledby="article-heading">
            <div className="wrap">
              <p className="pg-links">
                <Link href={copy.base}>← {copy.back}</Link>
                {translation ? (
                  <Link href={translation} hrefLang={copy.otherLang} lang={copy.otherLang}>
                    {copy.translation}
                  </Link>
                ) : null}
              </p>
              <h1 id="article-heading">{post.title}</h1>
              <p className="pg-meta">
                <strong>{post.category}</strong> · {post.author} ·{" "}
                <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time> · <span className="whitespace-nowrap">{post.readingTime}</span>
                {post.updatedAt ? (
                  <>
                    {" "}
                    · {copy.updated} <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt, lang)}</time>
                  </>
                ) : null}
              </p>
            </div>
          </section>
        </div>

        <article className="py-12 sm:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-[75ch]">
            <div className="blog-article-content max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  table: ({ children }) => (
                    <div className="pg-table">
                      <table>{children}</table>
                    </div>
                  ),
                  pre: ({ children }) => <pre className="pg-pre">{children}</pre>,
                  a: ({ href, children }) =>
                    href && (href.startsWith("/") || href.startsWith("#")) ? (
                      <Link href={href}>{children}</Link>
                    ) : (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {children}
                      </a>
                    ),
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>
          </div>
        </article>

        <RelatedService post={post} lang={lang} />
        <RelatedPosts slug={post.slug} lang={lang} />
        <BlogCta lang={lang} variant={promotesConstructionLanding(post) ? "construction" : undefined} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  )
}
