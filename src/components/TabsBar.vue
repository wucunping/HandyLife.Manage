<template>
  <div class="tabsbar">
    <el-icon class="arrow" @click="scroll(-1)" :ref="setLeftArrowRef"><DArrowLeft /></el-icon>
    <div ref="wrapRef" class="tabswrap">
      <el-tag
        v-for="t in tabs.items"
        :key="t.path"
        :type="t.path===tabs.active ? 'primary' : undefined"
        :effect="t.path===tabs.active ? 'dark' : 'light'"
        size="large"
        class="tab"
        :closable="!t.pinned"
        @close="onClose(t.path)"
        @click="onClick(t.path)"
        :ref="(r:any)=>setTagElRef(t.path, r)"
      >
        <span class="tab-inner" :ref="(el:any)=>setTagRef(t.path, el)">
          <el-icon v-if="t.overrideIcon || t.icon" :class="{ spin: !!t.overrideIcon }">
            <component :is="t.overrideIcon || t.icon" />
          </el-icon>
          <span class="tab-text">{{ t.title }}</span>
        </span>
      </el-tag>
    </div>
    <el-icon class="arrow" @click="scroll(1)"><DArrowRight /></el-icon>
    <el-dropdown trigger="hover">
      <el-icon class="menu"><Grid /></el-icon>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="onRefresh"><el-icon><Refresh /></el-icon> 刷新</el-dropdown-item>
          <el-dropdown-item @click="onTogglePin"><el-icon><Lock /></el-icon> {{ activePinned ? '取消固定' : '开启固定' }}</el-dropdown-item>
          <el-dropdown-item divided @click="onCloseOthers">关闭其他</el-dropdown-item>
          <el-dropdown-item @click="onCloseLeft">关闭左侧</el-dropdown-item>
          <el-dropdown-item @click="onCloseRight">关闭右侧</el-dropdown-item>
          <el-dropdown-item @click="onCloseAll">关闭全部</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTabsStore } from '@/stores/tabs'
import { Refresh, Lock, Grid, DArrowLeft, DArrowRight, Monitor, DataAnalysis, User, Tickets, Warning, Upload, Cpu, View as ViewIcon } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const tabs = useTabsStore()
const wrapRef = ref<HTMLDivElement | null>(null)
const leftArrowRef = ref<HTMLElement | null>(null)
const setLeftArrowRef = (el: HTMLElement | null) => { leftArrowRef.value = el }
const tagRefs = new Map<string, HTMLSpanElement>()
const setTagRef = (path: string, el: HTMLSpanElement | null) => { if (el) tagRefs.set(path, el) }
const tagElRefs = new Map<string, HTMLElement>()
const setTagElRef = (path: string, r: any) => {
  const el = (r && (r.$el ?? r)) as HTMLElement | null
  if (el) tagElRefs.set(path, el)
}

function resolveIcon(name?: string) {
  switch (name) {
    case 'Monitor': return Monitor
    case 'DataAnalysis': return DataAnalysis
    case 'User': return User
    case 'Tickets': return Tickets
    case 'Warning': return Warning
    case 'Upload': return Upload
    case 'Cpu': return Cpu
    case 'View': return ViewIcon
    default: return undefined
  }
}

const scrollToActive = () => {
  const wrap = wrapRef.value
  const elTag = tabs.active ? tagElRefs.get(tabs.active) : null
  if (!wrap || !elTag) return
  const left = elTag.offsetLeft
  const right = left + elTag.offsetWidth
  const visibleLeft = wrap.scrollLeft
  const visibleRight = visibleLeft + wrap.clientWidth
  const margin = 40
  if (left - margin < visibleLeft) {
    wrap.scrollTo({ left: Math.max(left - margin, 0), behavior: 'smooth' })
  } else if (right + margin > visibleRight) {
    wrap.scrollTo({ left: right - wrap.clientWidth + margin, behavior: 'smooth' })
  }
}

watch(
  () => route.fullPath,
  () => {
    const title = (route.meta.title as string) || (route.name as string) || route.path
    const iconName = route.meta.icon as string | undefined
    const icon = resolveIcon(iconName)
    tabs.open({ path: route.path, title, icon })
    setTimeout(scrollToActive, 0)
  },
  { immediate: true }
)

const onClose = (p: string) => {
  tabs.close(p)
}
const onClick = (p: string) => {
  router.push(p)
  setTimeout(scrollToActive, 50)
}
const scroll = (dir: number) => {
  const el = wrapRef.value
  if (!el) return
  el.scrollBy({ left: dir * 240, behavior: 'smooth' })
}
const onRefresh = () => { tabs.setActiveOverrideIcon(Refresh); tabs.reload() }
const onTogglePin = () => tabs.togglePinActive()
const onCloseOthers = () => tabs.closeOthers()
const onCloseLeft = () => tabs.closeLeft()
const onCloseRight = () => tabs.closeRight()
const onCloseAll = () => {
  tabs.closeAll()
  const pinned = tabs.items.filter(i => i.pinned)
  if (pinned.length > 0 && pinned[0]?.path) {
    router.push(pinned[0].path as string)
  } else {
    router.push('/app/home/workbench')
  }
}

watch(() => tabs.active, () => setTimeout(scrollToActive, 0))
const activePinned = computed(() => !!tabs.items.find(i => i.path === tabs.active)?.pinned)
onMounted(() => {
  const routes = router.getRoutes()
  tabs.items.forEach((t) => {
    if (!t.icon) {
      const r = routes.find((r) => t.path.startsWith(r.path)) || routes.find((r) => r.path === t.path)
      const iconName = (r?.meta as any)?.icon as string | undefined
      const icon = resolveIcon(iconName)
      if (icon) tabs.setIconFor(t.path, icon)
    }
  })
})
</script>

<style scoped>
.tabsbar { display: flex; align-items: center; gap: 8px; padding: 6px 16px; border-top: 1px solid var(--el-border-color); border-bottom: 1px solid var(--el-border-color); background: var(--el-fill-color-blank) }
.tabsbar .menu { margin-right: 4px }
.tabsbar .arrow { margin: 0 6px; font-size: 20px }
.tabsbar .menu { font-size: 20px }
.tabswrap { white-space: nowrap; overflow-x: auto; overflow-y: hidden; flex: 1; scrollbar-width: none }
.tabswrap::-webkit-scrollbar { height: 0; width: 0 }
.tab { cursor: pointer; margin-right: 8px }
.tab-inner { display: inline-flex; align-items: center; gap: 4px; vertical-align: middle }
.tab :deep(.el-icon) { font-size: 18px; line-height: 1 }
.tab-text { line-height: 1 }
.spin { animation: spin 1s linear infinite }
@keyframes spin { 0% { transform: rotate(0deg) } 100% { transform: rotate(360deg) } }
.arrow { cursor: pointer }
.menu { cursor: pointer }
</style>
