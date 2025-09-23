import type { PageLoad } from './$types'
import { allPosts } from 'content-collections'

export const load: PageLoad = async () => {
  const posts = allPosts.toSorted((a, b) => b.date.getTime() - a.date.getTime())

  return { posts }
}
