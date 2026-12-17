const component = () => import('./LibraryPage.vue')
export default [
  { path: '/watchlist', meta: { title: 'Мій список' }, component },
  { path: '/ratings', meta: { title: 'Мої оцінки' }, props: { ratings: true }, component },
]
