<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<script setup lang="ts">
import { onMounted } from 'vue'
import { useMenu } from '@/composables/useMenu'
import { useCart } from '@/composables/useCart'
import { usePagination } from '@/composables/usePagination'

const { activeTab, searchQuery, regions, isLoading, getMenus, filteredMenus, formatPrice } =
  useMenu()
const { toastMessage, addToCart, initToast, toastE1 } = useCart()
const { totalPages, currentPage, paginatedMenus, scroll, scrollContainer } = usePagination(
  filteredMenus,
  activeTab,
  searchQuery,
)
const username = sessionStorage.getItem('Username')

onMounted(async () => {
  console.log('Halaman Dirender')
  await getMenus()
  initToast()
})
</script>

<template>
  <div class="menu-page">
    <div class="container pt-4 pb-5">
      <div class="header-content text-center mb-3">
        <h1 class="brand-title mb-0 mt-2">Masakan <span>Warisan Nusantara</span></h1>
        <p class="tagline-text">
          “Menghidangkan sejarah dalam setiap rasa. Layanan istimewa, persembahan setia untuk Raja
          Jawa.”
        </p>
        <div class="search-container mt-4">
          <div class="search-box">
            <i class="fas fa-search"></i>
            <input
              type="text"
              v-model="searchQuery"
              :placeholder="`Cari hidangan favorit Anda, ${username}...`"
            />
            <span v-if="filteredMenus.length > 0" class="results-count">
              {{ filteredMenus.length }} Menu
            </span>
          </div>
        </div>
      </div>

      <Transition name="fade-java" mode="out-in">
        <div
          v-if="isLoading"
          key="loading"
          class="col-12 d-flex flex-column align-items-center justify-content-center py-5 loading-nusantara"
        >
          <div class="loader-wrapper mb-4">
            <div class="loader-glow"></div>
            <div class="custom-loader">
              <div class="circle"></div>
              <div class="circle"></div>
              <div class="circle"></div>
            </div>
          </div>

          <div class="text-reveal">
            <h4 class="loading-text">Meracik Warisan Kuliner</h4>
            <div class="loading-bar"></div>
            <p class="loading-sub">
              Menyiapkan hidangan terbaik untuk Anda, <span>{{ username }}...</span>
            </p>
          </div>
        </div>
        <div v-else-if="paginatedMenus.length === 0" class="col-12 text-center py-5">
          <div class="empty-state">
            <img src="https://cdn-icons-png.flaticon.com/512/5058/5058432.png" alt="not found" />
            <h3>Menu Tidak Ditemukan</h3>
            <p>Coba gunakan kata kunci lain atau pilih kategori berbeda.</p>
          </div>
        </div>
        <div v-else class="tabs-navigation mb-4">
          <button class="nav-arrow left" @click="scroll('left')">
            <i class="fas fa-chevron-left"></i>
          </button>
          <div class="tabs-viewport" ref="scrollContainer">
            <div class="tabs-list">
              <button
                v-for="(region, index) in regions"
                :key="index"
                class="tab-pill"
                :class="{ active: activeTab === index }"
                @click="activeTab = index"
              >
                {{ region }}
              </button>
            </div>
          </div>
          <button class="nav-arrow right" @click="scroll('right')">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </Transition>

      <div class="row g-4">
        <div v-for="menu in paginatedMenus" :key="menu.id" class="col-12 col-md-6 col-lg-3">
          <div class="product-card">
            <div class="image-area">
              <img :src="menu.image" :alt="menu.food_name" />
              <div class="overlay-tag">{{ menu.region }}</div>
            </div>
            <div class="info-area">
              <h5 class="menu-title">{{ menu.food_name }}</h5>
              <p class="menu-description">{{ menu.description }}</p>
              <div class="action-footer">
                <div class="price-tag"><small>Rp</small> {{ formatPrice(menu.price) }}</div>
                <button class="add-cart-btn" @click="addToCart(menu)">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="totalPages > 1" class="pagination-area mt-5">
        <button class="page-btn nav-btn" :disabled="currentPage === 1" @click="currentPage--">
          <i class="fas fa-chevron-left"></i>
        </button>

        <div class="page-numbers">
          <button
            v-for="page in totalPages"
            :key="page"
            class="page-btn"
            :class="{ active: currentPage === page }"
            @click="currentPage = page"
          >
            {{ page }}
          </button>
        </div>

        <button
          class="page-btn nav-btn"
          :disabled="currentPage === totalPages"
          @click="currentPage++"
        >
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  </div>
  <div class="toast-container position-fixed bottom-0 end-0 p-3">
    <div
      ref="toastE1"
      class="toast align-items-center text-white bg-dark border-0"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div class="d-flex">
        <div class="toast-body">
          <i class="fa-solid fa-circle-check me-2"></i>
          {{ toastMessage }}
        </div>
        <button
          type="button"
          class="btn-close btn-close-white me-2 m-auto"
          data-bs-dismiss="toast"
          aria-label="Close"
        ></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.menu-page {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background-color: #fdfaf5;
  min-height: 100vh;
  color: #3e2723;
}

