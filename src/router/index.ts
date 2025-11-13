import HomePage from '@/pages/HomePage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomePage,
      meta: { title: 'Home | Food Ordering', layout: 'default' },
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginPage,
      meta: { title: 'Login | Food Ordering', layout: 'none' },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const defaultTitle = 'Food Ordering'
  document.title = (to.meta.title as string) || defaultTitle
  next()
})

export default router
