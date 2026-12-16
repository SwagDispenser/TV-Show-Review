<script setup lang="ts">
import { computed, ref } from 'vue'
import { Bookmark, Check, Plus } from '@lucide/vue'
import { useLibrary } from '@/entities/library'
import { BaseButton } from '@/shared/ui'
const props = defineProps<{ id: number; name: string; compact?: boolean; glass?: boolean }>()
const emit = defineEmits<{ changed: [saved: boolean] }>()
const { records, toggle } = useLibrary()
const saved = computed(() => !!records.entries[props.id]?.saved)
const busy = ref(false),
  failed = ref(false)
async function save() {
  busy.value = true
  failed.value = !(await toggle(props.id))
  busy.value = false
  if (!failed.value) emit('changed', saved.value)
}
</script>
<template>
  <BaseButton
    :class="{ save: compact, 'save--active': saved && compact }"
    :aria-pressed="saved"
    :variant="glass ? 'glass' : 'outline'"
    :busy="busy"
    :disabled="records.pending"
    :label="(saved ? 'Видалити зі списку ' : 'Додати до списку ') + name"
    @click="save"
  >
    <Bookmark v-if="compact" :fill="saved ? 'currentColor' : 'none'" />
    <template v-else
      ><Check v-if="saved" /><Plus v-else />{{ saved ? 'У списку' : 'До списку' }}</template
    >
  </BaseButton>
  <div v-if="failed && records.error" class="toast" role="alert">
    {{ records.error }} <button @click="save">Спробувати ще раз</button>
  </div>
</template>
<style scoped lang="scss">
.save {
  background: #101018ab;
  backdrop-filter: blur(12px);
  border: 1px solid #ffffff40;
  color: white;
  padding: 0;
  width: 34px;
  min-height: 34px;
  border-radius: 10px;
  &--active,
  &:hover:enabled {
    background: #7045ed;
  }
}
.toast {
  white-space: normal;
  button {
    text-decoration: underline;
  }
}
</style>
