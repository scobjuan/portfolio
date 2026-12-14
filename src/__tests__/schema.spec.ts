import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'
import { experience } from '../content/experience'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import { skills } from '../content/skills'
import { projectOgPath } from '../seo/images'
import {
  archiveSchema,
  homeSchema,
  personId,
  projectSchema,
  serializeSchema,
  siteSchema,
  type SchemaContext,
} from '../seo/schema'

const ctx: SchemaContext = {
  siteUrl: 'https://example.com',
  profile,
  experience,
  skills: skills.map((skill) => skill.name),
}

type Node = Record<string, unknown>
const nodes = (graph: Node) => graph['@graph'] as Node[]
const ofType = (graph: Node, type: string) => nodes(graph).find((node) => node['@type'] === type)

describe('schema', () => {
  it('describes the owner on every page, linked to the social profiles', () => {
    const person = ofType(homeSchema(ctx, 'Inicio'), 'Person')!
    expect(person.name).toBe(profile.name)
    expect(person['@id']).toBe(personId(ctx.siteUrl))
    const external = profile.social.filter((link) => link.href.startsWith('http'))
    expect(person.sameAs).toEqual(external.map((link) => link.href))
    expect(person.knowsAbout).toHaveLength(skills.length)
  })

  it('keeps only the owner and the site on pages without their own graph', () => {
    expect(nodes(siteSchema(ctx)).map((node) => node['@type'])).toEqual(['Person', 'WebSite'])
  })

  it('marks the home page as the profile of the owner', () => {
    const page = ofType(homeSchema(ctx, 'Inicio'), 'ProfilePage')!
    expect(page.mainEntity).toEqual({ '@id': personId(ctx.siteUrl) })
    expect(page.url).toBe('https://example.com/')
  })

  it('lists every project in the archive', () => {
    const graph = archiveSchema(
      ctx,
      { path: '/archivo', title: 'Archivo', description: '' },
      projects,
    )
    const list = ofType(graph, 'CollectionPage')!.mainEntity as Node
    expect(list.numberOfItems).toBe(projects.length)
    expect(ofType(graph, 'BreadcrumbList')).toBeDefined()
  })

  it('describes each project with its author and breadcrumb', () => {
    for (const project of projects) {
      const graph = projectSchema(ctx, project, {
        title: project.title,
        archivePath: '/archivo',
        archiveTitle: 'Proyectos',
      })
      const work = nodes(graph).find(
        (node) => node['@id'] === `https://example.com/proyectos/${project.slug}#project`,
      )!
      expect(work['@type']).toBe(project.links.repo ? 'SoftwareSourceCode' : 'CreativeWork')
      expect(work.author).toEqual({ '@id': personId(ctx.siteUrl) })
      const crumbs = ofType(graph, 'BreadcrumbList')!.itemListElement as Node[]
      expect(crumbs[crumbs.length - 1]!.item).toBe(`https://example.com/proyectos/${project.slug}`)
    }
  })

  it('escapes markup so the JSON cannot close its script tag', () => {
    expect(serializeSchema({ text: '</script>' })).not.toContain('</script>')
  })

  it('has a social preview image for every project', () => {
    const missing = projects.filter(
      (project) => !existsSync(join('public', projectOgPath(project.slug))),
    )
    expect(missing.map((project) => project.slug)).toEqual([])
  })
})
