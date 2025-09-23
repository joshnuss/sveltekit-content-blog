import type { PageLoad } from './$types'
import { error } from '@sveltejs/kit'
import { allPosts } from 'content-collections'

export const load: PageLoad = ({ params }) => {
  const post = allPosts.find((post) => post.id == params.id)

  if (!post) {
    error(404, 'Page not found')
  }

  return { post }
}
