import { test, expect } from '@playwright/test'
import { profile } from '../src/content/profile'
import { projects } from '../src/content/projects'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('portfolio:loader-seen', '1'))
})

const schemaTypes = async (page: import('@playwright/test').Page) => {
  const json = await page.locator('script[type="application/ld+json"]').textContent()
  return (JSON.parse(json!)['@graph'] as Array<{ '@type': string }>).map((node) => node['@type'])
}

const meta = (page: import('@playwright/test').Page, selector: string) =>
  page.locator(`head ${selector}`).first().getAttribute('content')

test('the archive sets its own title, description and canonical URL', async ({ page }) => {
  await page.goto('/archivo')
  await expect(page).toHaveTitle(`Archivo de proyectos | ${profile.name}`)
  expect(await meta(page, 'meta[name="description"]')).toContain('Todos los proyectos')
  expect(await meta(page, 'meta[property="og:title"]')).toBe(
    `Archivo de proyectos | ${profile.name}`,
  )
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', /\/archivo$/)
  expect(await schemaTypes(page)).toEqual(
    expect.arrayContaining(['CollectionPage', 'BreadcrumbList']),
  )
})

test('a project page uses the project in its title and social preview', async ({ page }) => {
  const project = projects[0]!
  await page.goto(`/proyectos/${project.slug}`)
  await expect(page).toHaveTitle(`${project.title}: ${project.headline} | ${profile.name}`)
  expect(await meta(page, 'meta[property="og:description"]')).toBe(project.summary)
  expect(await meta(page, 'meta[property="og:type"]')).toBe('article')
  expect(await meta(page, 'meta[property="og:image"]')).toMatch(
    new RegExp(`/projects/${project.slug}/og\\.jpg$`),
  )
  expect(await schemaTypes(page)).toEqual(
    expect.arrayContaining(['Person', 'WebSite', 'WebPage', 'BreadcrumbList']),
  )
})

test('the home page describes its owner as a profile page', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(`${profile.name} | ${profile.seo.title}`)
  expect(await meta(page, 'meta[name="description"]')).toBe(profile.seo.description)
  expect(await meta(page, 'meta[property="og:type"]')).toBe('profile')
  expect(await meta(page, 'meta[name="robots"]')).toContain('max-image-preview:large')
  expect(await schemaTypes(page)).toEqual(['Person', 'WebSite', 'ProfilePage'])
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1)
})

test('home sections share the home canonical URL', async ({ page }) => {
  await page.goto('/sobre-mi')
  await expect(page).toHaveTitle(`${profile.name} | ${profile.seo.title}`)
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
    'href',
    /^https?:\/\/[^/]+\/$/,
  )
})

test('unknown pages are kept out of search results', async ({ page }) => {
  await page.goto('/no-existe')
  expect(await meta(page, 'meta[name="robots"]')).toBe('noindex')
  await expect(page).toHaveTitle(`Página no encontrada | ${profile.name}`)
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0)
})
