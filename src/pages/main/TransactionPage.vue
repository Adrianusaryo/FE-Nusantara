<script setup lang="ts">
import transactionServices from '@/services/transaction'
import { onMounted, ref } from 'vue'
import environment from '@/config/environment'
import type { ITransaction } from '@/types/Transaction'
import Swal from 'sweetalert2'
import { steps } from '@/libs/item.constant'

const url = environment.STORAGE_URL
const transaction = ref<ITransaction[]>([])
const currentStatus = ref('confirmed')
const username = sessionStorage.getItem('Username')
const isLoading = ref(false)

const getTransaction = async () => {
  try {
    isLoading.value = true
    const response = await transactionServices.showTransaction()
    const apiData = response.data.data

    if (apiData) {
      transaction.value = [apiData]
      currentStatus.value = apiData.status
    }
    console.log(transaction)
  } catch (error: any) {
    console.error('Gagal menjemput titah:', error)
  } finally {
    isLoading.value = false
  }
}

const handleConfirm = async () => {
  try {
    const transactionId = transaction.value[0]!.id
    await transactionServices.updateTransactionStatus(transactionId)
    currentStatus.value = 'finished'
    transaction.value = []
    Swal.fire({
      title: 'Pesanan Selesai',
      text: 'Terimakasih atas pemesanannya, silhakan datang kembali.',
      icon: 'success',
      iconColor: '#8d6e63',
      background: '#fdfaf5',
      timer: 2500,
      timerProgressBar: true,
      customClass: {
        title: 'swal-title-nusantara',
        htmlContainer: 'swal-text-nusantara',
        popup: 'swal-popup-nusantara',
      },
    })
  } catch (error) {}
}

onMounted(async () => {
  await getTransaction()
})

const getStepIndex = (status: string) => steps.findIndex((s) => s.name === status)
</script>

<template>
  <div class="summary-page pt-4 pb-5">
    <div class="container">
      <div class="text-center mb-5 animate-fade-in">
        <h1 class="brand-title mt-2 mb-0">Karsa <span>Nusantara</span></h1>
        <p class="tagline-text">
          “Menghidangkan sejarah dalam setiap rasa. Layanan istimewa, persembahan setia untuk Raja
          Jawa.”
        </p>
      </div>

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
      <div
        v-else-if="transaction.length === 0 || currentStatus === 'finish'"
        class="col-12 text-center animate-fade-in"
      >
        <div class="empty-state-simple p-5 shadow-sm">
          <h3 class="section-title-serif-large">Meja Perjamuan Menanti Titah</h3>
          <p class="empty-desc-simple text-muted mt-3">
            Mari isi hari Anda dengan kelezatan rempah pilihan. <br />
            Silakan jelajahi dan temukan autentisitas
            <strong style="color: #8d6e63">Cita Rasa Nusantara</strong> di setiap hidangan kami.
          </p>
          <div class="divider-center-gold mt-4"></div>
        </div>
      </div>
      <div v-else class="row g-4 justify-content-center animate-fade-in">
        <div class="col-lg-5">
          <div class="status-card shadow-sm h-50 d-flex flex-column">
            <div class="py-3 px-4 border-bottom bg-light-soft">
              <h5 class="section-title-serif text-center mb-0">Status Sajian Nusantara</h5>
            </div>

            <div class="status-scroll-area">
              <div class="vertical-steps pt-4 px-4">
                <div
                  v-for="(step, index) in steps"
                  :key="step.name"
                  class="step-row"
                  :class="{
                    completed: index < getStepIndex(currentStatus),
                    active: index === getStepIndex(currentStatus),
                  }"
                >
                  <div class="step-line-wrapper">
                    <div class="step-dot">
                      <i v-if="index < getStepIndex(currentStatus)" class="fa-solid fa-check"></i>
                      <div v-if="index === getStepIndex(currentStatus)" class="pulse-ring"></div>
                    </div>
                    <div v-if="index < steps.length - 1" class="step-line-connect"></div>
                  </div>
                  <div class="step-content">
                    <h6 class="step-title mb-0">{{ step.label }}</h6>
                    <p class="step-desc">{{ step.desc }}</p>
                  </div>
                </div>
              </div>
              <div class="item-meta-line mt-0 mb-4"></div>
              <div v-if="currentStatus === 'ready'" class="d-flex justify-content-center mb-4">
                <button class="btn-order-modern w-75" @click="handleConfirm()">
                  Konfirmasi Pesanan Selesai
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-7">
          <div class="detail-card shadow-sm h-100 d-flex flex-column">
            <div
              class="py-3 px-4 border-bottom d-flex justify-content-center align-items-center bg-light-soft"
            >
              <h5 class="section-title-serif mb-0">Rampah Sajian Nusantara</h5>
            </div>

            <div class="item-list-scroll px-4 pt-4 flex-grow-1">
              <div
                v-for="item in transaction[0]?.transaction_details"
                :key="item.menu_id"
                class="item-row-premium d-flex mb-4"
              >
                <div class="item-img-wrapper">
                  <img :src="url + item.menu?.image" class="item-img" alt="food" />
                  <div class="item-qty-badge">{{ item.quantity }}</div>
                </div>
                <div class="ms-3 flex-grow-1">
                  <div class="d-flex justify-content-between align-items-start gap-3">
                    <div class="flex-grow-1" style="min-width: 0">
                      <div class="d-flex align-items-center flex-wrap gap-2">
                        <span class="item-name" style="word-break: break-word">{{
                          item.menu?.food_name
                        }}</span>
                        <span class="region-pill">{{
                          item.menu?.food_origin?.region || 'Nusantara'
                        }}</span>
                      </div>
                      <p class="item-desc-short mt-1 mb-0">{{ item.menu?.description }}</p>
                    </div>

                    <div class="item-price text-end" style="min-width: 120px; white-space: nowrap">
                      Rp {{ Number(item.price * item.quantity).toLocaleString('id-ID') }}
                    </div>
                  </div>
                  <div class="item-meta-line mt-2"></div>
                </div>
              </div>
            </div>

            <div class="total-box-final p-3">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <span class="total-label">Total Pembayaran</span>
                  <div class="decoration-line"></div>
                </div>
                <div class="text-end">
                  <h2 class="final-total-value mb-0">
                    <span class="currency">Rp</span
                    >{{ Number(transaction[0]?.total).toLocaleString('id-ID') }}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,700;1,600&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');

