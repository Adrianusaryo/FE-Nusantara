<template>
  <div
    class="min-h-screen flex w-full flex-col items-center justify-center gap-10 lg:flex-row lg:gap-20"
  >
    <div class="card bg-base-100 max-w-100 shadow-md">
      <div class="card-body">
        <h2 class="card-title text-center text-2xl">Login</h2>
        <p class="card-title text-sm text-center text-base-content/80">
          Silakan masuk untuk melanjutkan ke akun Anda
        </p>

        <form class="mt-2 space-y-4">
          <div class="form-control">
            <label class="label">
              <span class="label-text">Email</span>
            </label>
            <input
              type="email"
              placeholder="nama@email.com"
              class="input input-bordered w-full"
              required
            />
          </div>

          <div class="form-control">
            <label class="label">
              <span class="label-text">Password</span>
            </label>
            <input
              type="password"
              placeholder="••••••••"
              class="input input-bordered w-full"
              required
            />
            <label class="label">
              <a href="#" class="label-text-alt link link-hover text-sm"> Lupa password? </a>
            </label>
          </div>

          <div class="form-control mt-4">
            <button type="submit" class="btn btn-primary w-full">Masuk</button>
          </div>
        </form>

        <p class="text-center text-sm mt-4">
          Belum punya akun?
          <a href="/register" class="link link-primary">Daftar sekarang</a>
        </p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style></style>
