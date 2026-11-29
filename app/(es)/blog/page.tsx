import { BlogIndex } from "@/components/blog/blog-index"
import type { Metadata } from "next"
import { getAllPosts } from "@/lib/blog-data"

export const metadata: Metadata = {
    title: "Blog de IA para PYMES | IA4PYMES",
    description: "Guías prácticas de IA para PYMES: casos reales, cálculos y pasos concretos para automatizar procesos.",
    keywords: [
        "blog inteligencia artificial empresas",
        "casos de uso IA para PYMES",
        "herramientas IA 2026",
        "automatización con IA ejemplos reales",
        "tendencias inteligencia artificial empresas",
        "chatbots para empresas españa",
        "agentes IA autónomos empresas",
        "cómo aplicar IA en mi negocio",
    ],
    alternates: {
        canonical: "https://ia4pymes.tech/blog",
        languages: {
            "es": "https://ia4pymes.tech/blog",
            "en": "https://ia4pymes.tech/en/blog",
            "x-default": "https://ia4pymes.tech/blog",
        },
    },
    openGraph: {
        title: "Blog de IA para PYMES | IA4PYMES",
        description: "Guías prácticas de IA para PYMES: casos reales, cálculos y pasos concretos para automatizar procesos.",
        url: "https://ia4pymes.tech/blog",
        type: "website",
        images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Blog IA4PYMES" }],
    },
}

export default function BlogPage() {
    const posts = getAllPosts()

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Blog de IA4PYMES — Inteligencia Artificial para Empresas",
        "description": "Artículos sobre IA, automatización y transformación digital para PYMES",
        "url": "https://ia4pymes.tech/blog",
        "itemListElement": posts.map((post, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `https://ia4pymes.tech/blog/${post.slug}`,
            "name": post.title,
        })),
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
            />
            <BlogIndex posts={posts} lang="es" />
        </>
    )
}
