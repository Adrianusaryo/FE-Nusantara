<script setup lang="ts">
import { RouterView } from 'vue-router'
import FooterLayout from './FooterLayout.vue'
</script>

<template>
  <nav class="text-orange-500">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <div class="text-2xl font-bold">Nusantara<span class="text-4xl">.</span></div>
        <div class="hidden md:flex space-x-6">
          <a href="#" class="no-underline! font-semibold text-sm! text-slate-500!">Home</a>
          <a href="#" class="no-underline! font-semibold text-sm! text-slate-500!">Menu</a>
          <a href="#" class="no-underline! font-semibold text-sm! text-slate-500!">Transaction</a>
        </div>

        <div class="flex items-center space-x-4">
          <button class="p-2 text-slate-500 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.25 2.25h1.5l1.5 13.5h12l1.5-13.5H3.75M9 9.75h6m-6 3h6M8.25 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm9 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
              />
            </svg>
          </button>

          <button class="p-2 text-slate-500 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 19.5a8.25 8.25 0 0115 0v.75H4.5v-.75z"
              />
            </svg>
          </button>
        </div>

        <div class="md:hidden">
          <button id="menu-btn" class="focus:outline-none">
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div id="mobile-menu" class="hidden md:hidden bg-blue-500">
      <a href="#" class="block px-4 py-2 hover:bg-blue-400">Home</a>
      <a href="#" class="block px-4 py-2 hover:bg-blue-400">About</a>
      <a href="#" class="block px-4 py-2 hover:bg-blue-400">Services</a>
      <a href="#" class="block px-4 py-2 hover:bg-blue-400">Contact</a>
    </div>
  </nav>
  <main>
    <RouterView />
  </main>
  <FooterLayout />
</template>

<style></style>
