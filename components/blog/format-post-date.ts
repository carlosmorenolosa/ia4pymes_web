/** Dates are stored as YYYY-MM-DD: format them in UTC so the day never shifts. */
export function formatPostDate(date: string, lang: "es" | "en"): string {
  return new Date(date).toLocaleDateString(lang === "en" ? "en-US" : "es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}
