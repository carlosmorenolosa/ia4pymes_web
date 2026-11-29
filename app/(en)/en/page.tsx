import { LatestArticles } from "@/components/latest-articles"
import { HomeEN } from "./home-en"

export default function Page() {
  return <HomeEN latestArticles={<LatestArticles lang="en" />} />
}