/* Header & Search */
.brand-title {
  font-family: 'Crimson Pro', serif;
  font-size: 2.2rem;
  font-weight: 500;
}
.brand-title span {
  font-style: italic;
}

.tagline-text {
  font-family: 'Crimson Pro', serif;
  font-size: 1rem;
  color: #8d6e63;
  font-style: italic;
}

.search-container {
  max-width: 500px;
  margin: 0 auto;
}
.search-box {
  background: white;
  display: flex;
  align-items: center;
  padding: 4px 18px;
  border-radius: 50px;
  box-shadow: 0 10px 30px rgba(62, 39, 35, 0.08);
  border: 1px solid #e7e2d8;
}
.search-box i {
  color: #8d6e63;
  font-size: 0.8rem;
}
.search-box input {
  border: none;
  width: 100%;
  padding: 8px 15px;
  font-weight: 500;
  font-size: 0.8rem;
  outline: none;
}
.results-count {
  font-size: 0.8rem;
  font-weight: 600;
  color: #bcaaa4;
  white-space: nowrap;
}

/* Tabs Navigation */
.tabs-navigation {
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
}
.tabs-viewport {
  overflow-x: auto;
  scrollbar-width: none;
  scroll-behavior: smooth;
  width: 100%;
}
.tabs-viewport::-webkit-scrollbar {
  display: none;
}
.tabs-list {
  display: flex;
  gap: 12px;
  padding: 10px 0;
}

.tab-pill {
  white-space: nowrap;
  padding: 8px 16px;
  border-radius: 50px;
  border: 1.5px solid #e7e2d8;
  background: white;
  color: #8d6e63;
  font-weight: 600;
  font-size: 0.8rem;
  transition: 0.3s;
}
.tab-pill.active {
  background: #3e2723;
  color: white;
  border-color: #3e2723;
  /* box-shadow: 0 8px 15px rgba(62, 39, 35, 0.2); */
}

.nav-arrow {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  border: 1.5px solid #e7e2d8;
  background: white;
  font-weight: 500;
  color: #8d6e63;
  transition: 0.3s;
}
.nav-arrow:hover {
  border-color: #3e2723;
  color: #3e2723;
}

/* Product Card */
.product-card {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(62, 39, 35, 0.04);
  transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  height: 100%;
  display: flex;
  flex-direction: column;
}
.product-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(62, 39, 35, 0.1);
}

.image-area {
  position: relative;
  height: 180px;
  overflow: hidden;
}
.image-area img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.overlay-tag {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: rgba(255, 255, 255, 0.95);
  padding: 4px 14px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: capitalize;
}

.info-area {
  padding: 20px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}
.menu-title {
  font-family: 'Crimson Pro', serif;
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 8px;
}
.menu-description {
  font-size: 0.85rem;
  color: #8d6e63;
  line-height: 1.5;
  margin-bottom: 20px;
}

