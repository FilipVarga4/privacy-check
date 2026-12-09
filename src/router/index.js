import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
    meta: { title: 'Dashboard' },
  },
  {
    path: '/audit',
    name: 'audit',
    redirect: '/',
  },
  {
    path: '/audit/:id',
    name: 'task-detail',
    redirect: '/',
  },
  {
    path: '/add',
    name: 'add-task',
    redirect: '/',
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const pageTitle = to.meta?.title
  document.title = pageTitle
    ? `${pageTitle} — PrivacyCheck`
    : 'PrivacyCheck — Digital Privacy & Security Audit'
})

export default router
