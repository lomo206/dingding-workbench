<template>
  <div class="food-bar">
    <div class="food-bar__inner">
      <span class="food-bar__label">🍽️ 喂食宠物</span>
      <div class="food-bar__items">
        <button
          v-for="food in foodList"
          :key="food.type"
          class="food-bar__item"
          :class="{ 'food-bar__item--empty': petStore.inventory[food.type] <= 0 }"
          :disabled="petStore.inventory[food.type] <= 0"
          @click="handleFeed(food.type)"
        >
          <span class="food-bar__emoji">{{ food.emoji }}</span>
          <span class="food-bar__name">{{ food.name }}</span>
          <span class="food-bar__count">×{{ petStore.inventory[food.type] || 0 }}</span>
        </button>
      </div>
      <div class="food-bar__hint" v-if="totalFood === 0">
        😢 还没有食物哦，快去打卡获取吧！
      </div>
      <div class="food-bar__hint" v-else>
        点击食物喂给 {{ settingsStore.petName || '宠物' }} 吃~
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePetStore } from '@/stores/pet'
import { useSettingsStore } from '@/stores/settings'
import { foodTypes } from '@/data/petStages'

const petStore = usePetStore()
const settingsStore = useSettingsStore()

const foodList = computed(() =>
  Object.entries(foodTypes).map(([type, info]) => ({ type, ...info }))
)

const totalFood = computed(() =>
  Object.values(petStore.inventory).reduce((sum, c) => sum + c, 0)
)

function handleFeed(type) {
  const result = petStore.feed(type)
  // 喂食结果通过 PetStatus 的状态变化体现
}
</script>

<style scoped>
.food-bar {
  border-top: 1px solid #F0EDE0;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(10px);
  padding: 10px var(--content-padding);
  padding-bottom: calc(10px + var(--safe-area-bottom));
}

.food-bar__inner {
  display: flex;
  align-items: center;
  gap: 16px;
}

.food-bar__label {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
  white-space: nowrap;
}

.food-bar__items {
  display: flex;
  gap: 8px;
}

.food-bar__item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 20px;
  background: #F8F8F8;
  transition: all 0.2s ease;
  font-size: 13px;
  font-weight: 600;
}

.food-bar__item:hover:not(:disabled) {
  background: #FFF0E0;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 140, 66, 0.15);
}

.food-bar__item:active:not(:disabled) {
  transform: translateY(0);
}

.food-bar__item--empty {
  opacity: 0.4;
  cursor: not-allowed;
}

.food-bar__emoji {
  font-size: 20px;
}

.food-bar__count {
  color: var(--color-text-light);
  font-size: 12px;
}

.food-bar__hint {
  font-size: 12px;
  color: var(--color-text-light);
  margin-left: auto;
  font-style: italic;
}
</style>
