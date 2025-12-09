<template>
  <el-config-provider :locale="zhCnLocale">
  <el-container class="admin-layout">
    <el-header class="admin-header">
      <div class="left">
        <el-space>
          <img :src="LogoUrl" alt="logo" class="logo" />
          <span class="title">便手生活后台管理</span>
          <el-divider direction="vertical" />
          <el-switch v-model="topMode" active-text="顶部菜单" inactive-text="侧边菜单" />
        </el-space>
      </div>
      <div class="center">
        <template v-if="topMode">
          <el-menu mode="horizontal" :default-active="activePath" @select="onSelect">
            <MenuChildren :items="menus" />
          </el-menu>
        </template>
        <template v-else>
          <div class="path-tabs">
            <el-tooltip :content="hideLevel2 ? '折叠还原显示' : '向左折叠'" placement="top">
              <el-icon class="collapse" @click="toggleLevel2">
                <component :is="hideLevel2 ? 'Expand' : 'Fold'" />
              </el-icon>
            </el-tooltip>
            <el-breadcrumb separator="/" class="crumb">
              <el-breadcrumb-item
                v-for="(c,i) in menuChain"
                :key="c.title"
                :to="i < menuChain.length-1 ? linkPathFor(c) : undefined"
              >
                <el-icon v-if="c.icon" class="crumb-icon"><component :is="c.icon" /></el-icon>
                {{ c.title }}
              </el-breadcrumb-item>
            </el-breadcrumb>
            
          </div>
        </template>
      </div>
      <div class="right">
        <el-space alignment="center" wrap>
          <el-tooltip :content="isFullscreen ? '退出全屏' : '全屏显示'" placement="bottom">
            <el-icon class="clickable" @click="toggleFull">
              <component :is="isFullscreen ? 'ScaleToOriginal' : 'FullScreen'" />
            </el-icon>
          </el-tooltip>

          <el-dropdown>
            <span class="clickable icon-btn"><el-icon><Refresh /></el-icon></span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="onRefreshCurrent">刷新当前</el-dropdown-item>
                <el-dropdown-item @click="onRefreshAll">刷新全部</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <el-dropdown>
            <span class="el-dropdown-link user">
              <el-avatar size="small">A</el-avatar>
              <span class="name">{{ adminName }}</span>
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="openPwd">更改密码</el-dropdown-item>
                <el-dropdown-item divided @click="onLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </el-space>
      </div>
    </el-header>

    <el-container>
      <template v-if="!topMode">
        <el-aside width="120px" class="admin-aside aside-level1">
          <el-menu :default-active="level1Active" @select="onSelectLevel1">
            <el-menu-item v-for="m in menus" :key="m.title" :index="m.title">
              <el-icon v-if="m.icon" style="margin-right:6px"><component :is="m.icon" /></el-icon>
              <span class="l1-text">{{ m.short || m.title }}</span>
            </el-menu-item>
          </el-menu>
        </el-aside>
        <el-aside v-show="!hideLevel2" width="220px" class="admin-aside aside-level2">
          <el-menu :default-active="activePath" @select="onSelect">
            <MenuChildren :items="level2" />
          </el-menu>
        </el-aside>
      </template>

      <el-main class="admin-main">
        <TabsBar />
        <div class="content-body">
          <router-view :key="viewKey + route.fullPath" />
        </div>
        <div class="site-footer">Copyright © 2025 Vue Shop Vite</div>
      </el-main>
    </el-container>
    <el-dialog v-model="openPwdVisible" title="更改密码" width="420px">
      <el-form label-width="88px">
        <el-form-item label="原密码">
          <el-input v-model="pwdForm.old" type="password" />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="pwdForm.next" type="password" />
        </el-form-item>
        <el-form-item label="确认新密码">
          <el-input v-model="pwdForm.confirm" type="password" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="openPwdVisible=false">取消</el-button>
        <el-button type="primary" @click="submitPwd">确定</el-button>
      </template>
    </el-dialog>
  </el-container>
  </el-config-provider>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUiStore } from '@/stores/ui'
import MenuChildren from '@/components/MenuChildren.vue'
import TabsBar from '@/components/TabsBar.vue'
import { useTabsStore } from '@/stores/tabs'
import { ElMessage } from 'element-plus'
import { ArrowDown } from '@element-plus/icons-vue'
import { House, User, Operation, List, Tickets, Monitor, DataAnalysis, Edit, Cpu, View, Fold, Expand, FullScreen, ScaleToOriginal, Refresh, Upload } from '@element-plus/icons-vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
const zhCnLocale = zhCn

