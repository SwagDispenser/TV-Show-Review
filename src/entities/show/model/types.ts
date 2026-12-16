export interface Show {
  id: number
  name: string
  poster: string | null
  year: string
  genres: string[]
  rating: number | null
  summary: string
  network: string
  runtime: number | null
  url: string
}
export interface Actor {
  name: string
  role: string
  image: string | null
  url: string
}
export const genres: Record<string, string> = {
  Drama: 'Драма',
  Comedy: 'Комедія',
  Action: 'Бойовик',
  Thriller: 'Трилер',
  Fantasy: 'Фентезі',
  Crime: 'Кримінал',
  Adventure: 'Пригоди',
  'Science-Fiction': 'Фантастика',
  Horror: 'Жахи',
  Romance: 'Романтика',
  Mystery: 'Детектив',
  Anime: 'Аніме',
  Family: 'Сімейний',
  History: 'Історія',
  Medical: 'Медицина',
  Music: 'Музика',
  Legal: 'Право',
  War: 'Війна',
  Western: 'Вестерн',
  Supernatural: 'Містика',
  Sports: 'Спорт',
  Espionage: 'Шпигунський',
  Food: 'Кулінарія',
  Travel: 'Подорожі',
  Nature: 'Природа',
  Adult: 'Для дорослих',
  DIY: 'Своїми руками',
  'Martial Arts': 'Бойові мистецтва',
  Science: 'Наука',
  Children: 'Для дітей',
}
export const genreName = (genre: string) => genres[genre] ?? genre
