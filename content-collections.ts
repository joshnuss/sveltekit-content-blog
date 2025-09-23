import { defineCollection, defineConfig } from '@content-collections/core'
import { compileMarkdown } from '@content-collections/markdown'
import { z } from 'zod'

const authors = defineCollection({
  name: 'authors',
  directory: 'content/authors',
  include: '*.json',
  parser: 'json',
  schema: z.object({
    name: z.string(),
    title: z.string(),
    bio: z.string()
  })
})

const posts = defineCollection({
  name: 'posts',
  directory: 'content/posts',
  include: '*.md',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    tags: z.array(z.string()).optional()
  }),
  transform: async (doc, context) => {
    const html = await compileMarkdown(context, doc)

    return {
      ...doc,
      id: doc._meta.path,
      html
    }
  }
})

export default defineConfig({
  collections: [authors, posts]
})
