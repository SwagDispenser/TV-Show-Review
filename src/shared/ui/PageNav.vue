<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
defineProps<{ label: string; page: number; total: number }>()
defineEmits<{ change: [page: number] }>()
</script>
<template>
  <nav v-if="total > 1" class="pager" :aria-label="label">
    <button
      aria-label="Попередня сторінка"
      :disabled="page <= 1"
      @click="$emit('change', page - 1)"
    >
      <ChevronLeft />
    </button>
    <span>{{ page }} з {{ total }}</span>
    <button
      aria-label="Наступна сторінка"
      :disabled="page >= total"
      @click="$emit('change', page + 1)"
    >
      <ChevronRight />
    </button>
  </nav>
</template>
<style scoped lang="scss">
.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin: 28px 0;
  font-weight: 700;
  button {
    display: grid;
    place-items: center;
    border: 1px solid var(--line);
    border-radius: 10px;
    width: 42px;
    height: 42px;
    background: var(--surface);
    &:hover {
      color: var(--accent);
    }
  }
}
</style>
