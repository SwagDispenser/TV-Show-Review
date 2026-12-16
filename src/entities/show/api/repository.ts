import { createClient, HttpError } from '@/shared/api'
import { UserError } from '@/shared/lib'
import type { Actor, Show } from '../model/types'

interface ShowDto {
  id: number
  name: string
  image: { medium: string } | null
  rating: { average: number | null }
  premiered: string | null
  genres: string[]
  summary: string | null
  averageRuntime: number | null
  url: string
  network: { name: string } | null
  webChannel: { name: string } | null
}
interface CreditDto {
  person: { name: string; url: string; image: { medium: string } | null }
  character: { name: string }
}

const get = createClient('https://api.tvmaze.com/')
const cache = new Map<number, Show>()
const requests = new Map<number, Promise<Show>>()
function mapShow(dto: ShowDto): Show {
  const show = {
    id: dto.id,
    name: dto.name,
    poster: dto.image?.medium ?? null,
    rating: dto.rating.average,
    year: dto.premiered?.slice(0, 4) ?? '',
    genres: dto.genres,
    summary: (dto.summary ?? '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim(),
    network: dto.network?.name ?? dto.webChannel?.name ?? '',
    runtime: dto.averageRuntime,
    url: dto.url,
  }
  cache.set(show.id, show)
  if (cache.size > 1200) cache.delete(cache.keys().next().value!)
  return show
}

async function details(id: number): Promise<Show> {
  const cached = cache.get(id)
  if (cached) return cached
  const pending = requests.get(id)
  if (pending) return pending
  const request = get<ShowDto>('shows/' + id)
    .then(mapShow)
    .catch((error: unknown) => {
      if (error instanceof HttpError && error.status === 404)
        throw new UserError('Серіал не знайдено.')
      throw error
    })
    .finally(() => requests.delete(id))
  requests.set(id, request)
  return request
}

const casts = new Map<number, Promise<Actor[]>>()
export const showRepository = {
  details,
  async list(batch: number, q: string): Promise<Show[]> {
    if (q) {
      const results = await get<{ show: ShowDto }[]>('search/shows?q=' + encodeURIComponent(q))
      return results.map((item) => mapShow(item.show))
    }
    try {
      return (await get<ShowDto[]>('shows?page=' + (batch - 1))).map(mapShow)
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) return []
      throw error
    }
  },
  cast(id: number): Promise<Actor[]> {
    const cached = casts.get(id)
    if (cached) return cached
    const result = get<CreditDto[]>('shows/' + id + '/cast')
      .then((credits) =>
        credits.map(({ person, character }) => ({
          name: person.name,
          url: person.url,
          role: character.name,
          image: person.image?.medium ?? null,
        })),
      )
      .catch((error: unknown) => {
        casts.delete(id)
        throw error
      })
    if (casts.size >= 24) casts.delete(casts.keys().next().value!)
    casts.set(id, result)
    return result
  },
}
