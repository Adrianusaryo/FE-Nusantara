<script setup lang="ts"></script>

<template>
  <div class="mx-20">
    <div
      class="my-10 h-[36vw] bg-cover bg-center relative rounded-4xl bg-[url('/images/nusantara.avif')]"
    >
      <div class="absolute inset-0 bg-black/50 rounded-4xl"></div>

      <div
        class="absolute max-w-[50%] flex flex-col items-start gap-2 bottom-24 left-14 text-white z-10"
      >
        <h1 class="text-4xl leading-snug font-bold">Discover the Authentic Taste of Indonesia</h1>
        <p class="text-md">
          Experience the rich flavors of traditional Indonesian dishes, made with love from every
          corner of the archipelago — a culinary journey that celebrates heritage, spices, and the
          warmth of our culture.
        </p>

        <button
          class="mt-2 px-3 py-2 text-slate-600 bg-slate-200 font-bold rounded-full transition text-sm"
        >
          View Menu
        </button>
      </div>
    </div>

    <!-- Category Section -->
    <div class="max-w-[60%]">
      <h3 class="font-bold! text-3xl mb-2">Top our favorite menu</h3>
      <p class="text-slate-400 text-sm mb-6 font-medium">
        Explore our menu to experience the essence of Indonesian cuisine — a delightful blend of
        tradition, culture, and flavor. From the smoky aroma of satay to the rich spices of rendang,
        each dish captures the warmth and authenticity of Indonesia.
      </p>
    </div>
    <div class="flex justify-center gap-14 mb-5">
      <div class="flex flex-col items-center">
        <img src="/images/soto-kudus.jpg" alt="Salad" class="w-28 h-28 rounded-full object-cover" />
        <p class="mt-2 font-medium text-slate-400 text-sm">Soto Kudus</p>
      </div>
      <div class="flex flex-col items-center">
        <img src="/images/mie-gomak.jpg" alt="Salad" class="w-28 h-28 rounded-full object-cover" />
        <p class="mt-2 font-medium text-slate-400 text-sm">Mie Gomak</p>
      </div>
      <div class="flex flex-col items-center">
        <img src="/images/nasi-uduk.jpg" alt="Salad" class="w-28 h-28 rounded-full object-cover" />
        <p class="mt-2 font-medium text-slate-400 text-sm">Nasi Uduk</p>
      </div>
      <div class="flex flex-col items-center">
        <img
          src="/images/nasi-timbel.jpg"
          alt="Salad"
          class="w-28 h-28 rounded-full object-cover"
        />
        <p class="mt-2 font-medium text-slate-400 text-sm">Nasi Timbel</p>
      </div>
      <div class="flex flex-col items-center">
        <img
          src="/images/nasi-kuning.jpg"
          alt="Salad"
          class="w-28 h-28 rounded-full object-cover"
        />
        <p class="mt-2 font-medium text-slate-400 text-sm">Nasi Kuning</p>
      </div>
      <div class="flex flex-col items-center">
        <img src="/images/sate-ayam.jpg" alt="Salad" class="w-28 h-28 rounded-full object-cover" />
        <p class="mt-2 font-medium text-slate-400 text-sm">Sate Ayam</p>
      </div>
      <div class="flex flex-col items-center">
        <img
          src="/images/ikan-cakalang.jpg"
          alt="Salad"
          class="w-28 h-28 rounded-full object-cover"
        />
        <p class="mt-2 font-medium text-slate-400 text-sm">Ikan Cakalang</p>
      </div>
    </div>

    <hr class="border-t-2 border-gray-300 mx-auto my-4" />

    <!-- Menu Top -->
    <h3 class="font-bold text-3xl">Explore best our menu</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-6 justify-items-center">
      <!-- Soto Kudus -->
      <div
        class="bg-white rounded-2xl shadow-md overflow-hidden w-64 hover:shadow-lg transition-shadow duration-300"
      >
        <img src="/images/soto-kudus.jpeg" alt="Soto Kudus" class="w-full h-40 object-cover" />

        <div class="p-4">
          <h3 class="text-xl font-semibold text-gray-800">Soto Kudus</h3>
          <p class="text-sm text-orange-500 font-medium mb-2">Kudus, Central Java</p>

          <p class="text-gray-600 text-sm mb-4">
            A flavorful chicken soup served with rice and rich aromatic broth, representing the warm
            taste of Central Java's culinary heritage.
          </p>

          <div class="flex justify-between items-center">
            <span class="text-lg font-bold text-orange-600">Rp 25.000</span>
            <button
              class="bg-orange-500 text-white text-sm px-3 py-1 rounded-full hover:bg-orange-600 transition"
            >
              Order
            </button>
          </div>
        </div>
      </div>

      <!-- Mie Gomak -->
      <div
        class="bg-white rounded-2xl shadow-md overflow-hidden w-64 hover:shadow-lg transition-shadow duration-300"
      >
        <img src="/images/mie-gomak.jpg" alt="Mie Gomak" class="w-full h-40 object-cover" />

        <div class="p-4">
          <h3 class="text-xl font-semibold text-gray-800">Mie Gomak</h3>
          <p class="text-sm text-orange-500 font-medium mb-2">Toba, North Sumatera</p>

          <p class="text-gray-600 text-sm mb-4">
            Often called Batak-style spaghetti, this thick noodle dish is served with creamy coconut
            sauce and bold spices that awaken your taste buds.
          </p>

          <div class="flex justify-between items-center">
            <span class="text-lg font-bold text-orange-600">Rp 28.000</span>
            <button
              class="bg-orange-500 text-white text-sm px-3 py-1 rounded-full hover:bg-orange-600 transition"
            >
              Order
            </button>
          </div>
        </div>
      </div>

      <!-- Nasi Timbel -->
      <div
        class="bg-white rounded-2xl shadow-md overflow-hidden w-64 hover:shadow-lg transition-shadow duration-300"
      >
        <img src="/images/nasi-timbel.jpg" alt="Nasi Timbel" class="w-full h-40 object-cover" />

        <div class="p-4">
          <h3 class="text-xl font-semibold text-gray-800">Nasi Timbel</h3>
          <p class="text-sm text-orange-500 font-medium mb-2">Sunda, West Java</p>

          <p class="text-gray-600 text-sm mb-4">
            Steamed rice wrapped in banana leaf, served with fried chicken, tofu, tempeh, and sambal
            — a true Sundanese comfort meal full of aroma and flavor.
          </p>

          <div class="flex justify-between items-center">
            <span class="text-lg font-bold text-orange-600">Rp 30.000</span>
            <button
              class="bg-orange-500 text-white text-sm px-3 py-1 rounded-full hover:bg-orange-600 transition"
            >
              Order
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style></style>