.summary-page {
  background-color: #fcfbf7;
  font-family: 'Plus Jakarta Sans', sans-serif;
  min-height: 100vh;
  color: #3e2723;
}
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

/* Empty State Sederhana */
.empty-state-simple {
  background: white;
  border: 1px dashed #d7ccc8;
  border-radius: 40px;
}
.section-title-serif-large {
  font-family: 'Crimson Pro', serif;
  font-weight: 700;
  color: #8d6e63;
  font-size: 1.4rem;
}
.empty-desc-simple {
  font-style: italic;
  font-size: 0.8rem;
}
.divider-center-gold {
  width: 60px;
  height: 2px;
  background: #d7ccc8;
  margin: 0 auto;
  opacity: 0.6;
}

/* Cards */
.status-card,
.detail-card {
  background: white;
  border-radius: 28px;
  border: 1px solid #efeae2;
  overflow: hidden;
}
.section-title-serif {
  font-family: 'Crimson Pro', serif;
  font-style: italic;
  font-weight: 600;
  color: #3e2723;
  font-size: 1.3rem;
}
.bg-light-soft {
  background-color: #fafafa;
}

/* Timeline */
.step-row {
  display: flex;
  gap: 20px;
  padding-bottom: 20px;
  position: relative;
}
.step-dot {
  width: 32px;
  height: 32px;
  background: #f8f5f2;
  border: 1px solid #efeae2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  color: #d7ccc8;
  position: relative;
}
.step-line-connect {
  width: 2px;
  background: #efeae2;
  position: absolute;
  top: 32px;
  bottom: 0;
  z-index: 1;
  left: 15px;
}
.step-row.completed .step-dot {
  background: #8d6e63;
  color: white;
  border-color: #8d6e63;
}
.step-row.active .step-dot {
  background: #3e2723;
  color: white;
  border-color: #3e2723;
}
.step-title {
  font-size: 0.8rem;
  color: #d7ccc8;
  font-weight: 700;
}
.step-row.active .step-title {
  color: #3e2723;
}
.step-desc {
  font-size: 0.7rem;
  color: #bdbdbd;
  margin: 0;
}
.step-row.active .step-desc {
  color: #8d6e63;
}

.status-scroll-area {
  max-height: 400px; /* Sesuaikan tinggi maksimal yang diinginkan */
  overflow-y: auto;
  scrollbar-width: thin; /* Untuk Firefox agar scrollbar tidak terlalu tebal */
}

/* Opsional: Mempercantik tampilan scrollbar untuk Chrome/Safari */
.status-scroll-area::-webkit-scrollbar {
  width: 4px;
}

.status-scroll-area::-webkit-scrollbar-thumb {
  background-color: #d7ccc8;
  border-radius: 10px;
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

/* Item List */
.item-list-scroll {
  max-height: 500px;
  overflow-y: auto;
}
.item-img-wrapper {
  position: relative;
  width: 85px;
  height: 85px;
  flex-shrink: 0;
}
.item-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 18px;
  border: 1px solid #efeae2;
}
.item-qty-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #8d6e63;
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-size: 0.75rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
}
.item-name {
  font-weight: 700;
  color: #3e2723;
  font-size: 0.7rem;
}
.region-pill {
  font-size: 0.6rem;
  background: #efebe9;
  color: #8d6e63;
  padding: 2px 10px;
  border-radius: 50px;
  font-weight: 700;
  text-transform: capitalize;
  border: 1px solid #d7ccc8;
}
.item-desc-short {
  font-size: 0.6rem;
  color: #8d8d8d;
  line-height: 1.4;
}
.item-price {
  font-weight: 700;
  color: #3e2723;
  font-size: 0.7rem;
}
.item-meta-line {
  width: 100%;
  height: 1px;
  border-bottom: 1px dashed #efeae2;
  margin-top: 15px;
}

/* Total Box */
.total-box-final {
  background: #fdfaf5;
  border-top: 2px solid #efeae2;
  margin-top: auto;
}
.total-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: #8d6e63;
  letter-spacing: 1px;
}
.final-total-value {
  font-size: 0.8rem;
  font-weight: 700;
  color: #3e2723;
}
.decoration-line {
  width: 50px;
  height: 3px;
  background: #8d6e63;
  margin-top: 5px;
  border-radius: 5px;
}

/* Misc */
.order-id-tag {
  background: #3e2723;
  color: #fff;
  padding: 6px 15px;
  border-radius: 12px;
  font-weight: 800;
  font-size: 0.9rem;
}
.ready-alert-premium {
  background: #3e2723;
  color: white;
  padding: 18px;
  border-radius: 22px;
}
.pulse-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 4px solid #3e2723;
  animation: pulse 1.5s infinite;
}
@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}

.text-brown {
  color: #8d6e63 !important;
}
.border-top-dashed {
  border-top: 1px dashed #efeae2;
}

/* Loading Animation */

/* Container Utama */
.loading-nusantara {
  min-height: 400px;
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
</style>
