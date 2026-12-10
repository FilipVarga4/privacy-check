import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import AuditChecklistView from '../views/AuditChecklistView.vue'
import TaskDetailView from '../views/TaskDetailView.vue'
import AddTaskView from '../views/AddTaskView.vue'
import EditTaskView from '../views/EditTaskView.vue'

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
    component: AuditChecklistView,
    meta: { title: 'Audit Checklist' },
  },
  {
    path: '/audit/:id',
    name: 'task-detail',
    component: TaskDetailView,
    meta: { title: 'Task Detail' },
  },
  {
    path: '/audit/:id/edit',
    name: 'edit-task',
    component: EditTaskView,
    meta: { title: 'Edit Custom Task' },
  },
  {
    path: '/add',
    name: 'add-task',
    component: AddTaskView,
    meta: { title: 'Add Custom Task' },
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