const logoAssets = import.meta.glob('/src/assets/logo.*', { eager: true, as: 'url' }) as Record<string, string>
const LogoUrl = logoAssets['/src/assets/logo.png'] || logoAssets['/src/assets/logo.svg'] || '/favicon.ico'

type MenuItem = { title: string; short?: string; path?: string; icon?: any; children?: MenuItem[] }

const menus: MenuItem[] = [
  { title: '首页', short: '首页中心', icon: House, children: [
    { title: '工作台', path: '/app/home/workbench', icon: Monitor },
    { title: '分析页', path: '/app/home/analysis', icon: DataAnalysis },
  ] },
  { title: '用户管理', short: '用户管理', icon: User, children: [
    { title: '用户列表', path: '/app/config/user/list', icon: User },
    { title: '角色管理', path: '/app/config/user/role', icon: Tickets },
  ] },
  {
    title: '操作', icon: Operation,
    children: [
      {
        title: '三级类目', icon: List,
        children: [
          { title: '示例 A', path: '/app/nested/level3/a', icon: Tickets },
        ],
      },
      {
        title: '日志', icon: View,
        children: [
          { title: '错误日志', path: '/app/ops/log/error', icon: Tickets },
          { title: '访问日志', path: '/app/ops/log/access', icon: Tickets },
        ],
      },
      {
        title: '工具', icon: Edit,
        children: [
          { title: '上传器', path: '/app/ops/tools/uploader', icon: Tickets },
        ],
      },
      {
        title: '监控', icon: Cpu,
        children: [
          { title: '在线用户', path: '/app/ops/monitor/online', icon: Tickets },
        ],
      },
    ],
  },
]

const ui = useUiStore()
const tabs = useTabsStore()
const isMobile = ref(false)
const updateMobile = () => {
  isMobile.value = window.innerWidth <= 768
}
onMounted(() => {
  updateMobile()
  window.addEventListener('resize', updateMobile)
})
onBeforeUnmount(() => window.removeEventListener('resize', updateMobile))

const topMode = computed({
  get: () => (isMobile.value ? true : ui.layout === 'top'),
  set: (v: boolean) => ui.setLayout(v ? 'top' : 'side'),
})

const route = useRoute()
const router = useRouter()
const activePath = computed(() => route.path)
const level1Active = ref(menus[0]?.title ?? '')
const level2 = computed(() => menus.find((m) => m.title === level1Active.value)?.children || [])
const matched = computed(() => route.matched)
const findChain = (items: MenuItem[], p: string, chain: MenuItem[] = []): MenuItem[] | null => {
  for (const m of items) {
    const next = [...chain, m]
    if (m.path && p.startsWith(m.path)) return next
    if (m.children) {
      const res = findChain(m.children, p, next)
      if (res) return res
    }
  }
  return null
}
const menuChain = computed(() => findChain(menus, route.path) || [])
const firstPathOf = (m: MenuItem): string => {
  if (m.path) return m.path
  if (m.children && m.children.length) {
    for (const c of m.children) {
      const p = firstPathOf(c)
      if (p) return p
    }
  }
  return ''
}
const linkPathFor = (m: MenuItem) => firstPathOf(m)
const adminName = ref('admin')
const hideLevel2 = ref(false)
const toggleLevel2 = () => { hideLevel2.value = !hideLevel2.value }

const onSelect = (index: string) => {
  router.push(index)
}
const onSelectLevel1 = (index: string) => {
  level1Active.value = index
  const target = menus.find((m) => m.title === index)
  const firstChild = target?.children?.[0]
  if (firstChild?.path) router.push(firstChild.path)
}

const openPwdVisible = ref(false)
const pwdForm = ref({ old: '', next: '', confirm: '' })
const openPwd = () => {
  openPwdVisible.value = true
}
const submitPwd = () => {
  if (!pwdForm.value.old || !pwdForm.value.next || pwdForm.value.confirm !== pwdForm.value.next) {
    ElMessage.error('请填写完整并确认新密码一致')
    return
  }
  ElMessage.success('密码已更新')
  openPwdVisible.value = false
}
const onLogout = () => {
  tabs.items = []
  tabs.active = ''
  tabs.clearStorage()
  router.push('/login')
}

