import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import About from '@/views/About.vue'
import User from '@/views/User.vue'
import Orders from '@/views/Orders.vue'
import Dashboard from '@/views/Dashboard.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/user', component: User },
  { path: '/orders', component: Orders },
  { path: '/dashboard', component: Dashboard }
]
export const router = createRouter({
  history: createWebHistory(),
  routes
})