import type { BlogPost } from "@/lib/blog-data"

const SIMILAR_COUNT = 3

/** Words too common across the blog, in either language, to signal a shared topic. */
const STOPWORDS = new Set(
    ("para pymes pyme como que con del los las una por sus empresa empresas guia nuevo nueva " +
        "the and for with how what your smes sme business businesses guide new").split(" "),
)

function tokenize(post: BlogPost): Set<string> {
    const words = `${post.title} ${post.slug} ${post.category}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .split(/[^a-z0-9]+/)
    return new Set(words.filter((w) => w.length > 2 && !STOPWORDS.has(w) && !/^20\d\d$/.test(w)))
}

interface Index {
    posts: BlogPost[]
    tokens: Set<string>[]
    weights: Map<string, number>
}

const cache = new Map<string, Index>()

/** `posts` must hold a single language, newest first. */
function buildIndex(posts: BlogPost[]): Index {
    const key = `${posts[0]?.lang ?? "es"}:${posts.length}`
    const cached = cache.get(key)
    if (cached) return cached

    const unique = [...new Map(posts.map((p) => [p.slug, p])).values()]
    const tokens = unique.map(tokenize)
    const frequency = new Map<string, number>()
    for (const set of tokens) for (const word of set) frequency.set(word, (frequency.get(word) ?? 0) + 1)
    // Rare words say more about the topic than frequent ones.
    const weights = new Map([...frequency].map(([word, n]) => [word, Math.log(unique.length / n)]))

    const index = { posts: unique, tokens, weights }
    cache.set(key, index)
    return index
}

/**
 * The next older post, followed by the most similar ones.
 * The first link forms a ring over the whole blog, so every post receives at least one inbound link.
 */
export function getRelatedPosts(slug: string, posts: BlogPost[]): BlogPost[] {
    const index = buildIndex(posts)
    const self = index.posts.findIndex((p) => p.slug === slug)
    if (self < 0 || index.posts.length < 2) return []

    const older = (self + 1) % index.posts.length
    const similar = index.posts
        .map((post, i) => {
            let score = 0
            for (const word of index.tokens[i]) {
                if (index.tokens[self].has(word)) score += index.weights.get(word) ?? 0
            }
            return { post, i, score }
        })
        .filter((r) => r.i !== self && r.i !== older && r.score > 0)
        .sort((a, b) => b.score - a.score || a.i - b.i)
        .slice(0, SIMILAR_COUNT)
        .map((r) => r.post)

    return [...similar, index.posts[older]]
}
