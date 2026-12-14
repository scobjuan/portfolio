import type { ExperienceItem, Profile, Project } from '@/content/types'

/**
 * Builders for the schema.org JSON-LD graph of each page. Every page repeats the
 * `Person` and `WebSite` nodes and links to them by `@id`, so search engines tie
 * all pages and the social profiles in `sameAs` to the same person.
 */

type Node = Record<string, unknown>

export interface SchemaContext {
  siteUrl: string
  profile: Profile
  experience: ExperienceItem[]
  /** Skill names, used as `knowsAbout`. */
  skills: string[]
}

export const personId = (siteUrl: string) => `${siteUrl}/#person`
export const websiteId = (siteUrl: string) => `${siteUrl}/#website`

const absolute = (siteUrl: string, path: string) =>
  path.startsWith('http') ? path : siteUrl + path

export function personNode({ siteUrl, profile, experience, skills }: SchemaContext): Node {
  const current = experience.find((item) => item.endYear === null)
  return {
    '@type': 'Person',
    '@id': personId(siteUrl),
    name: profile.name,
    givenName: profile.firstName,
    familyName: profile.lastName,
    alternateName: profile.alternateNames,
    jobTitle: profile.role,
    description: profile.seo.description,
    url: `${siteUrl}/`,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.address.locality,
      addressRegion: profile.address.region,
      addressCountry: profile.address.country,
    },
    ...(current && { worksFor: { '@type': 'Organization', name: current.company } }),
    knowsAbout: skills,
    knowsLanguage: 'es',
    sameAs: profile.social.map((link) => link.href).filter((href) => href.startsWith('http')),
  }
}

export function websiteNode({ siteUrl, profile }: SchemaContext): Node {
  return {
    '@type': 'WebSite',
    '@id': websiteId(siteUrl),
    url: `${siteUrl}/`,
    name: profile.name,
    alternateName: profile.alternateNames,
    inLanguage: 'es',
    publisher: { '@id': personId(siteUrl) },
  }
}

function breadcrumbNode(siteUrl: string, pageUrl: string, items: Array<[string, string]>): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absolute(siteUrl, path),
    })),
  }
}

function graph(ctx: SchemaContext, nodes: Node[]): Node {
  return {
    '@context': 'https://schema.org',
    '@graph': [personNode(ctx), websiteNode(ctx), ...nodes],
  }
}

/** Pages without their own graph (the 404 page): only the owner and the site. */
export function siteSchema(ctx: SchemaContext): Node {
  return graph(ctx, [])
}

/** Home page: a profile page about the owner. */
export function homeSchema(ctx: SchemaContext, title: string): Node {
  const url = `${ctx.siteUrl}/`
  return graph(ctx, [
    {
      '@type': 'ProfilePage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description: ctx.profile.seo.description,
      inLanguage: 'es',
      isPartOf: { '@id': websiteId(ctx.siteUrl) },
      mainEntity: { '@id': personId(ctx.siteUrl) },
      about: { '@id': personId(ctx.siteUrl) },
    },
  ])
}

/** Archive page: the list of every project. */
export function archiveSchema(
  ctx: SchemaContext,
  page: { path: string; title: string; description: string },
  projects: Project[],
): Node {
  const url = ctx.siteUrl + page.path
  return graph(ctx, [
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'es',
      isPartOf: { '@id': websiteId(ctx.siteUrl) },
      author: { '@id': personId(ctx.siteUrl) },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${ctx.siteUrl}/proyectos/${project.slug}`,
          name: project.title,
        })),
      },
    },
    breadcrumbNode(ctx.siteUrl, url, [
      ['Inicio', '/'],
      [page.title, page.path],
    ]),
  ])
}

/** Case study page: the project as a creative work (source code when it has a repository). */
export function projectSchema(
  ctx: SchemaContext,
  project: Project,
  page: { title: string; archivePath: string; archiveTitle: string },
): Node {
  const url = `${ctx.siteUrl}/proyectos/${project.slug}`
  const author = { '@id': personId(ctx.siteUrl) }
  const images = project.images
    ? [project.images.cover, ...project.images.gallery].map((image) => ({
        '@type': 'ImageObject',
        url: absolute(ctx.siteUrl, image.src),
        width: image.width,
        height: image.height,
        caption: image.caption,
      }))
    : undefined

  const work: Node = {
    '@type': project.links.repo ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${url}#project`,
    name: project.title,
    headline: `${project.title}: ${project.headline}`,
    description: project.summary,
    url,
    inLanguage: 'es',
    dateCreated: String(project.year),
    author,
    creator: author,
    keywords: project.stack.join(', '),
    ...(images && { image: images }),
    ...(project.links.repo && { codeRepository: project.links.repo }),
    ...(project.links.live && { sameAs: project.links.live }),
  }

  return graph(ctx, [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: project.summary,
      inLanguage: 'es',
      isPartOf: { '@id': websiteId(ctx.siteUrl) },
      author,
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${url}#project` },
      ...(project.images && {
        primaryImageOfPage: absolute(ctx.siteUrl, project.images.cover.src),
      }),
    },
    work,
    breadcrumbNode(ctx.siteUrl, url, [
      ['Inicio', '/'],
      [page.archiveTitle, page.archivePath],
      [project.title, `/proyectos/${project.slug}`],
    ]),
  ])
}

/** Serializes a graph for a `<script type="application/ld+json">`, safe to inline in HTML. */
export function serializeSchema(node: Node): string {
  return JSON.stringify(node).replace(/</g, '\\u003c')
}
