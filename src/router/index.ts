import Checkin from '@/pages/Checkin.vue'
import HomePage from '@/pages/HomePage.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import RegisterPage from '@/pages/auth/RegisterPage.vue'
import CartPage from '@/pages/main/CartPage.vue'
import ContactPage from '@/pages/main/ContactPage.vue'
import MenuPage from '@/pages/main/MenuPage.vue'
import TransactionPage from '@/pages/main/TransactionPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomePage,
      meta: { title: 'Home - Nusantara', requiresNavbar: true },
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginPage,
      meta: { title: 'Login - Nusantara', requiresNavbar: false },
    },
    {
      path: '/register',
      name: 'Register',
      component: RegisterPage,
      meta: { title: 'Register - Nusantara', requiresNavbar: false },
    },
    {
      path: '/menu',
      name: 'Menu-Utama',
      component: MenuPage,
      meta: { title: 'Menu Utama - Nusantara', requiresNavbar: true, requiresAuth: true },
    },
    {
      path: '/cart',
      name: 'Shopping-Cart',
      component: CartPage,
      meta: { title: 'Shopping Cart - Nusantara', requiresNavbar: true, requiresAuth: true },
    },
    {
      path: '/riwayat-pesanan',
      name: 'Riwayat-Pesanan',
      component: TransactionPage,
      meta: { title: 'Riwayat Pesanan - Nusantara', requiresNavbar: true, requiresAuth: true },
    },
    {
      path: '/contact',
      name: 'Kontak-Kami',
      component: ContactPage,
      meta: { title: 'Kontak Kami - Nusantara', requiresNavbar: true, requiresAuth: false },
    },
    {
      path: '/checkin/:table_number?',
      name: 'Checkin',
      component: Checkin,
    },
  ],
})

router.beforeEach((to, from, next) => {
  const defaultTitle = 'Nusantara'
  document.title = (to.meta.title as string) || defaultTitle
  const token = sessionStorage.getItem('AccessToken')
  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if (to.path === '/login' && token) {
    next('/')
  } else {
    next()
  }
})

export default router
