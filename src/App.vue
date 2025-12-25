<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Mapeamento dos layouts
const layouts = {
  AdminLayout: defineAsyncComponent(() => import('./layouts/AdminLayout.vue')),
  DefaultLayout: defineAsyncComponent(() => import('./layouts/DefaultLayout.vue')),
  BlankLayout: defineAsyncComponent(() => import('./layouts/BlankLayout.vue')),
}

// Computa qual layout usar baseando-se no meta da rota. 
// Se não tiver meta, usa DefaultLayout.
const currentLayout = computed(() => {
  const layoutName = route.meta.layout || 'DefaultLayout'
  return layouts[layoutName]
})
</script>

<template>
  <component :is="currentLayout">
    </component>
</template>