import { defineStore } from 'pinia'
import { markRaw } from 'vue'

const STORAGE_ITEMS = 'handylife-tabs-items'
const STORAGE_ACTIVE = 'handylife-tabs-active'

export type TabItem = { path: string; title: string; icon?: any; overrideIcon?: any; pinned?: boolean }

export const useTabsStore = defineStore('tabs', {
  state: () => ({
    items: ((): TabItem[] => {
      try {
        const raw = localStorage.getItem(STORAGE_ITEMS)
        if (raw) return JSON.parse(raw)
      } catch {}
      return []
    })(),
    active: ((): string => {
      try { return localStorage.getItem(STORAGE_ACTIVE) || '' } catch { return '' }
    })(),
    reloadToken: 0,
  }),
  actions: {
    save() {
      try {
        const light = this.items.map(({ path, title, pinned }) => ({ path, title, pinned }))
        localStorage.setItem(STORAGE_ITEMS, JSON.stringify(light))
        localStorage.setItem(STORAGE_ACTIVE, this.active)
      } catch {}
    },
    open(tab: TabItem) {
      const newTab: TabItem = { ...tab, icon: tab.icon ? markRaw(tab.icon) : undefined }
      if (!this.items.find((t) => t.path === newTab.path)) this.items.push(newTab)
      this.active = tab.path
      this.save()
    },
    close(path: string) {
      const i = this.items.findIndex((t) => t.path === path)
      if (i >= 0) this.items.splice(i, 1)
      if (this.active === path) this.active = this.items[this.items.length - 1]?.path || ''
      this.save()
    },
    setActive(path: string) {
      this.active = path
      this.save()
    },
    closeOthers() {
      this.items = this.items.filter((t) => t.path === this.active || t.pinned)
      this.save()
    },
    closeLeft() {
      const idx = this.items.findIndex((t) => t.path === this.active)
      if (idx > 0) this.items = this.items.filter((t, i) => i >= idx || t.pinned)
      this.save()
    },
    closeRight() {
      const idx = this.items.findIndex((t) => t.path === this.active)
      if (idx >= 0) this.items = this.items.filter((t, i) => i <= idx || t.pinned)
      this.save()
    },
    closeAll() {
      this.items = this.items.filter((t) => t.pinned)
      this.active = this.items[0]?.path || ''
      this.save()
    },
    setActiveOverrideIcon(icon?: any) {
      const t = this.items.find((i) => i.path === this.active)
      if (t) t.overrideIcon = icon ? markRaw(icon) : undefined
    },
    setOverrideIconFor(path: string, icon?: any) {
      const t = this.items.find((i) => i.path === path)
      if (t) t.overrideIcon = icon ? markRaw(icon) : undefined
    },
    clearActiveOverrideIcon() {
      const t = this.items.find((i) => i.path === this.active)
      if (t) t.overrideIcon = undefined
    },
    clearOverrideIconFor(path: string) {
      const t = this.items.find((i) => i.path === path)
      if (t) t.overrideIcon = undefined
    },
    clearAllOverrideIcons() {
      this.items.forEach((t) => { t.overrideIcon = undefined })
    },
    togglePinActive() {
      const t = this.items.find((i) => i.path === this.active)
      if (t) t.pinned = !t.pinned
      this.save()
    },
    setIconFor(path: string, icon: any) {
      const t = this.items.find((i) => i.path === path)
      if (t) t.icon = icon ? markRaw(icon) : undefined
    },
    reload() {
      this.reloadToken++
    },
    clearStorage() {
      try { localStorage.removeItem(STORAGE_ITEMS); localStorage.removeItem(STORAGE_ACTIVE) } catch {}
    },
  },
})
