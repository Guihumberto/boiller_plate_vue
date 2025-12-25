<template>
  <v-card class="pa-4">
    <v-text-field
      v-model="searchStore.searchTerm"
      label="Buscar termos"
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
    />
    <v-btn
      @click="showFilters = !showFilters"
      variant="outlined"
      class="mt-2"
    >
      <v-icon>mdi-filter</v-icon>
      Filtros Avançados
    </v-btn>
    <v-expand-transition>
      <v-card v-if="showFilters" class="mt-2 pa-4" variant="outlined">
        <v-row>
          <v-col cols="12" md="6">
            <v-select
              v-model="searchStore.filters.period"
              :items="years"
              label="Período (Ano)"
              variant="outlined"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-select
              v-model="searchStore.filters.source"
              :items="sources"
              label="Fonte"
              variant="outlined"
            />
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" md="6">
            <v-checkbox
              v-model="searchStore.filters.includeRevoked"
              label="Incluir normas revogadas"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-checkbox
              v-model="searchStore.filters.includeIneffective"
              label="Incluir normas não eficazes"
            />
          </v-col>
        </v-row>
      </v-card>
    </v-expand-transition>
    <v-btn
      @click="$emit('search')"
      color="primary"
      class="mt-2"
      block
    >
      <v-icon>mdi-search</v-icon>
      Pesquisar
    </v-btn>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'
import { useSearchStore } from '@/stores/search'

const searchStore = useSearchStore()
const showFilters = ref(false)

const years = ref(['2020', '2021', '2022', '2023', '2024', '2025'])
const sources = ref(['Portaria', 'Lei Federal', 'Lei Estadual', 'Decreto', 'Resolução'])

defineEmits(['search'])
</script>
