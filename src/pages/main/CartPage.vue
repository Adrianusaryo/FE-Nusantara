<script setup lang="ts">
import { usePayment } from '@/composables/usePayment'
import { onMounted } from 'vue'

const {
  handleDecreaseItem,
  handleIncreaseItem,
  handlePayment,
  handleRemoveItem,
  totalPrice,
  allItems,
  initUserData,
  loadMidtransScript,
  email,
  name,
  notes,
  table_number,
} = usePayment()

onMounted(() => {
  initUserData()
  loadMidtransScript()
})
</script>

<template>
  <div class="cart-page pt-3 pb-5">
    <div class="container">
      <div class="header-section mb-3 px-2">
        <h1 class="brand-title mb-0 mt-2">Keranjang<span> Sajian Nusantara</span></h1>
        <p class="tagline-text">
          Tinjau rincian sajian Nusantara pilihan Anda guna menjamin keaslian rempah dan
          kesempurnaan hidangan saat disajikan.
        </p>

        <div class="divider"></div>
      </div>

      <div class="row g-4">
        <div class="col-lg-8">
          <div class="main-cart-card shadow-sm">
            <div
              class="py-3 px-4 border-bottom d-flex justify-content-between align-items-center bg-white rounded-top-24"
            >
              <h5 class="section-title-serif mb-0">Daftar Menu</h5>
              <RouterLink to="/menu" class="btn-add-more">
                <i class="fa-solid fa-plus me-1"></i> Tambah Menu
              </RouterLink>
            </div>

            <div class="cart-scroll-area p-4">
              <div v-if="allItems.length === 0" class="col-12 text-center py-5">
                <div class="empty-state">
                  <h3 class="empty-title">Keranjang Pesanan Masih Kosong</h3>
                  <p class="empty-desc text-muted">
                    Mari isi harimu dengan kelezatan rempah pilihan. <br />
                    Silakan jelajahi dan temukan autentisitas
                    <strong>Cita Rasa Nusantara</strong> di setiap hidangan kami.
                  </p>
                </div>
              </div>
              <div v-for="menu in allItems" :key="menu.id" class="cart-item-row">
                <div class="d-flex align-items-center">
                  <div class="img-wrapper me-3">
                    <img :src="menu.image" class="rounded-4 shadow-sm" alt="meal" />
                  </div>

                  <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-start">
                      <div class="menu-content-wrapper">
                        <h6 class="menu-name mb-0">{{ menu.food_name }}</h6>
                        <span class="menu-origin mb-1">{{ menu.food_origin }}</span>
                        <p class="menu-desc mb-1">
                          {{ menu.desc }}
                        </p>
                      </div>
                      <div class="text-end price-wrapper">
                        <div class="price-info">
                          Rp {{ (menu.price * menu.qty).toLocaleString('id-ID') }}
                        </div>
                      </div>
                    </div>

                    <div class="d-flex justify-content-between align-items-center">
                      <button class="btn-remove-lite" @click="handleRemoveItem(menu.id)">
                        <i class="fa-regular fa-trash-can me-1"></i> Hapus
                      </button>
                      <div class="stepper-mini">
                        <button class="btn-s" @click="handleDecreaseItem(menu.id, menu.qty)">
                          −
                        </button>
                        <span class="qty-s">{{ menu.qty }}</span>
                        <button class="btn-s" @click="handleIncreaseItem(menu.id, menu.qty)">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <hr class="item-hr" />
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="checkout-panel p-4 shadow-sm sticky-sidebar">
            <h5 class="section-title-serif mb-4">Informasi Meja</h5>
            <div class="form-compact mb-4">
              <input type="text" hidden v-model="email" />
              <div class="mb-3">
                <label class="label-tiny">Nama Pemesan</label>
                <input type="text" class="input-lock" readonly v-model="name" />
              </div>
              <div class="mb-3">
                <label class="label-tiny">Nomor Meja</label>
                <input type="number" class="input-lock" v-model="table_number" />
              </div>
              <div class="mb-3">
                <label class="label-tiny">Catatan (Tidak Wajib)</label>
                <textarea
                  class="input-lock"
                  v-model="notes"
                  placeholder="Contoh : Sambalnya dipisah ya"
                ></textarea>
              </div>
            </div>

            <div class="billing-details border-top pt-3 mb-4">
              <div class="d-flex justify-content-between align-items-center mt-2">
                <span class="final-price-small">Total Bayar</span>
                <span class="final-price-small">Rp {{ totalPrice.toLocaleString('id-ID') }}</span>
              </div>
            </div>

            <button class="btn-order-modern w-100" @click="handlePayment()">
              Konfirmasi Pesanan
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');

.cart-page {
  background-color: #fdfaf5;
  font-family: 'Plus Jakarta Sans', sans-serif;
  min-height: 100vh;
}

/* FIX: Area Scroll dengan Tinggi Terbatas */
.cart-scroll-area {
  max-height: 500px; /* Batasi tinggi list menu */
  overflow-y: auto; /* Aktifkan scroll vertikal */
  scrollbar-gutter: stable; /* Jaga agar layout tidak goyang saat scrollbar muncul */
}

