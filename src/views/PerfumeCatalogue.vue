<template>
  <div class="perfume-catalogue">
    <!-- Header -->
    <header class="catalogue-header">
      <div class="header-content">
        <h1 class="brand-title">Luxe Parfums</h1>
        <p class="brand-tagline">Discover Your Signature Scent</p>
      </div>
    </header>

    <!-- Search and Filter Section -->
    <div class="catalogue-controls">
      <div class="search-wrapper">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search perfumes..."
          class="search-input"
        />
      </div>
      
      <CategoryFilter
        :selected-category="selectedCategory"
        @update:selected-category="selectedCategory = $event"
      />
    </div>

    <!-- Product Grid -->
    <div class="products-section">
      <div v-if="filteredPerfumes.length === 0" class="no-results">
        <p>No perfumes found matching your criteria.</p>
      </div>
      
      <div v-else class="products-grid">
        <PerfumeCard
          v-for="perfume in filteredPerfumes"
          :key="perfume.id"
          :perfume="perfume"
          @view-details="showPerfumeDetail"
        />
      </div>
    </div>

    <!-- Product Detail Modal -->
    <div v-if="selectedPerfume" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="closeModal">&times;</button>
        
        <div class="modal-grid">
          <div class="modal-image-section">
            <img :src="selectedPerfume.image" :alt="selectedPerfume.name" class="modal-image" />
          </div>
          
          <div class="modal-info-section">
            <div class="modal-category">{{ selectedPerfume.category }}</div>
            <h2 class="modal-title">{{ selectedPerfume.name }}</h2>
            <div class="modal-brand">by {{ selectedPerfume.brand }}</div>
            
            <p class="modal-description">{{ selectedPerfume.description }}</p>
            
            <div class="modal-notes-section">
              <div class="notes-group">
                <h4 class="notes-title">Top Notes</h4>
                <div class="notes-list">
                  <span v-for="note in selectedPerfume.topNotes" :key="note" class="note-tag">
                    {{ note }}
                  </span>
                </div>
              </div>
              
              <div class="notes-group">
                <h4 class="notes-title">Middle Notes</h4>
                <div class="notes-list">
                  <span v-for="note in selectedPerfume.middleNotes" :key="note" class="note-tag">
                    {{ note }}
                  </span>
                </div>
              </div>
              
              <div class="notes-group">
                <h4 class="notes-title">Base Notes</h4>
                <div class="notes-list">
                  <span v-for="note in selectedPerfume.baseNotes" :key="note" class="note-tag">
                    {{ note }}
                  </span>
                </div>
              </div>
            </div>
            
            <div class="modal-footer">
              <div class="modal-price-section">
                <div class="modal-price">${{ selectedPerfume.price }}</div>
                <div class="modal-size">{{ selectedPerfume.size }}</div>
              </div>
              
              <button
                class="add-to-cart-btn"
                :disabled="!selectedPerfume.inStock"
              >
                {{ selectedPerfume.inStock ? 'Add to Cart' : 'Out of Stock' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Perfume, FragranceFamily } from '@/types/perfume'
import { samplePerfumes } from '@/data/perfumes'
import PerfumeCard from '@/components/PerfumeCard.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'

const searchQuery = ref('')
const selectedCategory = ref<FragranceFamily>('All')
const selectedPerfume = ref<Perfume | null>(null)

const filteredPerfumes = computed(() => {
  let filtered = samplePerfumes

  // Filter by category
  if (selectedCategory.value !== 'All') {
    filtered = filtered.filter(p => p.category === selectedCategory.value)
  }

  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.topNotes.some(note => note.toLowerCase().includes(query)) ||
      p.middleNotes.some(note => note.toLowerCase().includes(query)) ||
      p.baseNotes.some(note => note.toLowerCase().includes(query))
    )
  }

  return filtered
})

const showPerfumeDetail = (id: string) => {
  selectedPerfume.value = samplePerfumes.find(p => p.id === id) || null
}

const closeModal = () => {
  selectedPerfume.value = null
}
</script>

<style scoped lang="scss">
.perfume-catalogue {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.catalogue-header {
  background: linear-gradient(135deg, #2c3e50 0%, #3d5a80 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
}

.brand-title {
  font-size: 56px;
  font-weight: 300;
  margin: 0 0 16px 0;
  letter-spacing: 4px;
  text-transform: uppercase;
}

.brand-tagline {
  font-size: 20px;
  font-weight: 300;
  margin: 0;
  opacity: 0.9;
  font-style: italic;
}

.catalogue-controls {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.search-wrapper {
  margin-bottom: 32px;
  display: flex;
  justify-content: center;
}

.search-input {
  width: 100%;
  max-width: 500px;
  padding: 16px 24px;
  border: 2px solid #e0e0e0;
  border-radius: 30px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: white;

  &:focus {
    outline: none;
    border-color: #8b7355;
    box-shadow: 0 4px 12px rgba(139, 115, 85, 0.2);
  }

  &::placeholder {
    color: #999;
  }
}

.products-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 80px;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
  color: #666;
  font-size: 18px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 32px;
}

// Modal Styles
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  overflow-y: auto;
}

.modal-content {
  background: white;
  border-radius: 16px;
  max-width: 900px;
  width: 100%;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 28px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
    transform: rotate(90deg);
  }
}

.modal-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.modal-image-section {
  background: #f5f5f5;
}

.modal-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  min-height: 400px;
}

.modal-info-section {
  padding: 40px;
  display: flex;
  flex-direction: column;
}

.modal-category {
  color: #8b7355;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 12px;
}

.modal-title {
  font-size: 32px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 8px 0;
  line-height: 1.2;
}

.modal-brand {
  font-size: 16px;
  color: #666;
  font-style: italic;
  margin-bottom: 24px;
}

.modal-description {
  font-size: 16px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 32px;
}

.modal-notes-section {
  margin-bottom: 32px;
}

.notes-group {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.notes-title {
  font-size: 14px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 12px 0;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.notes-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.note-tag {
  background: #f0f0f0;
  color: #666;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 500;
}

.modal-footer {
  margin-top: auto;
  padding-top: 24px;
  border-top: 2px solid #f0f0f0;
}

.modal-price-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-price {
  font-size: 36px;
  font-weight: 700;
  color: #2c3e50;
}

.modal-size {
  font-size: 16px;
  color: #999;
  font-weight: 500;
}

.add-to-cart-btn {
  width: 100%;
  padding: 16px;
  background: #8b7355;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;

  &:hover:not(:disabled) {
    background: #6d5a43;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(139, 115, 85, 0.3);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
}

@media (max-width: 768px) {
  .brand-title {
    font-size: 36px;
  }

  .brand-tagline {
    font-size: 16px;
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
  }

  .modal-info-section {
    padding: 24px;
  }

  .modal-title {
    font-size: 24px;
  }
}
</style>
