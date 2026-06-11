<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

onMounted(() => {
  const tableId = route.params.table_number
  sessionStorage.setItem('TableId', tableId as string)
  router.push('/menu')
})
</script>
<template></template>
