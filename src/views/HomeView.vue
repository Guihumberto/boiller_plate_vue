<template>
  <v-app>
      <v-container>
        <v-row justify="center">
          <v-col cols="12">
            <SearchForm @search="performSearch" />
            <ResultsList :searched="searched" />
          </v-col>
        </v-row>
      </v-container>
  </v-app>
</template>

<script setup>
  import { ref } from 'vue'
  import { useSearchStore } from '@/stores/search'
  import SearchForm from '@/components/search/SearchForm.vue'
  import ResultsList from '@/components/results/ResultsList.vue'

  const searchStore = useSearchStore()
  const searched = ref(false)

  const performSearch = () => {
    searchStore.searchNorms()
    searched.value = true
  }
</script>
