import { defineStore } from 'pinia'

export type LocaleCode = 'en' | 'ja'

interface LanguageState {
  locale: LocaleCode
}

export const useLanguageStore = defineStore('language', {
  state: (): LanguageState => ({
    locale: 'en'
  }),
  actions: {
    initFromCookie() {
      const cookie = useCookie<LocaleCode | null>('app_locale').value
      if (cookie) {
        this.locale = cookie
      }
    },
    toggle() {
      this.locale = this.locale === 'en' ? 'ja' : 'en'
      useCookie('app_locale').value = this.locale
    },
    set(locale: LocaleCode) {
      this.locale = locale
      useCookie('app_locale').value = locale
    }
  }
})
