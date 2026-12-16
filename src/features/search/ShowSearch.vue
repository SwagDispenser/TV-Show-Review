<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import InputText from 'primevue/inputtext'
import { Search, X } from '@lucide/vue'
const router = useRouter(),
  route = useRoute()
const term = ref('')
const error = computed(() =>
  term.value.trim().length > 80
    ? 'Введіть до 80 символів.'
    : term.value && !term.value.trim()
      ? 'Введіть назву серіалу.'
      : '',
)
let timer: number
watch(
  () => route.fullPath,
  () => {
    clearTimeout(timer)
    term.value = typeof route.query.q === 'string' ? route.query.q : ''
  },
  { immediate: true },
)
function clearSearch() {
  term.value = ''
  search()
}
function search() {
  clearTimeout(timer)
  if (error.value) return
  const q = term.value.trim()
  const query = route.path === '/' ? { genre: route.query.genre, sort: route.query.sort } : {}
  router.push({ path: '/', query: { ...query, q: q || undefined } })
}
watch(term, () => {
  clearTimeout(timer)
  if (!error.value && term.value.trim() !== (route.query.q || ''))
    timer = window.setTimeout(search, 400)
})
</script>
<template>
  <form role="search" class="search" @submit.prevent="search">
    <button type="submit" :disabled="!!error" aria-label="Знайти"><Search :size="19" /></button>
    <InputText
      v-model="term"
      placeholder="Знайти серіал…"
      aria-label="Пошук серіалів"
      :aria-invalid="!!error"
      aria-describedby="search-error"
    />
    <button v-if="term" type="button" aria-label="Очистити пошук" @click="clearSearch">
      <X :size="17" />
    </button>
    <small v-if="error" id="search-error" role="alert" class="search__error">{{ error }}</small>
  </form>
</template>
<style scoped lang="scss">
.search {
  display: flex;
  align-items: center;
  background: var(--soft);
  color: var(--muted);
  border-radius: 12px;
  padding: 0 12px;
  height: 42px;
  position: relative;
  width: clamp(210px, 24vw, 340px);
  gap: 9px;
  &:focus-within {
    box-shadow: 0 0 0 2px var(--accent);
  }
  input {
    background: none;
    border: 0;
    min-width: 0;
    width: 100%;
    font-size: 14px;
    color: var(--text);
    outline: none;
  }
  button {
    display: flex;
  }
  &__error {
    position: absolute;
    z-index: 4;
    top: 100%;
    background: var(--surface);
    padding: 8px;
    border-radius: 8px;
    color: var(--danger);
  }
}
</style>
