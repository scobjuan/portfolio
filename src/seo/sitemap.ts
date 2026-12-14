function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export interface SitemapEntry {
  /** Path such as `/archivo`. */
  path: string
  /** `YYYY-MM-DD` of the last real change; left out when unknown. */
  lastmod?: string
  /** Paths or absolute URLs of the images shown on the page. */
  images?: string[]
}

const absolute = (siteUrl: string, path: string) =>
  path.startsWith('http') ? path : siteUrl + (path === '/' ? '/' : path)

/** `sitemap.xml`, with the image extension, for the given absolute site URL. */
export function buildSitemap(siteUrl: string, entries: SitemapEntry[]): string {
  const urls = entries
    .map(({ path, lastmod, images = [] }) =>
      [
        '  <url>',
        `    <loc>${escapeXml(absolute(siteUrl, path))}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        ...images.map(
          (image) =>
            `    <image:image>\n      <image:loc>${escapeXml(absolute(siteUrl, image))}</image:loc>\n    </image:image>`,
        ),
        '  </url>',
      ].join('\n'),
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`
}

export function buildRobots(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
}
