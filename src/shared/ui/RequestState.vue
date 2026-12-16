<script setup lang="ts">
import { LoaderCircle, CloudOff, Inbox } from '@lucide/vue'
import BaseButton from './BaseButton.vue'
defineProps<{ loading: boolean; error: string; empty?: string }>()
defineEmits<{ retry: [] }>()
</script>
<template>
  <div v-if="loading || error || empty" class="state" role="status">
    <template v-if="loading"><LoaderCircle class="spin" />Завантаження…</template>
    <template v-else-if="error"
      ><CloudOff />{{ error }}<BaseButton label="Спробувати ще раз" @click="$emit('retry')"
    /></template>
    <template v-else><Inbox />{{ empty }}<slot name="action" /></template>
  </div>
  <slot v-else />
</template>
