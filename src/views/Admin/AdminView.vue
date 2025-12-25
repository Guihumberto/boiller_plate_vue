<script setup>
import { ref } from 'vue'

const cards = ref([
  { title: 'Vendas', value: 'R$ 12.000', color: 'blue', icon: 'mdi-currency-usd' },
  { title: 'Clientes', value: '340', color: 'green', icon: 'mdi-account-multiple' },
  { title: 'Alertas', value: '3', color: 'red', icon: 'mdi-alert-circle' },
])
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-6 text-gray-800">Dashboard Admin</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <v-card v-for="(card, i) in cards" :key="i" elevation="2" class="rounded-lg">
        <v-card-item>
          <div class="flex items-center justify-between">
            <div>
              <div class="text-overline mb-1">{{ card.title }}</div>
              <div class="text-h4 font-weight-bold">{{ card.value }}</div>
            </div>
            <v-avatar :color="card.color" variant="tonal" size="50">
              <v-icon :icon="card.icon" size="30"></v-icon>
            </v-avatar>
          </div>
        </v-card-item>
      </v-card>

    </div>

    <v-card class="mt-8 rounded-lg" elevation="1">
      <v-card-title>Últimas Atividades</v-card-title>
      <v-table>
        <thead>
          <tr>
            <th class="text-left">Usuário</th>
            <th class="text-left">Ação</th>
            <th class="text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="n in 5" :key="n">
            <td>Usuário {{ n }}</td>
            <td>Login no sistema</td>
            <td>
              <v-chip color="success" size="small" variant="flat">Sucesso</v-chip>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </div>
</template>