<script setup lang="ts">
import { nusantaraInfo, tribalCultures } from '@/libs/item.constant'
</script>

<template>
  <div class="heritage-simple">
    <header class="hero container">
      <div class="row align-items-center">
        <div class="col-lg-7">
          <span class="label">Est. 1945 — Warisan Nusantara</span>
          <h1 class="title">Cita Rasa <br />Ibu Pertiwi.</h1>
          <p class="tagline">“Jawa adalah kunci Nusantara”</p>
          <p class="desc">
            Menyajikan kemurnian resep tradisional yang dijaga lintas generasi. Sepenuhnya dari
            hasil bumi pilihan.
          </p>
          <div class="btn-layout">
            <router-link to="/menu" class="btn-primary">Jelajahi Nusantara</router-link>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="img-frame">
            <img src="/images/banner.jpg" alt="Sajian Utama" />
          </div>
        </div>
      </div>
    </header>

    <section class="tribal container mt-2">
      <div class="row border-top border-bottom py-3 py-lg-5">
        <h4 class="text-center section-title mb-4">Menu Favorit Nusantara</h4>
        <div class="col-md-4 item" v-for="item in tribalCultures" :key="item.tribe">
          <div class="item-img-wrapper mb-4">
            <img :src="item.image" :alt="item.signature" class="item-img" />
          </div>
          <span class="item-tribe">{{ item.tribe }}</span>
          <h3 class="item-signature">{{ item.signature }}</h3>
          <p class="item-desc">{{ item.desc }}</p>
        </div>
      </div>
    </section>

    <section class="about-nusantara container mt-0 mb-0 py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8 text-center">
          <span class="item-tribe text-secondary">{{ nusantaraInfo.subtitle }}</span>
          <h2 class="section-title">{{ nusantaraInfo.title }}</h2>
          <div class="divider"></div>
          <p class="nusantara-text">{{ nusantaraInfo.content }}</p>
          <div class="nusantara-stats row mt-lg-4">
            <div class="col-4">
              <span class="stat-num">17k+</span>
              <span class="stat-label">Pulau</span>
            </div>
            <div class="col-4">
              <span class="stat-num">1.3k+</span>
              <span class="stat-label">Suku Bangsa</span>
            </div>
            <div class="col-4">
              <span class="stat-num">700+</span>
              <span class="stat-label">Bahasa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;700&family=Inter:wght@400;600&display=swap');

.heritage-simple {
  background-color: #f9f7f2;
  color: #2b2621;
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

/* --- Hero --- */
.hero {
  padding: 80px 0;
}
.label {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #8a7b6a;
}
.title {
  font-family: 'Crimson Pro', serif;
  font-size: 4.5rem;
  font-weight: 700;
  line-height: 1;
  margin: 10px 0;
}
.tagline {
  font-family: 'Crimson Pro', serif;
  font-style: italic;
  font-size: 1.5rem;
  color: #5a4d41;
  margin-bottom: 20px;
}
.desc {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #5a4d41;
  max-width: 450px;
  margin-bottom: 30px;
}
.btn-primary {
  background: #2b2621;
  color: white;
  border: none;
  padding: 15px 30px;
  font-weight: 600;
  transition: 0.3s;
  border-radius: 10px;
  text-decoration: none;
}
.btn-primary:hover {
  background: #463f38;
}
.img-frame img {
  width: 100%;
  border-radius: 20px;
  height: 450px;
  object-fit: cover;
  box-shadow: 20px 20px 0px #e7e2d8;
}

/* --- Tribal Items --- */
.item {
  padding: 20px 30px;
  transition: 0.3s;
}
.item-img-wrapper {
  width: 100%;
  height: 240px;
  overflow: hidden;
  border-radius: 15px;
  background-color: #e7e2d8; /* Loader sederhana sebelum gambar muncul */
}
.item-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}
.item:hover .item-img {
  transform: scale(1.1);
}
.item-tribe {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: capitalize;
  color: #8a7b6a;
  display: block;
  margin-bottom: 6px;
}
.item-signature {
  font-family: 'Crimson Pro', serif;
  font-weight: 700;
  font-size: 1.6rem;
  margin-bottom: 8px;
}
.item-desc {
  font-size: 0.95rem;
  color: #5a4d41;
  line-height: 1.5;
}

/* --- About Section --- */
.section-title {
  font-family: 'Crimson Pro', serif;
  font-size: 2.2rem;
  font-weight: 500;
  margin-top: 5px;
  font-style: italic;
}
.divider {
  width: 60px;
  height: 2px;
  background-color: #d1c7bc;
  margin: 20px auto;
}
.nusantara-text {
  font-size: 1.25rem;
  line-height: 1.8;
  color: #5a4d41;
  font-family: 'Crimson Pro', serif;
  font-style: italic;
}
.stat-num {
  display: block;
  font-family: 'Crimson Pro', serif;
  font-size: 2.2rem;
  font-weight: 700;
  color: #2b2621;
}
.stat-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  font-weight: 700;
  color: #8a7b6a;
  letter-spacing: 1px;
}

@media (max-width: 991px) {
  .hero {
    padding: 30px 0px;
  }
  .title {
    font-size: 3rem;
    text-align: center;
  }
  .tagline,
  .label {
    display: block;
    text-align: center;
  }

  .btn-layout {
    text-align: center;
  }

  .desc {
    max-width: fit-content;
    text-align: center;
    font-size: 0.9rem;
  }
  .item {
    border-bottom: 1px solid #d1c7bc;
    margin-bottom: 20px;
  }
  .img-frame img {
    display: none;
  }
}
</style>
