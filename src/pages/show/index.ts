import type { RouteLocationNormalized } from 'vue-router'
export default {
  path: '/shows/:id(\\d+)',
  meta: { title: 'Про серіал' },
  props: (route: RouteLocationNormalized) => ({ id: Number(route.params.id) }),
  component: () => import('./ShowPage.vue'),
}
