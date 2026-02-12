import type { Ref } from 'vue'
import { ref } from 'vue'

export interface ApiState<T> {
  data: Ref<T | null>
  pending: Ref<boolean>
  error: Ref<string | null>
  refresh: () => Promise<void>
}

export const useApi = <T>(url: string, options: { method?: string; body?: any } = {}): ApiState<T> => {
  const data = ref<T | null>(null)
  const pending = ref(false)
  const error = ref<string | null>(null)

  const refresh = async () => {
    pending.value = true
    error.value = null
    try {
      data.value = await $fetch<T>(url, {
        method: options.method ?? 'GET',
        body: options.body
      })
    } catch (err: any) {
      error.value = err?.data?.message ?? 'Request failed.'
    } finally {
      pending.value = false
    }
  }

  return { data, pending, error, refresh }
}
