import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/pages/Dashboard.vue'
import Admins from '@/pages/Admins.vue'
import Customers from '@/pages/Customers.vue'
import Products from '@/pages/Products.vue'
import Settings from '@/pages/Settings.vue'

const routes = [
  { path: '/', name: 'dashboard', component: Dashboard, meta: { title: 'Dashboard' } },
  { path: '/admins', name: 'admins', component: Admins, meta: { title: 'Admins' } },
  { path: '/customers', name: 'customers', component: Customers, meta: { title: 'Customers' } },
  { path: '/products', name: 'products', component: Products, meta: { title: 'Products' } },
  { path: '/settings', name: 'settings', component: Settings, meta: { title: 'Settings' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.afterEach((to) => {
  if (to.meta?.title) document.title = `${to.meta.title} – Admin Console`
})

export default router
