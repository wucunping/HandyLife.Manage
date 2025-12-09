# HandyLife.Manage 项目结构说明

## 项目概览
- 技术栈：Vue 3 + TypeScript + Vite + Element Plus + Pinia + Vue Router
- 目标：提供顶部/侧边菜单切换、标签栏导航、通用内容容器、分页与中文化等管理后台框架

## 运行与构建
- 开发：`npm run dev`
- 类型检查：`npm run type-check`
- 构建：`npm run build`
- 预览：`npm run preview`
- 更新“目录结构” `npm run doc`
## 目录结构
```
src/ - 源代码根目录
├─ api/
├─ assets/ - 全局样式与静态资源
│  ├─ base.css
│  ├─ logo.svg
│  └─ main.css
├─ components/ - 通用组件
│  ├─ __tests__/
│  │  └─ HelloWorld.spec.ts
│  ├─ icons/
│  │  ├─ IconCommunity.vue
│  │  ├─ IconDocumentation.vue
│  │  ├─ IconEcosystem.vue
│  │  ├─ IconSupport.vue
│  │  └─ IconTooling.vue
│  ├─ HelloWorld.vue
│  ├─ MenuChildren.vue - 递归菜单渲染
│  ├─ TabsBar.vue - 标签栏（页签）
│  ├─ TheWelcome.vue
│  └─ WelcomeItem.vue
├─ layout/
│  └─ components/
│     └─ Sidebar/
├─ layouts/ - 通用布局
│  └─ AdminLayout.vue - 管理端主布局（面包屑、标签栏、内容容器）
├─ router/ - 路由配置
│  └─ index.ts - 应用路由入口，含 meta 用于标签与面包屑
├─ stores/ - Pinia 状态
│  ├─ counter.ts
│  ├─ tabs.ts - 标签栏状态与操作
│  └─ ui.ts - 布局模式等 UI 状态
├─ views/ - 页面视图
│  ├─ config/ - 配置管理模块
│  │  ├─ RoleManage.vue
│  │  ├─ UserList.vue
│  │  └─ UserManage.vue
│  ├─ dashboard/
│  ├─ home/ - 首页模块
│  │  ├─ Analysis.vue
│  │  └─ Workbench.vue
│  ├─ nested/ - 嵌套路由示例
│  │  └─ level3/
│  │     └─ DemoA.vue
│  ├─ ops/ - 运维与工具模块
│  │  ├─ log/
│  │  │  ├─ AccessLog.vue
│  │  │  └─ ErrorLog.vue
│  │  ├─ monitor/
│  │  │  └─ OnlineUser.vue
│  │  └─ tools/
│  │     └─ Uploader.vue
│  ├─ service/
│  ├─ AboutView.vue
│  ├─ HomeView.vue
│  └─ LoginView.vue
├─ App.vue - 根组件
└─ main.ts - 应用入口
````

## 布局与导航
- 布局文件：`src/layouts/AdminLayout.vue`
  - 顶部菜单与侧边菜单可切换，UI 状态在 `src/stores/ui.ts` 管理。
  - 面包屑渲染：`AdminLayout.vue:18–27`（顶部模式）、`AdminLayout.vue:33–46`（侧边模式）。
  - 标签栏插入：`AdminLayout.vue:87–93`。
  - 内容容器与外层边框：`AdminLayout.vue:283–286`。
  - 中文化：通过 `el-config-provider` 注入中文 `locale`（`AdminLayout.vue:2`, `AdminLayout.vue:126–127`）。

## 标签栏（TabsBar）
- 文件：`src/components/TabsBar.vue`
- 作用：展示当前打开的路由页签、支持滚动与关闭、提供刷新/固定/关闭左侧/关闭右侧/关闭其它等操作。
- 关键点：
  - 打开标签：路由变化时根据 `route.meta` 生成标签项（`TabsBar.vue:89–96`）。
  - 主动滚动到活动标签：容器坐标系计算，确保左/右遮挡时都能完全显示（`TabsBar.vue:70–82`）。
  - 左右箭头滚动：`TabsBar.vue:107–111`。
  - 标签关闭/刷新/固定等：`TabsBar.vue:100–117`。

## 路由与页面
- 配置位置：`src/router/index.ts`
- 基本结构：`/app` 使用 `AdminLayout` 承载所有子路由；`/login` 为登录页；其余示例见 `router/index.ts:31–41`。
- 每个子路由具备 `meta.title` 与 `meta.icon`，用于标签栏与面包屑展示（如 `router/index.ts:32–40`）。

## 状态管理（Pinia）
- 标签状态：`src/stores/tabs.ts`
  - 主要字段：`items`、`active`、`reloadToken`（`tabs.ts:7–11`）。
  - 核心方法：
    - 打开标签：`open`（`tabs.ts:13–17`）
    - 关闭标签与切换活动页：`close`/`setActive`（`tabs.ts:18–25`）
    - 批量关闭：`closeOthers`/`closeLeft`/`closeRight`/`closeAll`（`tabs.ts:26–40`）
    - 刷新当前页：`reload`（`tabs.ts:53–55`）
  - 图标非响应：`markRaw` 防止组件被收集为响应式（`tabs.ts:14`, `tabs.ts:41–48`）。
- UI 状态：`src/stores/ui.ts`（布局模式、移动端判断等）。

## 样式与主题
- 主题来源：Element Plus 默认主题变量。
- 全局样式：`src/assets/base.css`, `src/assets/main.css`。
- 内容容器：只保留最外层边框与圆角，内部卡片去边框与阴影（`AdminLayout.vue:283–286`）。
- 分页示例样式（字号、圆角等）：`src/views/config/RoleManage.vue:34–37`。

## 图标与中文
- 图标：`@element-plus/icons-vue`，在路由 `meta.icon` 里以字符串声明，在组件中解析为具体图标（`TabsBar.vue:56–67`）。
- 中文：`AdminLayout.vue` 通过 `el-config-provider` 设置中文 `locale`。

## 扩展建议
- 新增页面：在 `src/views/` 下创建组件，并在 `src/router/index.ts` 增加对应子路由与 `meta`。
- 标签栏标题与图标：通过路由 `meta.title`、`meta.icon` 控制。
- 统一分页样式：可以将分页容器 `.pager` 的样式抽到全局，供各页面共用。
- 顶部/侧边菜单：通过 `ui.store` 切换布局模式；顶部模式使用水平菜单，侧边模式由两级菜单组成。

## 重要文件索引
- 布局：`src/layouts/AdminLayout.vue:1–114`
- 标签栏：`src/components/TabsBar.vue:1–134`
- 路由：`src/router/index.ts:15–53`
- 标签状态：`src/stores/tabs.ts:1–57`

---
如需调整标签滚动、分页样式或布局间距，可直接在上述文件位置修改；框架已预留常用钩子与样式覆盖点，便于按业务进行扩展。
