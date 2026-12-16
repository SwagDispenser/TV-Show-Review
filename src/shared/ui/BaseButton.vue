<script setup lang="ts">
import Button from 'primevue/button'
import { LoaderCircle } from '@lucide/vue'
defineProps<{
  label: string
  busy?: boolean
  disabled?: boolean
  variant?: 'outline' | 'glass' | 'icon'
  submit?: boolean
}>()
defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <Button
    class="button"
    :class="variant && 'button--' + variant"
    :type="submit ? 'submit' : 'button'"
    :disabled="busy || disabled"
    :aria-label="label"
    :aria-busy="busy"
    @click="$emit('click', $event)"
  >
    <LoaderCircle v-if="busy" class="spin" /><slot v-else>{{ label }}</slot>
  </Button>
</template>
