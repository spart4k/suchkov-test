import { defineStore } from 'pinia'

export const useBannerStore = defineStore('banner', {
  state: () => ({
    isVisible: true, // по умолчанию показан при каждом заходе
  }),

  actions: {
    closeBanner() {
      this.isVisible = false
      // 🗑️ Убрали sessionStorage — баннер будет снова показываться при обновлении страницы
    },
  }
})