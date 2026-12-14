import type { Profile } from './types'

/**
 * PLACEHOLDER DATA: every value in `src/content/` is fictional test data
 * (example.com addresses, made-up companies) to be replaced with real content.
 * Keys are English; values are the Spanish copy the visitor reads.
 */
export const profile: Profile = {
  name: 'Juan Escobar',
  alternateNames: ['Juan A. Escobar', 'juescobare', 'scobjuan'],
  firstName: 'Juan',
  lastName: 'Escobar',
  role: 'Desarrollador web',
  tagline: 'Desarrollador web: Vue 3, JavaScript, Linux y mucha terminal.',
  taglineHighlights: ['Vue 3', 'JavaScript', 'Arch', 'Vim'],
  location: 'Medellín, Colombia',
  address: { locality: 'Medellín', region: 'Antioquia', country: 'CO' },
  timeZone: 'America/Bogota',
  email: 'scobjuan@gmail.com',
  availability: 'Disponible para proyectos',
  about:
    'Desarrollador web por oficio, curioso por cualquier otra forma de crear software. Aprendo lo que cada proyecto necesite, aunque eso signifique cambiar de stack o empezar desde cero. Fuera del trabajo vivo en la terminal, entre Arch y Neovim.',
  seo: {
    title: 'Desarrollador web Vue 3 en Medellín',
    description:
      'Juan Escobar, desarrollador web en Medellín, Colombia. Creo aplicaciones con Vue 3, JavaScript y TypeScript: proyectos, experiencia y contacto.',
  },
  stats: [
    { value: 4, suffix: '+', label: 'Años construyendo web' },
    { value: 12, suffix: '', label: 'Proyectos publicados' },
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com/scobjuan' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/juescobare/' },
    { label: 'Correo', href: 'mailto:scobjuan@gmail.com' },
  ],
  marquee: [
    'Vue 3',
    'Composition API',
    'JavaScript',
    'TypeScript',
    'Vite',
    'Pinia',
    'Quasar',
    'GSAP',
    'Interfaces que reaccionan',
  ],
}
