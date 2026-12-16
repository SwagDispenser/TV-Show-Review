import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useNotice } from '@/shared/lib'

export interface Review {
  score: number
  note: string
}
interface Entry {
  saved?: boolean
  review?: Review
}
type Entries = Record<number, Entry>
const useRecords = defineStore(
  'library',
  () => {
    const entries = ref<Entries>({})
    const pending = ref(false)
    const error = ref('')
    const savedIds = computed(() => ids((entry) => !!entry.saved))
    const ratedIds = computed(() => ids((entry) => !!entry.review))
    function ids(filter: (entry: Entry) => boolean) {
      return Object.keys(entries.value)
        .map(Number)
        .filter((id) => {
          const item = entries.value[id]
          return item && filter(item)
        })
    }
    return { entries, pending, error, savedIds, ratedIds }
  },
  {
    persistKey: 'entries',
    validatePersisted(value) {
      if (!value || typeof value !== 'object') return false
      return Object.entries(value as Entries).every(
        ([id, entry]) =>
          /^\d+$/.test(id) &&
          !!entry &&
          typeof entry === 'object' &&
          (entry.saved === undefined || typeof entry.saved === 'boolean') &&
          (entry.review === undefined ||
            (!!entry.review &&
              Number.isInteger(entry.review.score) &&
              entry.review.score >= 1 &&
              entry.review.score <= 10 &&
              typeof entry.review.note === 'string')),
      )
    },
  },
)

export function useLibrary() {
  const records = useRecords()
  const notice = useNotice()
  async function update(id: number, patch: Entry, message: string) {
    if (records.pending) return false
    records.pending = true
    records.error = ''
    const next = { ...records.entries }
    const entry = { ...next[id], ...patch }
    if (!entry.saved && !entry.review) delete next[id]
    else next[id] = entry
    try {
      await records.$save(next)
      notice.show(message)
      return true
    } catch {
      records.error = 'Не вдалося зберегти зміни. Перевірте доступ до сховища браузера.'
      return false
    } finally {
      records.pending = false
    }
  }
  function toggle(id: number) {
    const saved = !records.entries[id]?.saved
    return update(id, { saved }, saved ? 'Додано до мого списку' : 'Видалено зі списку')
  }
  function rate(id: number, review?: Review) {
    if (
      review &&
      (!Number.isInteger(review.score) ||
        review.score < 1 ||
        review.score > 10 ||
        review.note.length > 500)
    )
      return Promise.resolve(false)
    return update(id, { review }, review ? 'Оцінку збережено' : 'Оцінку видалено')
  }
  return { records, toggle, rate }
}
