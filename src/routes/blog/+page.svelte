<script lang="ts">
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
</script>

<h1>Blog</h1>

{#each data.posts as post}
  <a href="/blog/{post.id}">
    <article>
      <h2>{post.title}</h2>
      <p>{post.summary}</p>
    </article>
  </a>
{/each}
