import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showRepository, genres } from '@/entities/show'
import { useResource } from '@/shared/lib'
export const sorts = {
  rating: 'За рейтингом',
  name: 'За назвою',
  year: 'За новизною',
  default: 'За замовчуванням',
}
const numberParam = (value: unknown) =>
  typeof value === 'string' && /^[1-9]\d{0,5}$/.test(value) ? Number(value) : 1
export function useCatalog() {
  const route = useRoute(),
    router = useRouter()
  const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
  const batch = computed(() => (q.value ? 1 : numberParam(route.query.batch)))
  const genre = computed(() =>
    typeof route.query.genre === 'string' && Object.hasOwn(genres, route.query.genre)
      ? route.query.genre
      : '',
  )
  const sort = computed(() =>
    typeof route.query.sort === 'string' && Object.hasOwn(sorts, route.query.sort)
      ? route.query.sort
      : q.value
        ? 'default'
        : 'rating',
  )
  const request = useResource(
    () => JSON.stringify([batch.value, q.value]),
    () => showRepository.list(batch.value, q.value),
  )
  const filtered = computed(() => {
    const items = (request.data.value ?? []).filter(
      (item) => !genre.value || item.genres.includes(genre.value),
    )
    switch (sort.value) {
      case 'rating':
        return items.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1))
      case 'year':
        return items.sort((a, b) => b.year.localeCompare(a.year))
      case 'name':
        return items.sort((a, b) => a.name.localeCompare(b.name, 'uk'))
      default:
        return items
    }
  })
  const size = 18
  const total = computed(() => Math.max(1, Math.ceil(filtered.value.length / size)))
  const page = computed(() => Math.min(total.value, numberParam(route.query.page)))
  const shows = computed(() => filtered.value.slice((page.value - 1) * size, page.value * size))
  function set(key: 'genre' | 'sort' | 'page' | 'batch', value: string | number) {
    const query = {
      ...route.query,
      page: undefined,
      [key]: value && value !== 1 ? String(value) : undefined,
    }
    router.push({ path: '/', query })
  }
  return { ...request, shows, genre, sort, q, set, total, batch, page }
}
