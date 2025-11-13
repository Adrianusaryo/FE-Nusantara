<script setup lang="ts">
import { useRoute } from 'vue-router'
import NavbarLayout from './layouts/NavbarLayout.vue'

const route = useRoute()
</script>

<template>
  <component :is="route.meta.layout === 'none' ? 'div' : NavbarLayout">
    <RouterView />
  </component>
</template>

<style scoped></style>
