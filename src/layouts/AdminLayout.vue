<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const drawer = ref(true) // Controla a sidebar
const router = useRouter()

// Itens do menu
const items = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/' },
  { title: 'Usuários', icon: 'mdi-account-group', to: '/users' },
  { title: 'Configurações', icon: 'mdi-cog', to: '/settings' },
]

function logout() {
  // Simulação de logout
  console.log('Logout efetuado')
  // router.push('/login') 
}
</script>

<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" color="grey-darken-4" theme="dark">
      <div class="flex flex-col h-full">
        <div class="p-4 flex items-center gap-3">
          <v-avatar color="primary" size="40">
            <span class="text-white font-bold">V3</span>
          </v-avatar>
          <div>
            <h3 class="text-sm font-bold text-white">Meu Projeto</h3>
            <p class="text-xs text-gray-400">Admin Panel</p>
          </div>
        </div>

        <v-divider></v-divider>

        <v-list nav>
          <v-list-item
            v-for="(item, i) in items"
            :key="i"
            :to="item.to"
            :prepend-icon="item.icon"
            :title="item.title"
            active-class="text-blue-400 bg-blue-500/10"
            rounded="lg"
          ></v-list-item>
        </v-list>

        <v-spacer></v-spacer>
        
        <div class="p-4">
          <v-btn block color="error" variant="tonal" prepend-icon="mdi-logout" @click="logout">
            Sair
          </v-btn>
        </div>
      </div>
    </v-navigation-drawer>

    <v-app-bar elevation="1" color="white">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-app-bar-title class="text-gray-700 font-bold text-h6">
        Painel Administrativo
      </v-app-bar-title>
      
      <v-spacer></v-spacer>

      <v-btn icon="mdi-bell-outline" color="grey-darken-1"></v-btn>
      <v-avatar class="mr-4 cursor-pointer" color="blue-lighten-4" size="36">
        <span class="text-blue-darken-2 font-bold">U</span>
      </v-avatar>
    </v-app-bar>

    <v-main class="bg-gray-50">
      <v-container fluid class="h-full">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>