import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useHead } from '@unhead/vue'
import { experience } from '@/content/experience'
import { profile } from '@/content/profile'
import { skills } from '@/content/skills'
import { serializeSchema, type SchemaContext } from '@/seo/schema'
import { normalizeSiteUrl } from '@/seo/site'

export const DEFAULT_TITLE = `${profile.name} | ${profile.seo.title}`

export const siteUrl = normalizeSiteUrl(import.meta.env.VITE_SITE_URL)

/** Shared data every JSON-LD graph is built from. */
export const schemaContext: SchemaContext = {
  siteUrl,
  profile,
  experience,
  skills: skills.map((skill) => skill.name),
}

/** Title as shown in the tab and in social previews. */
export function fullTitle(title?: string): string {
  return title ? `${title} | ${profile.name}` : DEFAULT_TITLE
}

export interface SeoImage {
  /** Path under `public/` or absolute URL. */
  src: string
  width: number
  height: number
  alt: string
}

/** Site-wide social preview, used by pages without their own image. */
export const DEFAULT_IMAGE: SeoImage = {
  src: '/og-image.png',
  width: 1200,
  height: 630,
  alt: `${profile.name}, ${profile.role.toLowerCase()}`,
}

interface SeoOptions {
  title?: MaybeRefOrGetter<string | undefined>
  description: MaybeRefOrGetter<string>
  /** Open Graph type: `profile` for the home page, `article` for case studies. */
  type?: MaybeRefOrGetter<'website' | 'profile' | 'article'>
  image?: MaybeRefOrGetter<SeoImage>
  /** schema.org graph (see `src/seo/schema.ts`). */
  schema?: MaybeRefOrGetter<Record<string, unknown> | undefined>
  /** Keep the page out of search results (used by the 404 page). */
  noindex?: boolean
}

const absolute = (src: string) => (src.startsWith('http') ? src : siteUrl + src)

/** Sets the title, description, social preview and structured data of the current page. */
export function useSeo({
  title,
  description,
  type = 'website',
  image = DEFAULT_IMAGE,
  schema,
  noindex = false,
}: SeoOptions) {
  useHead({
    title: () => toValue(title),
    meta: [
      { name: 'description', content: () => toValue(description) },
      {
        name: 'robots',
        content: noindex ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1',
      },
      { property: 'og:type', content: () => toValue(type) },
      { property: 'og:title', content: () => fullTitle(toValue(title)) },
      { property: 'og:description', content: () => toValue(description) },
      { property: 'og:image', content: () => absolute(toValue(image).src) },
      { property: 'og:image:width', content: () => String(toValue(image).width) },
      { property: 'og:image:height', content: () => String(toValue(image).height) },
      { property: 'og:image:alt', content: () => toValue(image).alt },
      { name: 'twitter:title', content: () => fullTitle(toValue(title)) },
      { name: 'twitter:description', content: () => toValue(description) },
      { name: 'twitter:image', content: () => absolute(toValue(image).src) },
      { name: 'twitter:image:alt', content: () => toValue(image).alt },
    ],
    script: computed(() => {
      const graph = toValue(schema)
      return graph
        ? [{ key: 'schema-graph', type: 'application/ld+json', innerHTML: serializeSchema(graph) }]
        : []
    }),
  })
}
