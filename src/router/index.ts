
import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  {
    path: '/',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/about',
    component: () => import('@/views/About.vue')
  },
  {
    path: '/user',
    component: () => import('@/views/User.vue')
  },
  {
    path: '/orders',
    component: () => import('@/views/Orders.vue')
  },
  {
    path: '/dashboard',
    component: () => import( /* webpackPrefetch: true */ '@/views/Dashboard.vue')
  }
]
export const router = createRouter({
  history: createWebHistory(),
  routes
})
