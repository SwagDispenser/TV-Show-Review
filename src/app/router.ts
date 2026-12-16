import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const routes = import.meta.glob<RouteRecordRaw | RouteRecordRaw[]>('../pages/*/index.ts', {
  import: 'default',
  eager: true,
})
export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: Object.values(routes).flat(),
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.path !== from.path || to.query.q !== from.query.q) return { top: 0 }
    if (to.query.page !== from.query.page || to.query.batch !== from.query.batch)
      return { el: '#catalog', top: 16 }
    return false
  },
})
router.afterEach((to) => {
  document.title = String(to.meta.title || 'Серіали') + ' · Showly'
})
