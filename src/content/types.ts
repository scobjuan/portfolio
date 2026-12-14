export type ProjectCategory = 'vue' | 'javascript' | 'lab'

export interface ProjectImage {
  /** Path under `public/`. */
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface ProjectImages {
  cover: ProjectImage
  /** 680x440 crop used by the hover preview and the mobile thumbnail. */
  preview: string
  gallery: ProjectImage[]
}

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  year: number
  /** Featured projects appear on the home page; all of them appear in the archive. */
  featured: boolean
  stack: string[]
  summary: string
  /** Short descriptive phrase appended to the title in search results, such as "atajos de teclado para GLPI". */
  headline: string
  /** Case study copy. */
  role: string
  challenge: string
  solution: string
  /** Leave empty to hide the "Resultados" section of the case study. */
  results: string[]
  links: { live?: string; repo?: string }
  /** Hue (0-360) used to tint the placeholder preview of projects without images. */
  hue: number
  images?: ProjectImages
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  startYear: number
  /** `null` means the position is current. */
  endYear: number | null
  summary: string
  stack: string[]
}

export type SkillCategoryId =
  'frontend' | 'backend' | 'devops' | 'animation' | 'tooling' | 'practices'

export interface Skill {
  name: string
  category: SkillCategoryId
  /** Primary skills are drawn larger and solid. */
  primary?: boolean
}

export interface SkillCategory {
  id: SkillCategoryId
  label: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface PostalAddress {
  locality: string
  region: string
  /** ISO 3166-1 alpha-2 code. */
  country: string
}

export interface Profile {
  name: string
  /** Other names the owner is known by online (handles, full name), for search engines. */
  alternateNames: string[]
  firstName: string
  lastName: string
  role: string
  tagline: string
  /** Terms inside `tagline` drawn in the accent color. */
  taglineHighlights: string[]
  location: string
  address: PostalAddress
  /** IANA time zone used for the live local-time label. */
  timeZone: string
  email: string
  availability: string
  about: string
  /** Search result title and description of the home page. */
  seo: { title: string; description: string }
  stats: Stat[]
  social: SocialLink[]
  marquee: string[]
}
