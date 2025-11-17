<template>
  <div class="product-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <img :src="perfume.imageUrl" :alt="perfume.name" class="w-full h-48 object-cover" />
    <div class="p-4">
      <h3 class="text-lg font-semibold text-gray-800">{{ perfume.name }}</h3>
      <p class="text-sm text-gray-600 mb-2">{{ perfume.brand }}</p>
      <p class="text-sm text-gray-700 mb-3">{{ perfume.description }}</p>
      <div class="flex justify-between items-center">
        <span class="text-lg font-bold text-gray-900">${{ perfume.price }}</span>
        <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{{ perfume.category }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Perfume } from '@/data/perfumes'

interface Props {
  perfume: Perfume
}

defineProps<Props>()
</script>

<style scoped>
.product-card {
  max-width: 300px;
}
</style>