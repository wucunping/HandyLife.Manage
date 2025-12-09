import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import UserList from '../views/config/UserList.vue'
import RoleManage from '../views/config/RoleManage.vue'
import Workbench from '../views/home/Workbench.vue'
import Analysis from '../views/home/Analysis.vue'
import DemoA from '../views/nested/level3/DemoA.vue'
import ErrorLog from '../views/ops/log/ErrorLog.vue'
import AccessLog from '../views/ops/log/AccessLog.vue'
import Uploader from '../views/ops/tools/Uploader.vue'
import OnlineUser from '../views/ops/monitor/OnlineUser.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/app',
      component: AdminLayout,
      redirect: '/app/home/workbench',
      children: [
        { path: 'home/workbench', name: 'home-workbench', component: Workbench, meta: { title: '工作台', icon: 'Monitor' } },
        { path: 'home/analysis', name: 'home-analysis', component: Analysis, meta: { title: '分析页', icon: 'DataAnalysis' } },
        { path: 'config/user/list', name: 'user-list', component: UserList, meta: { title: '用户列表', icon: 'User' } },
        { path: 'config/user/role', name: 'role-manage', component: RoleManage, meta: { title: '角色管理', icon: 'Tickets' } },
        { path: 'nested/level3/a', name: 'demo-a', component: DemoA, meta: { title: '示例 A', icon: 'Tickets' } },
        { path: 'ops/log/error', name: 'log-error', component: ErrorLog, meta: { title: '错误日志', icon: 'Warning' } },
        { path: 'ops/log/access', name: 'log-access', component: AccessLog, meta: { title: '访问日志', icon: 'View' } },
        { path: 'ops/tools/uploader', name: 'tools-uploader', component: Uploader, meta: { title: '上传器', icon: 'Upload' } },
        { path: 'ops/monitor/online', name: 'monitor-online', component: OnlineUser, meta: { title: '在线用户', icon: 'Cpu' } },
      ],
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    { path: '/home', redirect: '/app/home/workbench' },
  ],
})

export default router
