<template>
  <div class="pet-status">
    <div class="pet-status__avatar" :class="moodClass">
      <span class="pet-status__emoji">{{ petStore.currentStageInfo.emoji }}</span>
      <span class="pet-status__face">{{ petStore.hungerEmoji }}</span>
    </div>

    <div class="pet-status__bars">
      <!-- 饥饿度 -->
      <div class="pet-status__row">
        <span class="pet-status__label">🍗 饱食度</span>
        <ProgressBar
          :percent="petStore.hunger"
          :color="hungerColor"
          :height="10"
          :show-label="false"
          :display-value="petStore.hunger + '%'"
          :show-value="true"
        />
      </div>

      <!-- 心情值 -->
      <div class="pet-status__row">
        <span class="pet-status__label">💖 心情值</span>
        <ProgressBar
          :percent="petStore.mood"
          :color="moodColor"
          :height="10"
          :show-label="false"
          :display-value="petStore.mood + '%'"
          :show-value="true"
        />
      </div>

      <!-- 成长经验 -->
      <div class="pet-status__row">
        <span class="pet-status__label">⭐ 成长值</span>
        <ProgressBar
          :percent="petStore.stageProgress"
          :color="expColor"
          :height="10"
          :show-label="false"
          :display-value="petStore.exp + ' / ' + (petStore.nextStage?.minExp || 'MAX')"
          :show-value="true"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePetStore } from '@/stores/pet'
import ProgressBar from '@/components/common/ProgressBar.vue'

const petStore = usePetStore()

const hungerColor = computed(() => {
  if (petStore.hunger >= 60) return '#6BCB77'
  if (petStore.hunger >= 30) return '#FFD93D'
  return '#FF6B6B'
})

const moodColor = computed(() => {
  if (petStore.mood >= 60) return '#FF8C42'
  if (petStore.mood >= 30) return '#FFD93D'
  return '#FF6B6B'
})

const expColor = computed(() => '#9B59B6')

const moodClass = computed(() => {
  if (petStore.hunger <= 0) return 'pet-status__avatar--starving'
  if (petStore.hunger < 30) return 'pet-status__avatar--hungry'
  if (petStore.mood >= 80) return 'pet-status__avatar--happy'
  return ''
})
</script>

<style scoped>
.pet-status {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  border-radius: var(--radius-lg);
  padding: 14px 16px;
  box-shadow: var(--shadow-card);
  margin-bottom: 16px;
}

.pet-status__avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  animation: float 3s ease-in-out infinite;
  box-shadow: 0 4px 15px rgba(67, 160, 71, 0.2);
}

.pet-status__avatar--happy {
  animation: float 1.5s ease-in-out infinite;
  box-shadow: 0 4px 20px rgba(255, 217, 61, 0.4);
}

.pet-status__avatar--hungry {
  animation: float 2s ease-in-out infinite;
  background: linear-gradient(135deg, #FFF0F0, #FFE0E0);
}

.pet-status__avatar--starving {
  animation: float 1s ease-in-out infinite;
  background: linear-gradient(135deg, #FFE8E8, #FFD0D0);
}

.pet-status__emoji {
  font-size: 30px;
  position: relative;
  z-index: 1;
}

.pet-status__face {
  position: absolute;
  bottom: -4px;
  right: -4px;
  font-size: 20px;
  background: white;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  z-index: 2;
}

.pet-status__bars {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.pet-status__row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pet-status__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  white-space: nowrap;
  min-width: 72px;
}
</style>
