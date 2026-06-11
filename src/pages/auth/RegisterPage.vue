<script setup lang="ts">
import { useAuth } from '@/composables/useAuth'

const {
  handleRegister,
  email,
  name,
  password,
  passwordConfirmation,
  showPassword,
  showPasswordConfirmation,
  errors,
} = useAuth()
</script>

<template>
  <section class="register-page">
    <div class="register-container">
      <div class="register-visual">
        <div class="overlay"></div>
        <img
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop"
          alt="Heritage Food"
        />
        <div class="visual-content">
          <h2 class="visual-title">Nusantara</h2>
          <p class="visual-desc">Menjaga warisan rempah dalam setiap hidangan.</p>
        </div>
      </div>

      <div class="register-form-area">
        <div class="form-wrapper">
          <div class="brand-header-aligned mb-4">
            <img src="/images/logo-nusantara.png" alt="Logo" class="register-logo" />
            <div class="brand-text">
              <h3 class="form-title">Registrasi Akun</h3>
              <p class="form-subtitle">Registrasi akun Nusantara</p>
            </div>
          </div>

          <form @submit.prevent="handleRegister()">
            <div class="input-group-custom mb-3">
              <label>Username</label>
              <input
                type="text"
                v-model="name"
                placeholder="Adrianus Aryo"
                :class="{ 'is-invalid': errors.name }"
              />
              <div v-if="errors.name" class="invalid-feedback">
                {{ errors.name[0] }}
              </div>
            </div>
            <div class="input-group-custom mb-3">
              <label>Email</label>
              <input
                type="email"
                v-model="email"
                placeholder="adrianus@email.com"
                :class="{ 'is-invalid': errors.email }"
              />
              <div v-if="errors.email" class="invalid-feedback">
                {{ errors.email[0] }}
              </div>
            </div>

            <div class="input-group-custom mb-4">
              <label>Kata Sandi</label>
              <div class="password-wrapper">
                <input
                  :type="showPassword ? 'text' : 'password'"
                  v-model="password"
                  placeholder="••••••••"
                  :class="{ 'is-invalid': errors.password }"
                />
                <button type="button" @click="showPassword = !showPassword" class="toggle-pass">
                  <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
                <div v-if="errors.password" class="invalid-feedback">
                  {{ errors.password[0] }}
                </div>
              </div>
            </div>

            <div class="input-group-custom mb-4">
              <label>konfirmasi Kata Sandi</label>
              <div class="password-wrapper">
                <input
                  :type="showPasswordConfirmation ? 'text' : 'password'"
                  v-model="passwordConfirmation"
                  placeholder="••••••••"
                  :class="{ 'is-invalid': errors.password_confirmation }"
                />
                <button
                  type="button"
                  @click="showPasswordConfirmation = !showPasswordConfirmation"
                  class="toggle-pass"
                >
                  <i :class="showPasswordConfirmation ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
              </div>
            </div>

            <button type="submit" class="btn-register-nusantara">Daftar Sekarang</button>
          </form>

          <div class="text-center mt-4">
            <p class="signup-text">
              Sudah punya akun?
              <router-link to="/login" class="signup-link">Login</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.register-page {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background-color: #fdfaf5;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px;
}

.register-container {
  display: flex;
  width: 100%;
  max-width: 800px;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(62, 39, 35, 0.1);
  min-height: 480px;
}

.register-visual {
  flex: 1.5;
  position: relative;
}

.register-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent, rgba(62, 39, 35, 0.8));
}

.visual-content {
  position: absolute;
  bottom: 25px;
  left: 25px;
  right: 25px;
  color: white;
}

.visual-title {
  font-family: 'Crimson Pro', serif;
  font-size: 1.6rem;
  margin-bottom: 5px;
}

.visual-title span {
  font-weight: 400;
  font-style: italic;
}

.visual-desc {
  font-size: 0.75rem;
  opacity: 0.9;
  line-height: 1.4;
}

/* --- Perbaikan Header --- */
.register-form-area {
  flex: 1.2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.form-wrapper {
  width: 100%;
  max-width: 300px;
}

.brand-header-aligned {
  display: flex;
  align-items: center; /* Sejajar vertikal */
  gap: 16px; /* Jarak antara logo dan teks */
  border-bottom: 1px solid #f0ede7;
  padding-bottom: 20px;
}

.register-logo {
  height: 50px;
  width: auto;
}

.form-title {
  font-family: 'Crimson Pro', serif;
  font-size: 1.6rem; /* Judul lebih besar */
  color: #3e2723;
  font-weight: 700;
  margin: 0;
  line-height: 1.1;
}

.form-subtitle {
  font-size: 0.8rem;
  color: #8d6e63;
  margin: 0;
  margin-top: 2px;
}

/* --- Input & Button --- */
.input-group-custom label {
  display: block;
  font-size: 0.6rem;
  font-weight: 700;
  color: #8d6e63;
  margin-bottom: 6px;
  text-transform: capitalize;
  letter-spacing: 0.5px;
}

.input-group-custom input {
  width: 100%;
  padding: 6px 8px;
  border: 1.5px solid #ece8e1;
  border-radius: 12px;
  background-color: #fdfaf5;
  font-size: 0.8rem;
  transition: all 0.2s;
}

.input-group-custom input:focus {
  outline: none;
  border-color: #3e2723;
  background-color: white;
}

.password-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
}

.toggle-pass {
  position: absolute;
  right: 12px;
  top: 17px;
  font-size: 0.8rem;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #8d6e63;
  cursor: pointer;
}

.btn-register-nusantara {
  width: 100%;
  padding: 8px;
  background-color: #3e2723;
  color: #fdfaf5;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  transition: 0.3s;
}

.btn-register-nusantara:hover {
  background-color: #5d4037;
  transform: translateY(-1px);
}

.signup-text {
  font-size: 0.85rem;
  color: #8d6e63;
}
.signup-link {
  color: #3e2723;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 700px) {
  .register-visual {
    display: none;
  }
  .register-container {
    max-width: 380px;
  }
}

/* Invalid Feedback */
.input-group-custom input.is-invalid {
  border-color: #dc3545 !important;
  background-color: white;
}

.invalid-feedback {
  font-size: 0.7em;
  font-weight: 500;
}
</style>