/* Custom Scrollbar agar tidak merusak design Raja Jawa */
.cart-scroll-area::-webkit-scrollbar {
  width: 6px;
}
.cart-scroll-area::-webkit-scrollbar-track {
  background: #fdfaf5;
}
.cart-scroll-area::-webkit-scrollbar-thumb {
  background: #e0dcd5;
  border-radius: 10px;
}
.cart-scroll-area::-webkit-scrollbar-thumb:hover {
  background: #8d6e63;
}

.sticky-sidebar {
  position: sticky;
  top: 100px;
  z-index: 10;
}

/* Header & Cards */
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

.main-cart-card {
  background: white;
  border-radius: 24px;
  border: 1px solid rgba(141, 110, 99, 0.08);
}
.rounded-top-24 {
  border-radius: 24px 24px 0 0 !important;
}

.checkout-panel {
  background: white;
  border-radius: 24px;
  border: 1px solid rgba(141, 110, 99, 0.08);
}

.section-title-serif {
  font-family: 'Crimson Pro', serif;
  font-weight: 600;
  color: #3e2723;
  font-size: 1.5rem;
}

/* Items Design */
.img-wrapper {
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}
.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.menu-content-wrapper {
  flex: 1;
  min-width: 0;
  margin-right: 15px;
}

/* Kontainer Harga */
.price-wrapper {
  flex-shrink: 0;
  text-align: right;
  min-width: 100px;
}

.menu-name {
  font-family: 'Crimson Pro', serif;
  font-size: 1.2rem;
  color: #3e2723;
  font-weight: 600;
}

.menu-desc {
  font-size: 0.75rem;
  color: #3e2723;
  font-weight: 400;
}

.menu-origin {
  font-size: 0.7rem;
  color: #8d6e63;
  text-transform: capitalize;
  font-weight: 700;
}
.price-info {
  font-weight: 600;
  color: #3e2723;
  font-size: 0.8rem;
}

/* Buttons & Stepper (Proporsional) */
.stepper-mini {
  background: #fdfaf5;
  border-radius: 10px;
  padding: 2px;
  border: 1px solid #efebe9;
  display: flex;
  align-items: center;
}
.btn-s {
  width: 26px;
  height: 26px;
  border: none;
  background: white;
  border-radius: 6px;
  font-weight: bold;
  font-size: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}
.qty-s {
  font-weight: 600;
  color: #3e2723;
  font-size: 0.7rem;
  padding: 0 8px;
}

.btn-order-modern {
  background: #3e2723;
  color: white;
  border: none;
  padding: 8px;
  border-radius: 15px;
  font-weight: 600;
  font-size: 0.8rem;
  transition: 0.3s;
}
.btn-order-modern:hover {
  background: #5d4037;
}

.final-price-small {
  font-size: 0.9rem;
  font-weight: 500;
  color: #3e2723;
}
.btn-remove-lite {
  white-space: nowrap;
  background: white;
  border-radius: 50px;
  border: 1.5px solid #e7e2d8;
  color: #8d6e63;
  padding: 4px 12px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: capitalize;
}
.btn-remove-lite:hover {
  color: #dc3545;
  border: 1.5px solid #dc3545;
}

.item-hr {
  border-color: #f1f1f1;
  margin: 1rem 0;
}

/* Input Styles */
.label-tiny {
  font-size: 0.8rem;
  font-weight: 500;
  color: #8d6e63;
  margin-bottom: 5px;
  display: block;
}
.input-lock {
  background: #fdfaf5;
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 8px 15px;
  font-weight: 600;
  font-size: 0.85rem;
  color: #3e2723;
  width: 100%;
}
.select-clean {
  width: 100%;
  border: 1px solid #f1ece4;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 0.85rem;
}
.btn-add-more {
  text-decoration: none;
  font-size: 0.75rem;
  font-weight: 700;
  color: #8d6e63;
  padding: 5px 12px;
  background: #fdfaf5;
  border-radius: 8px;
}

/* Empty State */
.empty-title {
  font-family: 'Crimson Pro', serif;
  font-weight: 700;
  font-size: 1.4rem;
  color: #8d6e63;
}
.empty-desc {
  font-size: 0.8rem;
  font-style: italic;
}

/* Sweet Alert */
/* Warna garis waktu (timer bar) */
.swal2-timer-progress-bar {
  background: #8d6e63 !important;
}

/* Border radius popup agar serasi dengan card */
.swal-popup-nusantara {
  border-radius: 32px !important;
  border: 1px solid #efeae2 !important;
}

.swal-title-nusantara {
  font-family: 'Crimson Pro', serif !important;
  color: #3e2723 !important;
  font-weight: 800 !important;
  margin-top: 10px !important;
}

.swal-text-nusantara {
  font-family: 'Plus Jakarta Sans', sans-serif !important;
  color: #8d6e63 !important;
  font-size: 0.95rem !important;
}
</style>
