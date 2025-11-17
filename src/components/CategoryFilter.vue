<template>
  <div class="category-filter">
    <button
      v-for="category in categories"
      :key="category"
      class="category-btn"
      :class="{ active: selectedCategory === category }"
      @click="$emit('update:selectedCategory', category)"
    >
      {{ category }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { FragranceFamily } from '@/types/perfume'

interface Props {
  selectedCategory: FragranceFamily
}

defineProps<Props>()
defineEmits<{
  'update:selectedCategory': [category: FragranceFamily]
}>()

const categories: FragranceFamily[] = ['All', 'Floral', 'Woody', 'Fresh', 'Oriental']
</script>

<style scoped lang="scss">
.category-filter {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 40px;
}

.category-btn {
  padding: 12px 28px;
  border: 2px solid #e0e0e0;
  background: white;
  color: #666;
  border-radius: 30px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;

  &:hover {
    border-color: #8b7355;
    color: #8b7355;
    transform: translateY(-2px);
  }

  &.active {
    background: #8b7355;
    border-color: #8b7355;
    color: white;
    box-shadow: 0 4px 12px rgba(139, 115, 85, 0.3);
  }
}

@media (max-width: 768px) {
  .category-filter {
    gap: 8px;
  }

  .category-btn {
    padding: 10px 20px;
    font-size: 13px;
  }
}
</style>
