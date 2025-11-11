<script setup>
const userName = 'Emanuel'
import { defineEmits } from 'vue'
const emit = defineEmits(['close'])
</script>

<template>
  <header class="bg-white shadow px-6 py-4 flex justify-between items-center">
    <h1 class="text-lg font-semibold text-gray-800 text-left">Bienvenido, {{ userName }}</h1>
    <button
      @click="emit('close')"
      class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
    >Cerrar
    </button>
  </header>
</template>

<style scoped>

</style>