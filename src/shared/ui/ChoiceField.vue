<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
defineProps<{ label: string; modelValue: string; options: Record<string, string> }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
<template>
  <label class="choice"
    ><slot /><select
      :value="modelValue"
      :aria-label="label"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="(name, key) in options" :key="key" :value="key">{{ name }}</option></select
    ><ChevronDown :size="16"
  /></label>
</template>
<style scoped lang="scss">
.choice {
  display: inline-flex;
  position: relative;
  align-items: center;
  min-width: 0;
  border-radius: 11px;
  background: var(--surface);
  border: 1px solid var(--line);
  select {
    appearance: none;
    padding: 10px 36px 10px 38px;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    max-width: 100%;
    border-radius: inherit;
    font-weight: 650;
    font-size: 14px;
  }
  :deep(svg) {
    position: absolute;
    left: 13px;
    pointer-events: none;
  }
  svg:last-child {
    left: auto;
    right: 12px;
  }
}
</style>
