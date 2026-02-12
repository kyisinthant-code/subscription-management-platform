import { defineStore } from 'pinia'

export type UserRole = 'admin' | 'user'

interface AuthUser {
  id: string
  name: string
  email: string
}

interface AuthState {
  user: AuthUser | null
  role: UserRole | null
  token: string | null
  loading: boolean
  error: string | null
}

interface LoginResponse {
  token: string
  role: UserRole
  user: AuthUser
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    role: null,
    token: null,
    loading: false,
    error: null
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    displayName: (state) => state.user?.name ?? 'Guest'
  },
  actions: {
    initFromCookie() {
      const token = useCookie<string | null>('auth_token').value
      const role = useCookie<UserRole | null>('auth_role').value
      const name = useCookie<string | null>('auth_name').value
      const email = useCookie<string | null>('auth_email').value

      if (token && role && name && email) {
        this.token = token
        this.role = role
        this.user = { id: 'u-1', name, email }
      }
    },
    async login(payload: { email: string; password: string }) {
      this.loading = true
      this.error = null
      try {
        const res = await $fetch<LoginResponse>('/api/auth/login', {
          method: 'POST',
          body: payload
        })
        this.token = res.token
        this.role = res.role
        this.user = res.user

        useCookie('auth_token').value = res.token
        useCookie('auth_role').value = res.role
        useCookie('auth_name').value = res.user.name
        useCookie('auth_email').value = res.user.email

        return true
      } catch (error: any) {
        this.error = error?.data?.message ?? 'Login failed. Please try again.'
        return false
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.user = null
      this.role = null
      this.token = null
      useCookie('auth_token').value = null
      useCookie('auth_role').value = null
      useCookie('auth_name').value = null
      useCookie('auth_email').value = null
    }
  }
})
