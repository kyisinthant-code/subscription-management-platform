import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(() => {
  const auth = useAuthStore()
  if (!auth.token) {
    auth.initFromCookie()
  }
  if (!auth.isAuthenticated) {
    return navigateTo('/login')
  }
})
