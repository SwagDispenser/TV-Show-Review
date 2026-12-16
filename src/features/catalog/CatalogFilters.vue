<script setup lang="ts">
import { ArrowDownWideNarrow, SlidersHorizontal } from '@lucide/vue'
import { genres } from '@/entities/show'
import { ChoiceField } from '@/shared/ui'
import { sorts } from './useCatalog'
defineProps<{ genre: string; sort: string }>()
defineEmits<{ genre: [value: string]; sort: [value: string] }>()
const popular = ['', 'Drama', 'Comedy', 'Action', 'Thriller', 'Fantasy', 'Crime']
</script>
<template>
  <div class="filters">
    <div class="filters__chips">
      <button
        v-for="key in popular"
        :key="key"
        :aria-pressed="genre === key"
        @click="$emit('genre', key)"
      >
        {{ genres[key] || 'Усі' }}
      </button>
    </div>
    <ChoiceField
      :model-value="genre"
      label="Жанр"
      :options="{ '': 'Усі жанри', ...genres }"
      @update:model-value="$emit('genre', $event)"
      ><SlidersHorizontal
    /></ChoiceField>
    <ChoiceField
      class="filters__sort"
      :model-value="sort"
      label="Сортування"
      :options="sorts"
      @update:model-value="$emit('sort', $event)"
      ><ArrowDownWideNarrow
    /></ChoiceField>
  </div>
</template>
<style scoped lang="scss">
.filters {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0 24px;
  &__chips {
    display: flex;
    gap: 8px;
    button {
      font-size: 14px;
      font-weight: 650;
      padding: 10px 17px;
      border-radius: 22px;
      background: var(--surface);
      border: 1px solid var(--line);
      &:hover {
        color: var(--accent);
      }
      &[aria-pressed='true'] {
        background: #7045ed;
        color: white;
        border-color: #7045ed;
      }
    }
  }
  &__sort {
    margin-left: auto;
  }
  :deep(select) {
    field-sizing: content;
  }
  @media (max-width: 1170px) {
    &__chips button:nth-child(n + 6) {
      display: none;
    }
  }
  @media (max-width: 955px) {
    &__chips {
      display: none;
    }
  }
  @media (max-width: 540px) {
    gap: 7px;
    margin: 14px 0 18px;
    :deep(select) {
      font-size: 13px;
      padding: 10px 27px 10px 34px;
    }
    :deep(svg:first-child) {
      left: 10px;
      width: 16px;
    }
    :deep(svg:last-child) {
      right: 6px;
    }
  }
}
</style>
