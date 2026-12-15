import type { PiniaPluginContext, StateTree } from 'pinia'
declare module 'pinia' {
  interface DefineStoreOptionsBase<S extends StateTree, Store> {
    persistKey?: keyof S & string
    validatePersisted?: (value: unknown, store: Store) => boolean
  }
  interface PiniaCustomProperties {
    $save: (value: unknown) => Promise<void>
  }
}

export function persistence({ store, options }: PiniaPluginContext) {
  const field = options.persistKey
  if (!field) return
  const key = 'showly:v1:' + store.$id
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      const value: unknown = JSON.parse(raw)
      if (
        typeof value === typeof store.$state[field] &&
        value !== null &&
        !Array.isArray(value) &&
        (options.validatePersisted?.(value, store) ?? true)
      )
        store.$patch((state) => {
          state[field] = value
        })
    }
  } catch {
    console.warn('Сховище браузера недоступне')
  }
  return {
    async $save(value: unknown) {
      const write = () => localStorage.setItem(key, JSON.stringify(value))
      if (navigator.locks) await navigator.locks.request(key, write)
      else write()
      store.$patch((state) => {
        state[field] = value
      })
    },
  }
}
