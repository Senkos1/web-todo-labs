import { ref, watch } from 'vue'
import { readStorage, saveStorage } from './storage'

export function useTheme() {
  const key = 'web-labs.vue-theme'
  const dark = ref(
    readStorage(key, matchMedia('(prefers-color-scheme: dark)').matches)
  )
  watch(
    dark,
    (value) => {
      document.documentElement.dataset.theme = value ? 'dark' : 'light'
      saveStorage(key, value)
    },
    { immediate: true }
  )
  return dark
}
