<script setup lang="ts">
import Footer from '@/components/FooterComponent.vue'
import Navbar from '@/components/NavbarComponent.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<template>
  <Navbar v-if="route.meta.requiresNavbar !== false" />

  <main>
    <slot />
  </main>

  <Footer v-if="route.meta.requiresNavbar !== false" />
</template>
