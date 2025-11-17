<template>
  <div class="perfume-card" :class="{ 'out-of-stock': !perfume.inStock }">
    <div class="card-image-wrapper">
      <img :src="perfume.image" :alt="perfume.name" class="card-image" />
      <div v-if="!perfume.inStock" class="out-of-stock-badge">Out of Stock</div>
      <div class="card-overlay">
        <button class="view-details-btn" @click="$emit('view-details', perfume.id)">
          View Details
        </button>
      </div>
    </div>
    <div class="card-content">
      <div class="card-category">{{ perfume.category }}</div>
      <h3 class="card-title">{{ perfume.name }}</h3>
      <p class="card-description">{{ truncateDescription(perfume.description) }}</p>
      <div class="card-notes">
        <span class="notes-label">Top Notes:</span>
        <span class="notes-value">{{ perfume.topNotes.slice(0, 2).join(', ') }}</span>
      </div>
      <div class="card-footer">
        <div class="card-price">${{ perfume.price }}</div>
        <div class="card-size">{{ perfume.size }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Perfume } from '@/types/perfume'

interface Props {
  perfume: Perfume
}

defineProps<Props>()
defineEmits<{
  'view-details': [id: string]
}>()

const truncateDescription = (text: string, maxLength: number = 80): string => {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}
</script>

<style scoped lang="scss">
.perfume-card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);

    .card-overlay {
      opacity: 1;
    }
  }

  &.out-of-stock {
    opacity: 0.7;

    .card-image {
      filter: grayscale(50%);
    }
  }
}

.card-image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 125%;
  overflow: hidden;
  background: #f5f5f5;
}

.card-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  .perfume-card:hover & {
    transform: scale(1.05);
  }
}

.out-of-stock-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.view-details-btn {
  background: white;
  color: #2c3e50;
  border: none;
  padding: 12px 32px;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;

  &:hover {
    background: #2c3e50;
    color: white;
    transform: scale(1.05);
  }
}

.card-content {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-category {
  color: #8b7355;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.card-title {
  font-size: 20px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 12px 0;
  line-height: 1.3;
}

.card-description {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 16px 0;
  flex: 1;
}

.card-notes {
  font-size: 13px;
  margin-bottom: 16px;
  padding-top: 12px;
  border-top: 1px solid #eee;

  .notes-label {
    color: #999;
    font-weight: 600;
    margin-right: 8px;
  }

  .notes-value {
    color: #666;
    font-style: italic;
  }
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-price {
  font-size: 24px;
  font-weight: 700;
  color: #2c3e50;
}

.card-size {
  font-size: 14px;
  color: #999;
  font-weight: 500;
}
</style>
