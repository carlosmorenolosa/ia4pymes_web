import { RootDocument } from "@/components/root-document"
import NotFound from "@/app/(es)/not-found"

export { metadata } from "@/app/(es)/not-found"

/** 404 for URLs that match no route, which no root layout can wrap. */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="es">
      <NotFound />
    </RootDocument>
  )
}
