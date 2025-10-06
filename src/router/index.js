import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Dashboard from '@/pages/Dashboard.vue'
import Admins from '@/pages/Admins.vue'
import Customers from '@/pages/Customers.vue'
import Products from '@/pages/Products.vue'
import Orders from '@/pages/Orders.vue'
import Settings from '@/pages/Settings.vue'
import Login from '@/pages/Login.vue'
import Register from '@/pages/Register.vue'
import ForgotPassword from '@/pages/ForgotPassword.vue'
import ResetPassword from '@/pages/ResetPassword.vue'

const routes = [
  // Public routes
  { 
    path: '/login', 
    name: 'login', 
    component: Login, 
    meta: { title: 'Sign In', requiresGuest: true } 
  },
  { 
    path: '/register', 
    name: 'register', 
    component: Register, 
    meta: { title: 'Create Account', requiresGuest: true } 
  },
  { 
    path: '/forgot-password', 
    name: 'forgot-password', 
    component: ForgotPassword, 
    meta: { title: 'Forgot Password', requiresGuest: true } 
  },
  { 
    path: '/reset-password', 
    name: 'reset-password', 
    component: ResetPassword, 
    meta: { title: 'Reset Password', requiresGuest: true } 
  },
  
  // Protected routes
  { 
    path: '/', 
    name: 'dashboard', 
    component: Dashboard, 
    meta: { title: 'Dashboard', requiresAuth: true } 
  },
  { 
    path: '/admins', 
    name: 'admins', 
    component: Admins, 
    meta: { title: 'Admins', requiresAuth: true } 
  },
  { 
    path: '/customers', 
    name: 'customers', 
    component: Customers, 
    meta: { title: 'Customers', requiresAuth: true } 
  },
  { 
    path: '/products', 
    name: 'products', 
    component: Products, 
    meta: { title: 'Products', requiresAuth: true } 
  },
  { 
    path: '/orders', 
    name: 'orders', 
    component: Orders, 
    meta: { title: 'Orders', requiresAuth: true } 
  },
  { 
    path: '/settings', 
    name: 'settings', 
    component: Settings, 
    meta: { title: 'Settings', requiresAuth: true } 
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Initialize auth state if needed
  if (!authStore.user && authStore.token) {
    await authStore.initializeAuth()
  }
  
  const isAuthenticated = authStore.isAuthenticated
  
  // Check if route requires authentication
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
    return
  }
  
  // Check if route requires guest (not authenticated)
  if (to.meta.requiresGuest && isAuthenticated) {
    next({ name: 'dashboard' })
    return
  }
  
  next()
})

router.afterEach((to) => {
  if (to.meta?.title) document.title = `${to.meta.title} – Admin Console`
})

export default router

