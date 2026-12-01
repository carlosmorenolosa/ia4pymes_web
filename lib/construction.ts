/** Dedicated landing for construction and renovation companies (separate subdomain). */
export const CONSTRUCTION_LANDING = "https://construccion.ia4pymes.tech"

const CONSTRUCTION_TOPIC = /constructora|construcci[oó]n/i

/** Construction posts get a link to the landing, whether the slug or the category names the sector. */
export function isConstructionPost(post: { slug: string; category: string }): boolean {
  return CONSTRUCTION_TOPIC.test(post.slug) || CONSTRUCTION_TOPIC.test(post.category)
}

/** Posts that already send the reader to the landing close with its free diagnostic. */
export function promotesConstructionLanding(post: { content: string }): boolean {
  return post.content.includes(CONSTRUCTION_LANDING)
}