const isFullscreen = ref(false)
const syncFull = () => { isFullscreen.value = !!document.fullscreenElement }
onMounted(() => document.addEventListener('fullscreenchange', syncFull))
onBeforeUnmount(() => document.removeEventListener('fullscreenchange', syncFull))
const toggleFull = async () => {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen()
  } else {
    await document.exitFullscreen()
  }
}
const onRefreshCurrent = () => { tabs.setActiveOverrideIcon(Refresh); tabs.reload() }
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
function resolveIcon(name?: string) {
  switch (name) {
    case 'Monitor': return Monitor
    case 'DataAnalysis': return DataAnalysis
    case 'User': return User
    case 'Tickets': return Tickets
    case 'Warning': return undefined
    case 'Upload': return Upload
    case 'Cpu': return Cpu
    case 'View': return View
    default: return undefined
  }
}
const onRefreshAll = async () => {
  const paths = tabs.items.map((i) => i.path)
  paths.forEach((p) => tabs.setOverrideIconFor(p, Refresh))
  tabs.reload()
  await sleep(800)
  tabs.clearAllOverrideIcons()
  const routes = router.getRoutes()
  tabs.items.forEach((t) => {
    const r = routes.find((r) => t.path.startsWith(r.path)) || routes.find((r) => r.path === t.path)
    const name = (r?.meta as any)?.icon as string | undefined
    const icon = resolveIcon(name)
    if (icon) tabs.setIconFor(t.path, icon)
  })
}

watch(
  () => route.path,
  (p) => {
    const found = menus.find((m) => {
      if (m.children) return m.children.some((c) => p.startsWith(c.path || ''))
      return p.startsWith(m.path || '')
    })
    if (found) level1Active.value = found.title
  },
  { immediate: true }
)

const viewKey = ref(0)
watch(() => tabs.reloadToken, async () => {
  viewKey.value++
  await nextTick()
  setTimeout(() => tabs.clearActiveOverrideIcon(), 600)
})
</script>

<script lang="ts">
export default { name: 'AdminLayout' }
</script>

<style scoped>
.admin-layout { height: 100vh }
.admin-header { display: flex; align-items: center; gap: 12px; flex-wrap: wrap }
.admin-header .left { display: flex; align-items: center; gap: 8px }
.admin-header .center { flex: 1; min-width: 0; overflow: hidden; display: flex; align-items: center }
.admin-header .right { margin-left: auto }
.logo { width: 24px; height: 24px }
.crumb { max-width: 40vw; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-left: 8px }
.admin-aside { border-right: 1px solid var(--el-border-color) }
.aside-level1 { background: var(--el-fill-color-blank) }
.aside-level2 { background: var(--el-fill-color-lighter) }
.admin-main { background: var(--el-fill-color-light); padding: 0 0 0 }
.content-body { margin: 16px 12px 12px 16px; padding: 12px; background: var(--el-fill-color-blank); border: 1px solid var(--el-border-color); border-radius: 12px }
.content-body :deep(.el-card) { border: 0; box-shadow: none; background: transparent }
.content-body :deep(.el-card__body) { padding: 0 }
.site-footer { margin: 12px 16px; padding: 12px; background: var(--el-fill-color-blank); border: 1px solid var(--el-border-color); border-radius: 12px; text-align: center; color: var(--el-text-color-secondary) }
.l1-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
:deep(.top-submenu-popper) { margin-top: -2px; padding-top: 0; border: 0 !important; box-shadow: none !important; outline: none }
:deep(.top-submenu-popper .el-menu) { border: 0 !important; box-shadow: none !important }
:deep(.top-submenu-popper .el-popper__arrow) { display: none !important }
.admin-header :deep(.el-menu--horizontal) { --el-menu-horizontal-height: 46px }
.path-tabs { display: flex; align-items: center; gap: 8px }
.collapse { cursor: pointer }
.crumb-icon { margin-right: 4px; font-size: 18px }
.crumb :deep(.el-breadcrumb__inner) { display: inline-flex; align-items: center }
.path-tabs :deep(.tabsbar) { padding: 0; border-bottom: 0; background: transparent }
.user { display: inline-flex; align-items: center; gap: 6px; cursor: pointer }
.name { font-weight: 500 }
.clickable { cursor: pointer; font-size: 20px; margin-right: 10px }
.icon-btn { margin-right: 16px }
.icon-btn :deep(.el-icon) { font-size: 20px }

.el-menu-item.is-active { background-color: var(--el-color-primary-light-9) }
.el-menu--horizontal .el-menu-item.is-active { background-color: var(--el-color-primary-light-9) }
.aside-level1 .el-menu-item.is-active { background-color: var(--el-color-primary-light-9) }
.aside-level2 .el-menu-item.is-active { background-color: var(--el-color-primary-light-9) }

@media (max-width: 768px) {
  .admin-header { padding: 4px 8px }
  .admin-main { padding: 0 }
}
</style>
