import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import '@fontsource-variable/manrope'
import './styles.scss'
import App from './App.vue'
import { router } from './router'
import { persistence } from './persistence'
createApp(App)
  .use(createPinia().use(persistence))
  .use(PrimeVue, { unstyled: true })
  .use(router)
  .mount('#app')
