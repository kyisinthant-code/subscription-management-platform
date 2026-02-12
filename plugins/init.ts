import { useAuthStore } from '~/stores/auth'
import { useLanguageStore } from '~/stores/language'

export default defineNuxtPlugin(() => {
  const auth = useAuthStore()
  const language = useLanguageStore()

  auth.initFromCookie()
  language.initFromCookie()
})
