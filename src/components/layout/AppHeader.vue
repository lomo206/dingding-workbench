<template>
  <header class="app-header">
    <div class="app-header__left">
      <h1 class="app-header__title">🦖 {{ currentTitle }}</h1>
      <p class="app-header__date">{{ dateDisplay }}</p>
    </div>
    <div class="app-header__right">
      <div v-if="isWeekday" class="app-header__progress">
        <span class="app-header__progress-text">
          {{ checkinStore.todayProgress.done }}/{{ checkinStore.todayProgress.total }}
        </span>
        <div class="app-header__progress-ring" :style="ringStyle">
          <span class="app-header__progress-num">{{ checkinStore.todayPercent }}%</span>
        </div>
      </div>
      <div v-else class="app-header__weekend">
        <span>🎉 周末</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCheckinStore } from '@/stores/checkin'
import { isWeekday, getDateDisplay } from '@/composables/useDateCheck'

const route = useRoute()
const checkinStore = useCheckinStore()

const currentTitle = computed(() => route.meta?.title || '首页')
const dateDisplay = computed(() => getDateDisplay())

const ringStyle = computed(() => {
  const pct = checkinStore.todayPercent
  const deg = (pct / 100) * 360
  const color = pct >= 80 ? '#6BCB77' : pct >= 50 ? '#FF8C42' : '#FF6B6B'
  return { background: `conic-gradient(${color} ${deg}deg, #F0F0F0 ${deg}deg)` }
})
</script>

<style scoped>
.app-header {
  padding: calc(var(--safe-area-top) + 8px) var(--content-padding) 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #F0EDE0;
  flex-shrink: 0;
}

.app-header__title {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-text);
  margin-bottom: 2px;
}

.app-header__date {
  font-size: 12px;
  color: var(--color-text-light);
}

.app-header__progress {
  display: flex;
  align-items: center;
  gap: 8px;
}

.app-header__progress-text {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-light);
}

.app-header__progress-ring {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.app-header__progress-ring::after {
  content: '';
  position: absolute;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: white;
}

.app-header__progress-num {
  position: relative;
  z-index: 1;
  font-size: 12px;
  font-weight: 800;
}

.app-header__weekend {
  background: linear-gradient(135deg, #FFE0B2, #FFCC80);
  padding: 8px 14px;
  border-radius: 20px;
  font-weight: 700;
  color: #E65100;
  font-size: 13px;
}
</style>
