<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useHead } from '@unhead/vue'
import AppCursor from '@/components/layout/AppCursor.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppLoader from '@/components/layout/AppLoader.vue'
import GrainOverlay from '@/components/layout/GrainOverlay.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'
import PageTransition from '@/components/layout/PageTransition.vue'
import { useRoute } from 'vue-router'
import { profile } from '@/content/profile'
import { fullTitle, schemaContext, siteUrl, useSeo } from '@/composables/useSeo'
import { siteSchema } from '@/seo/schema'
import { destroyLenis, initLenis } from '@/composables/useLenis'
import { cancelPageTransition, enterPage, leavePage } from '@/composables/usePageTransition'
import { getRouteLabel, getRouteTheme, getViewKey } from '@/router/meta'

const route = useRoute()
// Home sections are anchors of one page, so they all point at the root.
const canonical = computed(() => siteUrl + (route.meta.section ? '/' : route.path))

useHead({
  htmlAttrs: { lang: 'es' },
  titleTemplate: (title) => fullTitle(title),
  link: [{ rel: 'canonical', href: () => canonical.value }],
  meta: [
    { property: 'og:site_name', content: profile.name },
    { property: 'og:locale', content: 'es_CO' },
    { property: 'og:url', content: () => canonical.value },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'author', content: profile.name },
  ],
})

// Defaults; each view sets its own title, description, image and structured data.
// The base graph keeps one keyed JSON-LD script on every page, so the client replaces the
// prerendered one even when a host serves another page's HTML (SPA fallback).
useSeo({ description: profile.seo.description, schema: siteSchema(schemaContext) })

// The route is already the destination when the old view starts leaving.
function onLeave(el: Element, done: () => void) {
  leavePage(el, done, {
    theme: getRouteTheme(route),
    label: getRouteLabel(route),
    path: route.path,
  })
}

onMounted(initLenis)
onBeforeUnmount(destroyLenis)
</script>

<template>
  <a class="skip-link" href="#main">Saltar al contenido</a>
  <AppLoader />
  <AppCursor />
  <GrainOverlay />
  <AppHeader />
  <MobileMenu />
  <PageTransition />
  <RouterView v-slot="{ Component, route: current }">
    <Transition
      :css="false"
      mode="out-in"
      @leave="onLeave"
      @enter="enterPage"
      @leave-cancelled="cancelPageTransition"
      @enter-cancelled="cancelPageTransition"
    >
      <component :is="Component" :key="getViewKey(current)" />
    </Transition>
  </RouterView>
</template>