.action-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}
.price-tag {
  font-weight: 600;
  font-size: 1rem;
}
.price-tag small {
  font-size: 0.7rem;
  color: #8d6e63;
}

.add-cart-btn {
  background: #3e2723;
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  transition: 0.3s;
}
.add-cart-btn:hover {
  background: #5d4037;
}

/* Pagination */
.pagination-area {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
}
.page-numbers {
  display: flex;
  gap: 8px;
}

.page-btn {
  min-width: 35px;
  height: 35px;
  border-radius: 50%;
  border: 1.5px solid #e7e2d8;
  background: white;
  font-weight: 500;
  color: #8d6e63;
  transition: 0.3s;
}
.page-btn.active {
  background: #3e2723;
  color: white;
  border-color: #3e2723;
}
.page-btn:disabled {
  opacity: 0.3;
}

.page-btn:hover:not(:disabled):not(.active) {
  border-color: #3e2723;
  color: #3e2723;
}

/* Empty State */
.empty-state img {
  width: 120px;
  opacity: 0.5;
  margin-bottom: 20px;
}
.empty-state h3 {
  font-family: 'Crimson Pro', serif;
  font-weight: 700;
}
.empty-state p {
  color: #8d6e63;
}

/* Toast */
.toast {
  background-color: #3e2723 !important;
  border-radius: 12px;
  font-family: 'Plus Jakarta Sans', sans-serif;
}
.toast-body {
  font-size: 0.7rem;
  font-weight: 500;
}

.btn-close {
  font-size: 0.6rem;
}

/* Loading Animation */

/* Container Utama */
.loading-nusantara {
  min-height: 450px;
  perspective: 1000px;
}

/* Animasi Loader Wrapper */
.loader-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.loader-glow {
  position: absolute;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(141, 110, 99, 0.2) 0%, rgba(253, 250, 245, 0) 70%);
  border-radius: 50%;
  animation: pulse-glow 2s infinite ease-in-out;
}

.custom-loader {
  display: flex;
  gap: 15px;
  z-index: 2;
}

.custom-loader .circle {
  width: 18px;
  height: 18px;
  background: #3e2723; /* Cokelat Tua Nusantara */
  border-radius: 50%;
  box-shadow: 0 4px 10px rgba(62, 39, 35, 0.2);
  animation: wave-jawa 1.2s infinite ease-in-out;
}

/* Jeda animasi tiap titik */
.custom-loader .circle:nth-child(2) {
  animation-delay: 0.2s;
  background: #5d4037;
}
.custom-loader .circle:nth-child(3) {
  animation-delay: 0.4s;
  background: #8d6e63;
}

/* Teks dan Bar */
.text-reveal {
  text-align: center;
  animation: fade-up 0.8s ease-out;
}

.loading-text {
  font-family: 'Crimson Pro', serif;
  color: #3e2723;
  font-weight: 700;
  font-size: 1.8rem;
  margin-bottom: 10px;
  letter-spacing: 2px;
  text-transform: capitalize;
}

.loading-bar {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #8d6e63, transparent);
  margin: 0 auto 15px;
  animation: expand-bar 1.5s infinite ease-in-out;
}

.loading-sub {
  color: #8d6e63;
  font-size: 1rem;
  letter-spacing: 0.5px;
}

.loading-sub span {
  font-weight: 700;
  color: #3e2723;
}

/* KEYFRAMES ANIMASI */
@keyframes wave-jawa {
  0%,
  100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-20px) scale(1.2);
    filter: brightness(1.2);
  }
}

@keyframes pulse-glow {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.5);
    opacity: 1;
  }
}

@keyframes expand-bar {
  0%,
  100% {
    width: 40px;
    opacity: 0.3;
  }
  50% {
    width: 120px;
    opacity: 1;
  }
}

@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .nav-arrow {
    display: none;
  }
  .brand-title {
    font-size: 2rem;
  }
}
</style>
