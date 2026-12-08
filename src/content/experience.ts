import type { ExperienceItem } from './types'

export const experience: ExperienceItem[] = [
  {
    id: 'web-developer-comodisimos',
    role: 'Desarrollador web',
    company: 'Comodisimos',
    location: 'Itagüí',
    startYear: 2022,
    endYear: null,
    summary:
      'Desarrollo el frontend de los sistemas de ventas y logística: la migración del sistema de ventas de Java de escritorio a web, notificaciones en tiempo real entre logística y vendedores, confirmación de envíos por WhatsApp y un microfrontend PWA para conductores.',
    stack: ['Vue.js', 'JavaScript', 'WebSockets', 'PWA', 'Microfrontends', 'Docker', 'SonarQube'],
  },
  {
    id: 'trainer-comodisimos',
    role: 'Capacitador en herramientas tecnológicas',
    company: 'Comodisimos',
    location: 'Itagüí',
    startYear: 2022,
    endYear: 2022,
    summary:
      'Capacité a la fuerza de ventas en la aplicación comercial con videotutoriales, píldoras informativas y una base de preguntas frecuentes en SharePoint para que resolvieran problemas por su cuenta.',
    stack: ['Formación de usuarios', 'Documentación técnica', 'Edición de vídeo'],
  },
  {
    id: 'software-developer-intern-comodisimos',
    role: 'Desarrollador de software (prácticas)',
    company: 'Comodisimos',
    location: 'Antioquia',
    startYear: 2021,
    endYear: 2022,
    summary:
      'Diseñé y desarrollé de principio a fin, como full-stack, un sistema web de inventario tecnológico para controlar los equipos de la empresa, sus especificaciones, la persona asignada y el historial de movimientos: desde el levantamiento de requerimientos y el modelado de datos hasta la puesta en marcha.',
    stack: ['Vue.js', 'Quasar', 'PHP', 'Laravel', 'SQL Server'],
  },
]
