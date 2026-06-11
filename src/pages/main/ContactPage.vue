<script setup lang="ts">
import { contactInfo } from '@/libs/item.constant'
</script>

<template>
  <div class="reservation-page d-flex align-items-center justify-content-center">
    <div class="container py-5">
      <div class="row g-4 justify-content-center mb-5">
        <div v-for="(info, index) in contactInfo" :key="index" class="col-md-4">
          <div class="info-card-premium shadow-sm">
            <div class="icon-circle">
              <i :class="info.icon"></i>
            </div>
            <div class="info-content">
              <h5>{{ info.title }}</h5>
              <p>{{ info.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="reservation-container shadow-lg">
        <div class="row g-0">
          <div class="col-lg-7 p-4 p-md-5 bg-white">
            <div class="header-box mb-4">
              <h2 class="brand-title-sm">Reservasi <span>Meja Nusantara</span></h2>
              <div class="divider-gold"></div>
              <p class="text-muted mt-2">Pastikan tempat Anda tersedia untuk perjamuan istana.</p>
            </div>

            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-custom">Nama Lengkap</label>
                <input
                  type="text"
                  class="form-input-custom"
                  :placeholder="`Ndoro ${name || 'Raja Jawa'}`"
                />
              </div>
              <div class="col-md-6">
                <label class="form-label-custom">Nomor Telepon</label>
                <input type="text" class="form-input-custom" placeholder="+62 812..." />
              </div>
              <div class="col-md-6">
                <label class="form-label-custom">Tanggal Kunjungan</label>
                <input type="date" class="form-input-custom" />
              </div>
              <div class="col-md-6">
                <label class="form-label-custom">Jam</label>
                <input type="time" class="form-input-custom" />
              </div>
              <div class="col-12">
                <label class="form-label-custom">Catatan Khusus (Opsional)</label>
                <textarea
                  class="form-input-custom"
                  rows="3"
                  placeholder="Contoh: Meja dekat jendela, perayaan ulang tahun, dll."
                ></textarea>
              </div>
              <div class="col-12 mt-4">
                <button class="btn-nusantara-submit w-100">
                  <span>Amankan Jamuan Sekarang</span>
                </button>
              </div>
            </div>
          </div>

          <div class="col-lg-5 map-section">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.0426839358!2d106.9110!3d-6.1249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMDcnMjkuNiJTIDEwNsKwNTQnMzkuNiJF!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style="border: 0"
              loading="lazy"
            ></iframe>
            <div class="map-overlay">
              <p class="mb-0">
                <i class="fas fa-map-marker-alt me-2 text-danger"></i> Jl. Plumpang Semper No.34A,
                Jakarta Utara
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-4">
        <a href="#" @click.prevent="$router.back()" class="text-decoration-none text-brown fw-bold">
          <i class="fas fa-arrow-left me-2"></i> Kembali ke Menu
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600&display=swap');

.reservation-page {
  background-color: #fdfaf5;
  background-image: radial-gradient(#e7e2d8 1px, transparent 1px);
  background-size: 30px 30px; /* Pola titik halus agar tidak polos */
  min-height: 100vh;
  font-family: 'Plus Jakarta Sans', sans-serif;
  color: #3e2723;
}

/* Info Cards */
.info-card-premium {
  background: white;
  padding: 20px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  border: 1px solid #eee2d5;
  transition: all 0.3s ease;
}

.icon-circle {
  width: 50px;
  height: 50px;
  background: #fdfaf5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8d6e63;
  font-size: 1.3rem;
  border: 1px solid #eee2d5;
}

.info-card-premium h5 {
  font-family: 'Crimson Pro', serif;
  font-weight: 800;
  margin-bottom: 2px;
  font-size: 1rem;
}

.info-card-premium p {
  margin: 0;
  font-size: 0.8rem;
  color: #8d6e63;
}

/* Main Box */
.reservation-container {
  border-radius: 30px;
  overflow: hidden;
  background: white;
  border: 1px solid #eee2d5;
}

.brand-title {
  font-family: 'Crimson Pro', serif;
  font-weight: 700;
  font-size: 2.2rem;
  margin: 0;
}

.brand-title-sm span {
  color: #8d6e63;
  font-style: italic;
  font-weight: 400;
}

.divider-gold {
  width: 80px;
  height: 3px;
  background: #8d6e63;
  border-radius: 2px;
}

/* Form Styles */
.form-label-custom {
  font-size: 0.85rem;
  font-weight: 600;
  color: #5d4037;
  margin-bottom: 6px;
  display: block;
}

.form-input-custom {
  width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1.5px solid #eee2d5;
  background-color: #fdfdfd;
  font-size: 0.9rem;
  transition: 0.3s;
}

.form-input-custom:focus {
  outline: none;
  border-color: #3e2723;
  box-shadow: 0 0 0 4px rgba(62, 39, 35, 0.05);
}

/* Submit Button */
.btn-nusantara-submit {
  background: #3e2723;
  color: white;
  border: none;
  padding: 8px;
  border-radius: 15px;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: capitalize;
  transition: 0.3s;
}

.btn-nusantara-submit:hover {
  background: #5d4037;
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(62, 39, 35, 0.2);
}

/* Map */
.map-section {
  position: relative;
  min-height: 450px;
  filter: grayscale(0.2) contrast(1.1);
}

.map-overlay {
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.95);
  padding: 15px;
  border-radius: 15px;
  font-size: 0.85rem;
  font-weight: 600;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
}

.text-brown {
  color: #3e2723;
}

@media (max-width: 991px) {
  .map-section {
    min-height: 300px;
  }
}
</style>
