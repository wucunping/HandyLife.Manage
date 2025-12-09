import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const mdPath = path.join(root, 'strut.md')
const srcDir = path.join(root, 'src')

function list(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name).sort()
  const files = entries.filter((e) => e.isFile()).map((e) => e.name).sort()
  return { dirs, files }
}

const notes = {
  'src': '源代码根目录',
  'src/assets': '全局样式与静态资源',
  'src/components': '通用组件',
  'src/components/TabsBar.vue': '标签栏（页签）',
  'src/components/MenuChildren.vue': '递归菜单渲染',
  'src/layouts': '通用布局',
  'src/layouts/AdminLayout.vue': '管理端主布局（面包屑、标签栏、内容容器）',
  'src/router': '路由配置',
  'src/router/index.ts': '应用路由入口，含 meta 用于标签与面包屑',
  'src/stores': 'Pinia 状态',
  'src/stores/tabs.ts': '标签栏状态与操作',
  'src/stores/ui.ts': '布局模式等 UI 状态',
  'src/views': '页面视图',
  'src/views/home': '首页模块',
  'src/views/config': '配置管理模块',
  'src/views/ops': '运维与工具模块',
  'src/views/nested': '嵌套路由示例',
  'src/App.vue': '根组件',
  'src/main.ts': '应用入口'
}

function noteFor(relPath) {
  return notes[relPath] ? ` - ${notes[relPath]}` : ''
}

function draw(dir, prefix = '', relPrefix = '') {
  const { dirs, files } = list(dir)
  const lines = []
  const total = dirs.length + files.length
  const names = [...dirs.map((n) => ({ name: n, type: 'dir' })), ...files.map((n) => ({ name: n, type: 'file' }))]
  names.forEach((entry, idx) => {
    const isLast = idx === total - 1
    const branch = isLast ? '└─ ' : '├─ '
    const relPath = path.posix.join(relPrefix, entry.name)
    lines.push(prefix + branch + entry.name + (entry.type === 'dir' ? '/' : '') + noteFor(relPath))
    if (entry.type === 'dir') {
      const childPrefix = prefix + (isLast ? '   ' : '│  ')
      lines.push(...draw(path.join(dir, entry.name), childPrefix, relPath))
    }
  })
  return lines
}

function generateTree() {
  const lines = []
  lines.push('src/ - 源代码根目录')
  lines.push(...draw(srcDir, '', 'src'))
  return '```\n' + lines.join('\n') + '\n```'
}

function updateMd() {
  const content = fs.readFileSync(mdPath, 'utf-8')
  const sectionTitle = '## 目录结构'
  const idx = content.indexOf(sectionTitle)
  if (idx === -1) {
    console.error('结构文档缺少 "## 目录结构" 标题')
    process.exit(1)
  }
  const after = content.slice(idx)
  const startFence = after.indexOf('```')
  if (startFence === -1) {
    console.error('未找到目录结构代码块')
    process.exit(1)
  }
  const start = idx + startFence
  const end = content.indexOf('```', start + 3)
  if (end === -1) {
    console.error('未找到目录结构代码块结束标记')
    process.exit(1)
  }
  const tree = generateTree()
  const updated = content.slice(0, start) + tree + content.slice(end + 3)
  fs.writeFileSync(mdPath, updated)
  console.log('结构文档已更新（仅 src，含中文注释）')
}

updateMd()

