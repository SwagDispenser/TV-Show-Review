export default {
  path: '/:pathMatch(.*)*',
  meta: { title: 'Сторінку не знайдено' },
  component: () => import('./NotFound.vue'),
}
