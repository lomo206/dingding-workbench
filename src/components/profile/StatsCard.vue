<template>
  <div class="stats-card">
    <h4 class="stats-card__title">📊 数据统计</h4>
    <div class="stats-card__grid">
      <div class="stats-card__item">
        <span class="stats-card__icon">📅</span>
        <span class="stats-card__value">{{ stats.weekDays }}/5</span>
        <span class="stats-card__label">本周完成</span>
      </div>
      <div class="stats-card__item">
        <span class="stats-card__icon">✅</span>
        <span class="stats-card__value">{{ stats.totalCheckins }}</span>
        <span class="stats-card__label">总打卡次数</span>
      </div>
      <div class="stats-card__item">
        <span class="stats-card__icon">⭐</span>
        <span class="stats-card__value">{{ stats.exp }}</span>
        <span class="stats-card__label">恐龙经验</span>
      </div>
      <div class="stats-card__item">
        <span class="stats-card__icon">🍖</span>
        <span class="stats-card__value">{{ stats.totalFood }}</span>
        <span class="stats-card__label">食物总数</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCheckinStore } from '@/stores/checkin'
import { usePetStore } from '@/stores/pet'

const checkinStore = useCheckinStore()
const petStore = usePetStore()

const stats = computed(() => {
  const weekDays = checkinStore.weekDayStatus.filter(d => d.done).length
  const totalCheckins = Object.values(checkinStore.records)
    .reduce((sum, day) => sum + Object.values(day).filter(r => r.done).length, 0)
  const totalFood = Object.values(petStore.inventory).reduce((s, c) => s + c, 0)
  return { weekDays, totalCheckins, exp: petStore.exp, totalFood }
})
</script>

<style scoped>
.stats-card {
  background: white;
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-card);
  margin-bottom: 16px;
}

.stats-card__title {
  font-size: 15px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 14px;
}

.stats-card__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.stats-card__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 8px;
  background: #FFFDF5;
  border-radius: var(--radius-md);
}

.stats-card__icon {
  font-size: 24px;
}

.stats-card__value {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-primary);
}

.stats-card__label {
  font-size: 12px;
  color: var(--color-text-light);
  font-weight: 600;
}
</style>
