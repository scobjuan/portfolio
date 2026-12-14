<script setup lang="ts">
/** `as="h2"` turns the label into the section heading when the section has no other one. */
withDefaults(defineProps<{ index: string; label: string; as?: 'span' | 'h2' }>(), { as: 'span' })
</script>

<template>
  <component :is="as" class="section-label">
    <span aria-hidden="true">({{ index }})</span> {{ label }}
  </component>
</template>

<style scoped>
.section-label {
  display: inline;
  font-weight: inherit;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.7;
}
</style>
