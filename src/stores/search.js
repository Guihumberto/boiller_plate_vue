import { defineStore } from 'pinia'

export const useSearchStore = defineStore('search', {
  state: () => ({
    searchTerm: '',
    filters: {
      period: '',
      source: '',
      includeRevoked: false,
      includeIneffective: false,
    },
    results: [],
  }),
  actions: {
    async searchNorms() {
      // Mock data for demonstration
      const mockNorms = [
        { id: 1, title: 'Lei Federal nº 1234', date: '2023-05-15', source: 'Lei Federal', revoked: false, effective: true },
        { id: 2, title: 'Portaria nº 567', date: '2022-03-10', source: 'Portaria', revoked: true, effective: false },
        { id: 3, title: 'Lei Estadual nº 890', date: '2024-01-20', source: 'Lei Estadual', revoked: false, effective: true },
        { id: 4, title: 'Decreto nº 111', date: '2021-11-05', source: 'Decreto', revoked: false, effective: true },
        { id: 5, title: 'Resolução nº 222', date: '2023-07-30', source: 'Resolução', revoked: true, effective: true },
      ]

      // Filter based on search term and filters
      this.results = mockNorms.filter(norm => {
        const matchesTerm = this.searchTerm === '' || norm.title.toLowerCase().includes(this.searchTerm.toLowerCase())
        const matchesPeriod = this.filters.period === '' || norm.date.startsWith(this.filters.period)
        const matchesSource = this.filters.source === '' || norm.source === this.filters.source
        const matchesRevoked = !norm.revoked || this.filters.includeRevoked
        const matchesEffective = norm.effective || this.filters.includeIneffective

        return matchesTerm && matchesPeriod && matchesSource && matchesRevoked && matchesEffective
      })
    },
  },
})
