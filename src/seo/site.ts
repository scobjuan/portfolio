/** Production origin; the `VITE_SITE_URL` environment variable overrides it. */
export const DEFAULT_SITE_URL = 'https://juescobare.com'

export function normalizeSiteUrl(url: string | undefined): string {
  return (url?.trim() || DEFAULT_SITE_URL).replace(/\/+$/, '')
}
