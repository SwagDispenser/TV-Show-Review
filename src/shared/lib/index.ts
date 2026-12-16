import { ref, shallowRef, watch, type WatchSource } from 'vue'
import { defineStore } from 'pinia'

export function useResource<K, T>(key: WatchSource<K>, load: (key: K) => Promise<T>) {
  const data = shallowRef<T>()
  const loading = ref(false)
  const error = ref('')
  const attempt = ref(0)
  watch(
    [key, attempt],
    async ([value], _, cleanup) => {
      let active = true
      cleanup(() => {
        active = false
      })
      data.value = undefined
      error.value = ''
      loading.value = true
      try {
        const result = await load(value)
        if (active) data.value = result
      } catch (cause) {
        if (active)
          error.value =
            cause instanceof UserError
              ? cause.message
              : 'Не вдалося завантажити дані. Перевірте з’єднання.'
      } finally {
        if (active) loading.value = false
      }
    },
    { immediate: true },
  )
  return { data, loading, error, retry: () => attempt.value++ }
}
export class UserError extends Error {
  override name = 'UserError'
}
export const useNotice = defineStore('notice', () => {
  const message = ref('')
  let timer: number
  function show(text: string) {
    clearTimeout(timer)
    message.value = text
    timer = window.setTimeout(() => {
      message.value = ''
    }, 3000)
  }
  return { message, show }
})
