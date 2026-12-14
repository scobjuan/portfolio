import type { Project, ProjectCategory } from './types'

export const projectCategories: Array<{ id: ProjectCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'vue', label: 'Vue' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'lab', label: 'Laboratorio' },
]

export const projects: Project[] = [
  {
    slug: 'vue-warden',
    title: 'Vue Warden',
    category: 'vue',
    year: 2026,
    featured: true,
    stack: ['Vue 3', 'TypeScript', 'Vue Router', 'Vite', 'Vitest', 'Playwright', 'pnpm'],
    hue: 72,
    headline: 'control de acceso para Vue 3',
    summary:
      'Librería de control de acceso declarativo para Vue 3: oculta, deshabilita o bloquea páginas, secciones e inputs según la respuesta del backend.',
    role: 'Autoría y mantenimiento',
    challenge:
      'Aplicar permisos en la interfaz suele llenar el código de v-if repetidos; aquí el backend decide y la interfaz solo aplica su respuesta.',
    solution:
      'Plugin con guard de vue-router, componentes Warden y WardenField, directiva v-warden y composable useWarden. Caché por ruta con stale-while-revalidate, deduplicación de peticiones y denegación por defecto si el backend falla. Funciona con cualquier librería de UI y cliente HTTP.',
    results: [
      'Publicada en npm como vue-warden (v0.1.1) con trusted publishing',
      'Sin dependencias en runtime y menos de 4 KB gzip (límite verificado con size-limit)',
      'Pruebas unitarias con umbral de cobertura del 90 % y E2E con Playwright',
      'Ejemplos con Vite, Quasar, Vuetify y Nuxt 4 con SSR',
    ],
    links: {
      live: 'https://www.npmjs.com/package/vue-warden',
      repo: 'https://github.com/scobjuan/vue-warden',
    },
    images: {
      cover: {
        src: '/projects/vue-warden/cover.webp',
        alt: 'Página de equipo de una app de ejemplo vista como administrador: todos los miembros, botones para quitar y el formulario completo de nuevo usuario',
        caption: 'Vista del administrador: acceso completo',
        width: 1280,
        height: 680,
      },
      preview: '/projects/vue-warden/preview.webp',
      gallery: [
        {
          src: '/projects/vue-warden/editor.webp',
          alt: 'La misma página vista como editor: correo y rol de solo lectura, sin campo de contraseña ni botones para quitar miembros',
          caption: 'Editor: campos de solo lectura y ocultos',
          width: 1280,
          height: 680,
        },
        {
          src: '/projects/vue-warden/viewer.webp',
          alt: 'La misma página vista como lector: botón Invitar deshabilitado y la sección Nuevo usuario reemplazada por un aviso de acceso denegado',
          caption: 'Lector: sección bloqueada por el backend',
          width: 1280,
          height: 680,
        },
      ],
    },
  },
  {
    slug: 'ticketboost',
    title: 'TicketBoost',
    category: 'lab',
    year: 2026,
    featured: true,
    stack: ['GLPI', 'PHP', 'TypeScript', 'Vite', 'PHPUnit', 'Vitest', 'Playwright'],
    headline: 'atajos de teclado para GLPI',
    summary:
      'Plugin de código abierto para GLPI 11 y 12 que lleva la gestión de tickets al teclado: un toque en Ctrl abre un panel y una sola tecla ejecuta la acción.',
    hue: 232,
    role: 'Autoría y mantenimiento',
    challenge:
      'Gestionar un ticket en GLPI exige muchos clics: salir del ticket, asignar a alguien, cambiar el estado, cerrarlo y abrir el siguiente.',
    solution:
      'Un panel de atajos para navegar entre tickets, asignar, cambiar estado y prioridad, cerrar y responder, configurable por el administrador y por cada usuario, en español e inglés. El frontend en TypeScript, sin dependencias en runtime, llama a endpoints PHP que actúan con las clases nativas de GLPI y validan en el servidor sesión, CSRF y permisos, así que se respetan las reglas de negocio y las notificaciones.',
    results: [
      'Versión 0.1.0 publicada en GitHub con documentación en línea',
      'Probado en integración continua con GLPI 11 y 12, PHP 8.2 a 8.5, MySQL y MariaDB',
      'Pruebas E2E en Chromium, Firefox y WebKit, con auditoría de accesibilidad con axe',
      'Menos de 15 KB gzip en el paquete principal (límite verificado en CI)',
    ],
    links: {
      live: 'https://scobjuan.github.io/ticketboost/',
      repo: 'https://github.com/scobjuan/ticketboost',
    },
    images: {
      cover: {
        src: '/projects/ticketboost/cover.webp',
        alt: 'Un ticket de GLPI con el panel de atajos de TicketBoost abierto',
        caption: 'Panel de atajos sobre un ticket',
        width: 1280,
        height: 760,
      },
      preview: '/projects/ticketboost/preview.webp',
      gallery: [
        {
          src: '/projects/ticketboost/assign.webp',
          alt: 'Buscador de TicketBoost con la lista de usuarios a los que asignar el ticket',
          caption: 'Asignar a otra persona o grupo',
          width: 560,
          height: 420,
        },
        {
          src: '/projects/ticketboost/status.webp',
          alt: 'Panel de TicketBoost con los estados del ticket numerados del 1 al 4',
          caption: 'Cambiar el estado con una tecla',
          width: 560,
          height: 420,
        },
        {
          src: '/projects/ticketboost/solution.webp',
          alt: 'Panel de TicketBoost con el texto de la solución para cerrar el ticket',
          caption: 'Cerrar con una solución rápida',
          width: 560,
          height: 420,
        },
        {
          src: '/projects/ticketboost/configuration.webp',
          alt: 'Página de administración con la tecla líder, la acción de cierre y los atajos',
          caption: 'Configuración del administrador',
          width: 1014,
          height: 760,
        },
        {
          src: '/projects/ticketboost/personal-settings.webp',
          alt: 'Pestaña TicketBoost en las preferencias del usuario de GLPI',
          caption: 'Preferencias de cada usuario',
          width: 1280,
          height: 760,
        },
      ],
    },
  },
  {
    slug: 'polla-mundialista',
    title: 'Polla mundialista',
    category: 'vue',
    year: 2026,
    featured: true,
    stack: ['Laravel', 'Vue 3', 'Inertia.js', 'MySQL', 'Docker'],
    headline: 'app para el Mundial 2026',
    summary:
      'Aplicación web para organizar pollas del Mundial 2026: pronósticos por partido, posiciones y puntajes.',
    hue: 160,
    role: 'Desarrollo fullstack',
    challenge:
      'Las pollas entre amigos, familia o compañeros se llevaban en archivos de Excel que el organizador tenía que actualizar a mano en cada formato, y nadie podía asegurar que los pronósticos no se cambiaran después. Había que darle una forma fácil y rápida de administrar los datos de cada participante, que fueran confiables y que sumarse a la polla costara solo abrir un enlace e iniciar sesión.',
    solution:
      'Cada polla tiene un enlace de invitación: el participante entra con Google y queda inscrito. Un pronosticador por fases guarda cada marcador al instante, calcula las posiciones de los grupos y arma los cruces según el reglamento FIFA, así nadie tiene que calcular las llaves a mano. Una fecha límite y el envío definitivo bloquean los cambios, y cada pronóstico enviado llega en PDF al correo del participante y del organizador como constancia. El organizador ve el avance de cada participante en un panel y descarga todas las respuestas en Excel. Hecho con Laravel 11, Vue 3 e Inertia.js.',
    results: [
      'Usada por dos clientes para organizar su polla del Mundial 2026',
      'Ambos eventos se completaron de principio a fin sin contratiempos',
      'Reemplazó los archivos de Excel que se actualizaban a mano en cada formato',
    ],
    links: { live: 'https://zeapps.dev' },
    images: {
      cover: {
        src: '/projects/polla-mundialista/cover.webp',
        alt: 'Pronosticador en la fase de grupos: marcadores del grupo A y la tabla de posiciones calculada',
        caption: 'Fase de grupos con posiciones calculadas',
        width: 1324,
        height: 623,
      },
      preview: '/projects/polla-mundialista/preview.webp',
      gallery: [
        {
          src: '/projects/polla-mundialista/invite.webp',
          alt: 'Página de la polla con el enlace de invitación para copiar y la lista de participantes',
          caption: 'Enlace de invitación para sumarse',
          width: 764,
          height: 465,
        },
        {
          src: '/projects/polla-mundialista/admin.webp',
          alt: 'Panel de administración con el avance de cada participante por fase y el botón para descargar las respuestas',
          caption: 'Avance de cada participante',
          width: 1144,
          height: 450,
        },
        {
          src: '/projects/polla-mundialista/bracket.webp',
          alt: 'Llave eliminatoria completa, de dieciseisavos a la final, con el ganador elegido en cada cruce',
          caption: 'Llaves armadas según el reglamento FIFA',
          width: 1322,
          height: 950,
        },
      ],
    },
  },
  {
    slug: 'lithium-nvim',
    title: 'LithiumNvim',
    category: 'lab',
    year: 2024,
    featured: true,
    stack: ['Lua', 'Neovim'],
    headline: 'configuración de Neovim en Lua',
    summary:
      'Configuración personalizada de Neovim para optimizar el flujo de desarrollo con una experiencia eficiente y agradable a la vista.',
    hue: 18,
    role: 'Diseño y configuración del entorno de desarrollo',
    challenge:
      'Quería una configuración de Neovim minimalista con la que trabajar fuera cómodo, ágil y agradable a la vista. Además debía ser pública por dos motivos: poder instalarla fácilmente en cualquier equipo y tener siempre exactamente el entorno al que estoy acostumbrado, y que otras personas que se interesen por mi forma de trabajar puedan usarla, proponer mejoras o adaptarla a su gusto.',
    solution:
      'Configuración modular en Lua con gestor de plugins Packer, LSP con autocompletado, Treesitter, Telescope, explorador de archivos, integración con Git y temas de color.',
    results: [], // el repo no tiene métricas ni resultados
    links: { repo: 'https://github.com/scobjuan/lithium-nvim' },
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

/** The project after `slug` in the archive, wrapping around to the first. */
export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug)
  return index === -1 ? undefined : projects[(index + 1) % projects.length]
}
