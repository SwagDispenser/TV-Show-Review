<script setup lang="ts">
import { computed, ref } from 'vue'
import Textarea from 'primevue/textarea'
import { Trash2 } from '@lucide/vue'
import { useLibrary } from '@/entities/library'
import { BaseButton } from '@/shared/ui'
const props = defineProps<{ id: number }>()
const { records, rate } = useLibrary()
const current = computed(() => records.entries[props.id]?.review)
const score = ref(current.value?.score ?? 0)
const note = ref(current.value?.note ?? '')
const touched = ref(false)
const failed = ref<'save' | 'delete'>()
const busy = ref<'save' | 'delete'>()
const scoreError = computed(() => (!score.value ? 'Виберіть оцінку від 1 до 10.' : ''))
const noteError = computed(() =>
  note.value.length > 500 ? 'Скоротіть нотатку до 500 символів.' : '',
)
async function submit(action: 'save' | 'delete') {
  touched.value = true
  if (action === 'save' && (scoreError.value || noteError.value)) return
  busy.value = action
  const success = await rate(
    props.id,
    action === 'save' ? { score: score.value, note: note.value.trim() } : undefined,
  )
  failed.value = success ? undefined : action
  busy.value = undefined
  if (success) {
    touched.value = false
    note.value = current.value?.note ?? ''
    score.value = current.value?.score ?? 0
  }
}
</script>
<template>
  <form class="rating" @submit.prevent="submit('save')">
    <fieldset :disabled="records.pending">
      <legend>Моя оцінка</legend>
      <div class="rating__scores">
        <label v-for="n in 10" :key="n"
          ><input
            v-model="score"
            type="radio"
            name="score"
            :value="n"
            aria-describedby="score-error"
          /><span>{{ n }}</span></label
        >
      </div>
      <small v-if="touched && scoreError" id="score-error" role="alert">{{ scoreError }}</small>
      <label for="note">Нотатка <span>· необов’язково</span></label>
      <Textarea
        id="note"
        v-model="note"
        rows="3"
        placeholder="Що запам’яталося?"
        aria-describedby="note-error"
        :aria-invalid="!!noteError"
      />
      <small v-if="noteError" id="note-error" role="alert">{{ noteError }}</small>
      <div class="actions">
        <BaseButton
          submit
          :busy="busy === 'save'"
          :disabled="!!noteError || (touched && !!scoreError)"
          :label="current ? 'Оновити оцінку' : 'Зберегти оцінку'"
        />
        <BaseButton
          v-if="current"
          variant="outline"
          :busy="busy === 'delete'"
          label="Видалити оцінку"
          @click="submit('delete')"
          ><Trash2 />Видалити</BaseButton
        >
      </div>
      <small v-if="failed && records.error" role="alert"
        >{{ records.error }}
        <button type="button" @click="submit(failed)">Спробувати ще раз</button></small
      >
    </fieldset>
  </form>
</template>
<style scoped lang="scss">
.rating {
  padding: 22px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 18px;
  fieldset {
    min-width: 0;
    margin: 0;
    border: none;
    padding: 0;
    display: grid;
    gap: 12px;
  }
  legend {
    font-size: 21px;
    font-weight: 800;
    margin-bottom: 16px;
  }
  &__scores {
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    gap: 5px;
    margin-bottom: 8px;
    label {
      position: relative;
      cursor: pointer;
    }
    input {
      opacity: 0;
      position: absolute;
      width: 100%;
      height: 100%;
      margin: 0;
      cursor: pointer;
    }
    span {
      display: grid;
      place-items: center;
      background: var(--soft);
      border-radius: 8px;
      min-height: 38px;
      font-weight: 750;
    }
    input:checked + span {
      background: #7045ed;
      color: white;
    }
    input:focus-visible + span,
    label:hover span {
      outline: 2px solid var(--accent);
    }
    @media (max-width: 480px) {
      grid-template-columns: repeat(5, 1fr);
    }
  }
  textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid var(--line);
    background: var(--bg);
    border-radius: 10px;
    resize: vertical;
  }
  label {
    font-size: 14px;
    font-weight: 700;
  }
  fieldset > label span {
    font-weight: 500;
    color: var(--muted);
  }
  small {
    color: var(--danger);
    button {
      text-decoration: underline;
    }
  }
}
</style>
