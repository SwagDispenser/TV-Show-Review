<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<template>
  <main class="container content">
    <section v-if="route.path === '/' && !route.matched.some(record => record.path === '/')" class="state">
      <h1>Showly</h1>
      <p>Каталог серіалів TV Show Explorer</p>
    </section>
    <RouterView v-else />
  </main>
</template>
