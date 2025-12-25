<template>
  <v-card v-if="results.length > 0" class="mt-4">
    <v-card-title>Resultados</v-card-title>
    <v-list>
      <v-list-item v-for="result in results" :key="result.id">
        <v-list-item-content>
          <v-list-item-title>{{ result.title }}</v-list-item-title>
          <v-list-item-subtitle>{{ result.date }} - {{ result.source }}</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </v-card>
  <v-alert v-else-if="searched" type="info" class="mt-4">Nenhum resultado encontrado.</v-alert>
</template>

<script setup>
import { computed } from 'vue'
import { useSearchStore } from '@/stores/search'

const searchStore = useSearchStore()

const props = defineProps({
  searched: Boolean
})

const results = computed(() => searchStore.results)
</script>
