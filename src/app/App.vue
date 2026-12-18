<script setup lang="ts">
import { defineStore } from 'pinia'
import { ref, watchEffect } from 'vue'
import { Bookmark, Star, Moon, Sun, LayoutGrid } from '@lucide/vue'
import { ShowSearch } from '@/features/search'
import { useNotice } from '@/shared/lib'
import { BaseButton } from '@/shared/ui'
const notice = useNotice()
const theme = defineStore('theme', () => ({ dark: ref(false) }), { persistKey: 'dark' })()
const logo = import.meta.env.BASE_URL + 'mark.svg'
watchEffect(() => {
  document.documentElement.dataset.theme = theme.dark ? 'dark' : 'light'
})
async function toggle() {
  try {
    await theme.$save(!theme.dark)
  } catch {
    notice.show('Браузер не дозволяє зберегти тему')
  }
}
</script>
<template>
  <header class="header">
    <div class="container header__row">
      <RouterLink class="brand" to="/"><img :src="logo" width="34" alt="" />Showly</RouterLink>
      <nav class="menu" aria-label="Навігація">
        <RouterLink to="/"><LayoutGrid />Каталог</RouterLink>
        <RouterLink to="/watchlist"><Bookmark />Мій список</RouterLink>
        <RouterLink to="/ratings"><Star />Мої оцінки</RouterLink>
      </nav>
      <ShowSearch class="header__search" />
      <BaseButton variant="icon" :label="theme.dark ? 'Світла тема' : 'Темна тема'" @click="toggle"
        ><Sun v-if="theme.dark" /><Moon v-else
      /></BaseButton>
    </div>
  </header>
  <main class="container content">
    <RouterView v-slot="{ Component, route }"
      ><Transition name="fade" mode="out-in"
        ><component :is="Component" :key="route.path" /></Transition
    ></RouterView>
  </main>
  <footer class="container footer">
    Showly · Дані та зображення з
    <a href="https://www.tvmaze.com/" target="_blank" rel="noopener">TVmaze</a> ·
    <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA</a>
  </footer>
  <Transition name="fade"
    ><div v-if="notice.message" role="status" class="toast">{{ notice.message }}</div></Transition
  >
</template>
