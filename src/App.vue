<script setup lang="ts">
import { useRoute } from 'vue-router'
import NavbarLayout from './layouts/NavbarLayout.vue'
import MainLayout from './layouts/MainLayout.vue'

const route = useRoute()
</script>

<template>
  <MainLayout>
    <RouterView />
  </MainLayout>
</template>

<style scoped></style>
