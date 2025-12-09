import { defineStore } from 'pinia'

export type LayoutMode = 'side' | 'top'

export const useUiStore = defineStore('ui', {
  state: () => ({
    layout: 'side' as LayoutMode,
  }),
  actions: {
    setLayout(mode: LayoutMode) {
      this.layout = mode
    },
    toggleLayout() {
      this.layout = this.layout === 'side' ? 'top' : 'side'
    },
  },
})

