import { BlogIndex } from "@/components/blog/blog-index"
import type { Metadata } from "next"
import { getEnPosts } from "@/lib/blog-data"

export const metadata: Metadata = {
    title: "IA4PYMES Blog | Artificial Intelligence for Business",
    description: "Strategic analysis, cutting-edge news, and advanced AI use cases for the business world. Published in English.",
    keywords: [
        "artificial intelligence blog",
        "SME automation",
        "AI trends 2026",
        "autonomous agents",
        "business innovation",
        "AI for business English",
    ],
    alternates: {
        canonical: "https://ia4pymes.tech/en/blog",
        languages: {
            "es": "https://ia4pymes.tech/blog",
            "en": "https://ia4pymes.tech/en/blog",
            "x-default": "https://ia4pymes.tech/blog",
        },
    },
    openGraph: {
        title: "IA4PYMES Blog | Artificial Intelligence for Business",
        description: "Strategic analysis and advanced AI use cases for the business world.",
        url: "https://ia4pymes.tech/en/blog",
        type: "website",
        locale: "en_US",
    },
}

export default function EnBlogPage() {
    const posts = getEnPosts()

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "IA4PYMES Blog — Artificial Intelligence for Business",
        "description": "Articles on AI, automation, and digital transformation for SMEs",
        "url": "https://ia4pymes.tech/en/blog",
        "itemListElement": posts.map((post, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `https://ia4pymes.tech/en/blog/${post.slug}`,
            "name": post.title,
        })),
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
            />
            <BlogIndex posts={posts} lang="en" />
        </>
    )
}
