import { MetadataRoute } from 'next'
import { getAllPosts, getEnPosts } from '@/lib/blog-data'

// Fixed date of the last substantive edit to the service pages; update when their content changes.
const SERVICES_LAST_MODIFIED = '2026-11-29'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://ia4pymes.tech'
    const posts = getAllPosts()
    const enPosts = getEnPosts()

    const blogUrls = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt ?? post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    const enBlogUrls = enPosts.map((post) => ({
        url: `${baseUrl}/en/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt ?? post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))


    const latestDate = posts.length > 0 
        ? new Date(posts.reduce((latest, post) => new Date(post.date) > new Date(latest.date) ? post : latest).date) 
        : new Date()

    const servicesLastModified = new Date(SERVICES_LAST_MODIFIED)
    const servicePaths = [
        '/agentes-ia-empresas',
        '/desarrollo-software-a-medida-pymes',
        '/automatizacion-procesos-ia',
        '/consultoria-ia-pymes',
        '/en/ai-agents-for-business',
        '/en/custom-software-development-smes',
        '/en/ai-process-automation',
        '/en/ai-consulting-smes',
    ]
    const serviceUrls = servicePaths.map((path) => ({
        url: `${baseUrl}${path}`,
        lastModified: servicesLastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
    }))

    return [
        {
            url: baseUrl,
            lastModified: latestDate,
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${baseUrl}/en`,
            lastModified: latestDate,
            changeFrequency: 'weekly',
            priority: 0.95,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: latestDate,
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/en/blog`,
            lastModified: latestDate,
            changeFrequency: 'daily',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/politica-privacidad`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/en/privacy-policy`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/aviso-legal`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/en/legal-notice`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/politica-cookies`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/en/cookie-policy`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terminos`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/en/terms`,
            lastModified: latestDate,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        ...serviceUrls,
        ...blogUrls,
        ...enBlogUrls,
    ]
}
