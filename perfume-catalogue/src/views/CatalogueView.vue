<template>
  <div class="catalogue-container max-w-7xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-center mb-8 text-gray-800">Perfume Catalogue</h1>

    <!-- Search and Filter Section -->
    <div class="mb-8 flex flex-col md:flex-row gap-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search perfumes..."
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        v-model="selectedCategory"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Categories</option>
        <option v-for="category in categories" :key="category" :value="category">
          {{ category }}
        </option>
      </select>
    </div>

    <!-- Products Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <ProductCard
        v-for="perfume in filteredPerfumes"
        :key="perfume.id"
        :perfume="perfume"
      />
    </div>

    <!-- No Results Message -->
    <div v-if="filteredPerfumes.length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg">No perfumes found matching your criteria.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import { perfumes, type Perfume } from '@/data/perfumes'

const searchQuery = ref('')
const selectedCategory = ref('')

const categories = computed(() => {
  const uniqueCategories = new Set(perfumes.map(p => p.category))
  return Array.from(uniqueCategories).sort()
})

const filteredPerfumes = computed(() => {
  return perfumes.filter((perfume: Perfume) => {
    const matchesSearch = perfume.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         perfume.brand.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         perfume.description.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesCategory = !selectedCategory.value || perfume.category === selectedCategory.value

    return matchesSearch && matchesCategory
  })
})
</script>

<style scoped>
.catalogue-container {
  min-height: 100vh;
}
</style>