<script setup lang="ts">
import { showRepository, ShowCard, type Show } from '@/entities/show'
import { SaveShow } from '@/features/watchlist'
import { onUnmounted } from 'vue'
let timer: number
function cancel() {
  clearTimeout(timer)
}
function prepare(id: number) {
  cancel()
  timer = window.setTimeout(() => {
    void showRepository.cast(id).catch(() => undefined)
  }, 400)
}
onUnmounted(cancel)
defineProps<{ shows: Show[] }>()
</script>
<template>
  <div class="grid">
    <ShowCard
      v-for="show in shows"
      :key="show.id"
      :show="show"
      @prefetch="prepare"
      @mouseleave="cancel"
      @focusout="cancel"
    >
      <template #button><SaveShow compact :id="show.id" :name="show.name" /></template>
      <slot :show="show" />
    </ShowCard>
  </div>
</template>
<style scoped lang="scss">
.grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 30px 20px;
  @media (max-width: 1160px) {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  @media (max-width: 940px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px 16px;
  }
  @media (max-width: 730px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (max-width: 540px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 14px;
  }
}
</style>
