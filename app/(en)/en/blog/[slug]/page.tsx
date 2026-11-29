import { ArticleView } from "@/components/blog/article-view"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getPostBySlugEN, getEnPosts } from "@/lib/blog-data"

interface PageProps {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
    const posts = getEnPosts()
    return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const post = getPostBySlugEN(slug)

    if (!post) {
        return {
            title: "Article not found | IA4PYMES",
            description: "The article you are looking for does not exist.",
        }
    }

    return {
        title: `${post.title} | IA4PYMES Blog`,
        description: post.description,
        alternates: {
            canonical: `https://ia4pymes.tech/en/blog/${post.slug}`,
            ...(post.translationSlug ? {
                languages: {
                    "es": `https://ia4pymes.tech/blog/${post.translationSlug}`,
                    "en": `https://ia4pymes.tech/en/blog/${post.slug}`,
                    "x-default": `https://ia4pymes.tech/blog/${post.translationSlug}`,
                }
            } : {
                languages: {
                    "en": `https://ia4pymes.tech/en/blog/${post.slug}`,
                }
            }),
        },
        openGraph: {
            title: post.title,
            description: post.description,
            type: "article",
            publishedTime: post.date,
            authors: [post.author],
            images: post.image ? [post.image] : [],
            locale: "en_US",
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.description,
            images: post.image ? [post.image] : [],
        },
    }
}

function extractFaqsFromMarkdown(content: string): Array<{ question: string; answer: string }> {
    const faqs: Array<{ question: string; answer: string }> = []
    const lines = content.split('\n')
    let currentQuestion = ''
    let currentAnswerLines: string[] = []

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim()
        const isHeaderQuestion = /^#{1,4}\s+(¿.+\?|\?.+|.*\?)/i.test(line) || /^#{1,4}\s+.*(FAQ|Questions|Frequently Asked)/i.test(line)
        const isQuestionPattern = line.startsWith('**How') || line.startsWith('**What') || line.startsWith('**Why') || line.startsWith('**Can')

        if (isHeaderQuestion || isQuestionPattern) {
            if (currentQuestion && currentAnswerLines.length > 0) {
                const cleanQuestion = currentQuestion.replace(/^#{1,4}\s+/, '').replace(/^\*\*/, '').replace(/\*\*$/, '').trim()
                const cleanAnswer = currentAnswerLines.join(' ').replace(/[*_#`]/g, '').trim()
                if (cleanQuestion.length > 5 && cleanAnswer.length > 10) {
                    faqs.push({ question: cleanQuestion, answer: cleanAnswer })
                }
                currentAnswerLines = []
            }
            currentQuestion = line
        } else if (currentQuestion && line.length > 0 && !line.startsWith('#') && !line.startsWith('---')) {
            currentAnswerLines.push(line)
        }
    }

    if (currentQuestion && currentAnswerLines.length > 0) {
        const cleanQuestion = currentQuestion.replace(/^#{1,4}\s+/, '').replace(/^\*\*/, '').replace(/\*\*$/, '').trim()
        const cleanAnswer = currentAnswerLines.join(' ').replace(/[*_#`]/g, '').trim()
        if (cleanQuestion.length > 5 && cleanAnswer.length > 10) {
            faqs.push({ question: cleanQuestion, answer: cleanAnswer })
        }
    }

    return faqs.slice(0, 6)
}

export default async function EnBlogPostPage({ params }: PageProps) {
    const { slug } = await params
    const post = getPostBySlugEN(slug)

    if (!post) {
        notFound()
    }

    const faqs = extractFaqsFromMarkdown(post.content)

    return (
        <>
            {/* Article / BlogPosting JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BlogPosting",
                        "headline": post.title,
                        "description": post.description,
                        "image": post.image ? (post.image.startsWith("http") ? post.image : `https://ia4pymes.tech${post.image}`) : "https://ia4pymes.tech/og-image.png",
                        "datePublished": new Date(post.date).toISOString(),
                        "dateModified": new Date((post as any).updatedAt ?? post.date).toISOString(),
                        "inLanguage": "en",
                        "articleSection": post.category,
                        "author": {
                            "@type": "Organization",
                            "name": post.author,
                            "url": "https://ia4pymes.tech",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://ia4pymes.tech/LOGO.png"
                            }
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "IA4PYMES",
                            "url": "https://ia4pymes.tech",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://ia4pymes.tech/LOGO.png"
                            }
                        },
                        "mainEntityOfPage": {
                            "@type": "WebPage",
                            "@id": `https://ia4pymes.tech/en/blog/${post.slug}`
                        }
                    })
                }}
            />

            {/* TechArticle JSON-LD Schema (GEO Optimization) */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "TechArticle",
                        "headline": post.title,
                        "description": post.description,
                        "proficiencyLevel": "Intermediate",
                        "articleSection": post.category,
                        "inLanguage": "en",
                        "image": post.image ? (post.image.startsWith("http") ? post.image : `https://ia4pymes.tech${post.image}`) : "https://ia4pymes.tech/og-image.png",
                        "datePublished": new Date(post.date).toISOString(),
                        "dateModified": new Date((post as any).updatedAt ?? post.date).toISOString(),
                        "author": {
                            "@type": "Organization",
                            "name": post.author,
                            "url": "https://ia4pymes.tech"
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "IA4PYMES",
                            "url": "https://ia4pymes.tech",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://ia4pymes.tech/LOGO.png"
                            }
                        },
                        "mainEntityOfPage": {
                            "@type": "WebPage",
                            "@id": `https://ia4pymes.tech/en/blog/${post.slug}`
                        }
                    })
                }}
            />

            {/* FAQPage JSON-LD Schema (GEO & Rich Snippets) */}
            {faqs.length > 0 && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            "mainEntity": faqs.map((faq) => ({
                                "@type": "Question",
                                "name": faq.question,
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": faq.answer,
                                },
                            })),
                        }),
                    }}
                />
            )}

            {/* BreadcrumbList JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            {
                                "@type": "ListItem",
                                "position": 1,
                                "name": "Home",
                                "item": "https://ia4pymes.tech/en"
                            },
                            {
                                "@type": "ListItem",
                                "position": 2,
                                "name": "Blog",
                                "item": "https://ia4pymes.tech/en/blog"
                            },
                            {
                                "@type": "ListItem",
                                "position": 3,
                                "name": post.category,
                                "item": `https://ia4pymes.tech/en/blog?category=${encodeURIComponent(post.category)}`
                            },
                            {
                                "@type": "ListItem",
                                "position": 4,
                                "name": post.title,
                                "item": `https://ia4pymes.tech/en/blog/${post.slug}`
                            }
                        ]
                    })
                }}
            />

            <ArticleView post={post} lang="en" />
        </>
    )
}
