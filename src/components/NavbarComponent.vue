<script lang="ts" setup>
import { navInfo } from '@/libs/item.constant'
import { useNavbar } from '@/composables/useNavbar'

const { isLoggedIn, handleAuth, toggleMenu, totalItems, isMenuOpen } = useNavbar()
</script>

<template>
  <nav class="nusantara-nav">
    <div class="nav-content">
      <div class="brand" @click="toggleMenu">
        <div class="brand-wrapper">
          <img src="/images/logo-nusantara.png" alt="Logo" class="brand-logo" />
          <div class="brand-text">
            <span class="brand-name">Nusantara</span>
            <span class="brand-tagline">Jawa adalah kunci Nusantara</span>
          </div>
        </div>
      </div>

      <ul class="nav-menu" :class="{ 'menu-active': isMenuOpen }">
        <router-link
          v-for="item in navInfo"
          :to="item.to"
          class="item"
          :key="item.title"
          @click="isMenuOpen = false"
        >
          {{ item.title }}
        </router-link>
      </ul>

      <div class="nav-profile">
        <router-link class="cart-box" to="/cart">
          <span class="icon">🛒</span>
          <span class="count">{{ totalItems }}</span>
        </router-link>
        <button class="btn-account" @click="handleAuth()">
          {{ isLoggedIn ? 'Logout' : 'Login' }}
        </button>
      </div>
    </div>
  </nav>

  <div v-if="isMenuOpen" class="menu-overlay" @click="isMenuOpen = false"></div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap');

.nusantara-nav {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background-color: #fdfaf5;
  padding: 1rem 3rem;
  border-bottom: 1px solid #e7e2d8;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* --- Brand Section --- */
.brand-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
}

.brand-logo {
  height: 50px;
  width: auto;
  object-fit: contain;
}

.brand-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.brand-name {
  font-family: 'Crimson Pro', serif;
  font-weight: 700;
  font-size: 1.6rem;
  color: #3e2723;
  line-height: 1;
}

.brand-tagline {
  font-size: 0.6rem;
  color: #8d6e63;
  font-weight: 700;
  text-transform: capitalize;
  letter-spacing: 1.2px;
  margin-top: 4px;
}

/* --- Menu Section --- */
.nav-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.nav-menu .item {
  font-size: 0.9rem;
  font-weight: 700;
  color: #5d4037;
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;
  text-transform: capitalize;
  letter-spacing: 0.5px;
  text-decoration: none;
}

.nav-menu .item:hover {
  color: #3e2723;
}

.nav-menu .router-link-active {
  color: #3e2723;
}

.nav-menu .router-link-active::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: #3e2723;
}

/* --- Action Section --- */
.nav-profile {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.cart-box {
  position: relative;
  cursor: pointer;
  font-size: 1.2rem;
  text-decoration: none;
}

.cart-box .count {
  position: absolute;
  top: -8px;
  right: -10px;
  background: #3e2723;
  color: white;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 50%;
}

.btn-account {
  background: transparent;
  border: 1.5px solid #3e2723;
  color: #3e2723;
  padding: 6px 16px;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: 0.3s ease;
  border-radius: 10px;
}

.btn-account:hover {
  background: #3e2723;
  color: #fdfaf5;
}

/* --- Responsive & Hamburger Logic --- */
@media (max-width: 991px) {
  .nusantara-nav {
    padding: 0.8rem 1.2rem;
  }

  .brand {
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  /* Icon Hamburger */
  .brand::before {
    content: '☰';
    font-size: 1.3rem;
    margin-right: 10px;
    color: #3e2723;
    font-weight: bold;
  }

  /* Mengubah Nav Menu menjadi Sidebar yang Menarik */
  .nav-menu {
    position: fixed;
    top: 0;
    left: -100%;
    width: 240px;
    height: 100vh;
    background-color: #fdfaf5;
    flex-direction: column;
    padding: 30px 20px;
    gap: 1rem;
    transition: 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
    box-shadow: 10px 0 30px rgba(0, 0, 0, 0.1);
    z-index: 999;
  }

  /* --- INJEKSI LOGO VIA CSS --- */
  .nav-menu::before {
    content: '';
    display: block;
    width: 60px;
    height: 60px;
    background: url('/images/logo-nusantara.png') no-repeat center;
    background-size: contain;
    margin-bottom: 10px;
  }

  .nav-menu.menu-active {
    left: 0;
  }

  /* Link Item di Mobile */
  .nav-menu .item {
    font-size: 0.8rem;
    padding: 10px 12px;
    border-radius: 8px;
    color: #5d4037;
    transition: 0.3s;
  }

  .nav-menu .item:hover {
    background-color: #f1ede4;
  }

  /* Active Link di Mobile */
  .nav-menu .router-link-active {
    background-color: #3e2723;
    color: #fdfaf5 !important;
  }

  .nav-menu .router-link-active::after {
    display: none; /* Hilangkan garis bawah lama */
  }

  .brand-logo {
    height: 35px;
  }

  .brand-name {
    font-size: 1.2rem;
  }

  .brand-tagline {
    display: none;
  }

  .nav-profile {
    gap: 1rem;
  }

  .btn-account {
    padding: 5px 12px;
    font-size: 0.8rem;
  }

  .menu-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(3px); /* Tambah efek blur agar estetik */
    z-index: 998;
  }
}
</style>
