<script setup>
import { ref } from 'vue'

import HeaderBar from './components/HeaderLoader.vue'
import FooterLoader from './components/FooterLoader.vue'

const sidebarOpen = ref(true)

function handleClose() {
  console.log('Cerrar clickeado')
}
</script>
<template>
  <div id="app" class="flex h-screen bg-gray-100 font-sans">
    <SidebarLayout :class="{ 'translate-x-0': sidebarOpen, '-translate-x-full': !sidebarOpen }" />

    <div class="flex-1 flex flex-col overflow-hidden">

      <HeaderBar @close="handleClose" />

      <main class="flex-1 overflow-auto p-6">
        <router-view />
      </main>
      <br>
      <FooterLoader />
    </div>
  </div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>