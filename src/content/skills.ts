import type { Skill, SkillCategory } from './types'

export const skillCategories: SkillCategory[] = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'devops', label: 'DevOps' },
  { id: 'animation', label: 'Animación' },
  { id: 'tooling', label: 'Herramientas' },
  { id: 'practices', label: 'Prácticas' },
]

export const skills: Skill[] = [
  { name: 'Vue 3', category: 'frontend', primary: true },
  { name: 'Laravel', category: 'backend', primary: false },
  { name: 'PHP', category: 'backend', primary: false },
  { name: 'JavaScript', category: 'frontend', primary: true },
  { name: 'TypeScript', category: 'frontend', primary: true },
  { name: 'Pinia', category: 'frontend' },
  { name: 'GSAP', category: 'animation', primary: true },
  { name: 'Docker', category: 'devops', primary: true },
  { name: 'GitHub Actions', category: 'devops', primary: true },
  { name: 'Linux', category: 'devops', primary: true },
  { name: 'Microfrontends', category: 'practices', primary: true },
  { name: 'Quasar', category: 'frontend', primary: true },
  { name: 'Three.js', category: 'animation' },
  { name: 'Lottie', category: 'animation' },
  { name: 'Vite', category: 'tooling', primary: true },
  { name: 'Git', category: 'tooling' },
  { name: 'Figma', category: 'tooling' },
  { name: 'Accesibilidad', category: 'practices', primary: true },
  { name: 'Rendimiento', category: 'practices' },
  { name: 'Pruebas E2E', category: 'practices' },
]
