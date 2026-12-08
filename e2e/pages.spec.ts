import { test, expect } from '@playwright/test'
import { projects } from '../src/content/projects'

const [first, second] = projects as [(typeof projects)[0], (typeof projects)[0]]
const withResults = projects.find((project) => project.results.length > 0)!
const withoutResults = projects.find((project) => project.results.length === 0)

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('portfolio:loader-seen', '1'))
})

const curtainVisibility = (page: import('@playwright/test').Page) =>
  page.evaluate(() => getComputedStyle(document.querySelector('.curtain')!).visibility)

test('the archive lists every project and filters by category', async ({ page }) => {
  await page.goto('/archivo')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Archivo')
  await expect(page.locator('.row')).toHaveCount(projects.length)
  await expect(page.locator('body')).toHaveAttribute('data-theme', 'graphite')

  await page.getByRole('button', { name: /^Laboratorio/ }).click()
  await expect(page.locator('.row')).toHaveCount(
    projects.filter((project) => project.category === 'lab').length,
  )
})

test('the home projects link opens the archive through the transition', async ({ page }) => {
  await page.goto('/proyectos')
  const link = page.getByRole('link', { name: /Ver archivo completo/ })
  await link.scrollIntoViewIfNeeded()
  await link.click()

  // The curtain shows while the view is swapped...
  await expect.poll(() => curtainVisibility(page), { timeout: 3_000 }).toBe('visible')
  await expect(page).toHaveURL(/\/archivo$/)
  // ...and is gone, with the new page in place, once it finishes.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Archivo', { timeout: 5_000 })
  await expect.poll(() => curtainVisibility(page), { timeout: 5_000 }).toBe('hidden')
})

test('a project page shows its case study', async ({ page }) => {
  await page.goto(`/proyectos/${withResults.slug}`)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(withResults.title)
  await expect(page.locator('h2', { hasText: 'El reto' })).toBeAttached()
  await expect(page.locator('h2', { hasText: 'Resultados' })).toBeAttached()
  await expect(page.locator('body')).toHaveAttribute('data-theme', 'bone')
})

test('a project without results has no results section', async ({ page }) => {
  test.skip(!withoutResults, 'every project has results')
  await page.goto(`/proyectos/${withoutResults!.slug}`)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(withoutResults!.title)
  await expect(page.locator('h2', { hasText: 'El reto' })).toBeAttached()
  await expect(page.locator('h2', { hasText: 'Resultados' })).toHaveCount(0)
})

test('the next project link moves to the following project', async ({ page }) => {
  await page.goto(`/proyectos/${first.slug}`)
  const next = page.locator('.project__next')
  await next.scrollIntoViewIfNeeded()
  await next.click()
  await expect(page).toHaveURL(new RegExp(`/proyectos/${second.slug}$`))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(second.title, {
    timeout: 5_000,
  })
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 3_000 }).toBeLessThan(50)
})

test('with reduced motion pages swap quickly without the curtain', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/archivo')
  const started = Date.now()
  await page.getByRole('link', { name: second.title }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(second.title)
  expect(Date.now() - started).toBeLessThan(1_500)
  expect(await curtainVisibility(page)).toBe('hidden')
})

test('the browser back button returns to the previous page', async ({ page }) => {
  await page.goto('/archivo')
  await page.getByRole('link', { name: second.title }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(second.title, {
    timeout: 5_000,
  })
  await page.goBack()
  await expect(page).toHaveURL(/\/archivo$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Archivo', { timeout: 5_000 })
})
