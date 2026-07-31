<template>
  <header class="top-bar">
    <div class="top-bar__left">
      <span class="top-bar__logo">🦖</span>
      <div>
        <h1 class="top-bar__title">叮叮工作台</h1>
        <p class="top-bar__date">{{ dateDisplay }}</p>
      </div>
    </div>
    <div class="top-bar__right">
      <div v-if="isWeekday" class="top-bar__progress" @click="$emit('toggle-pet')">
        <span class="top-bar__progress-text">{{ checkinStore.todayProgress.done }}/{{ checkinStore.todayProgress.total }}</span>
        <div class="top-bar__progress-ring" :style="ringStyle">
          <span class="top-bar__progress-pct">{{ checkinStore.todayPercent }}%</span>
        </div>
      </div>
      <div v-else class="top-bar__weekend">
        🎉 周末
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useCheckinStore } from '@/stores/checkin'
import { isWeekday, getDateDisplay } from '@/composables/useDateCheck'

defineEmits(['toggle-pet'])

const checkinStore = useCheckinStore()
const dateDisplay = computed(() => getDateDisplay())

const ringStyle = computed(() => {
  const pct = checkinStore.todayPercent
  const deg = (pct / 100) * 360
  const color = pct >= 80 ? '#6BCB77' : pct >= 50 ? '#FF8C42' : '#FF6B6B'
  return {
    background: `conic-gradient(${color} ${deg}deg, #F0F0F0 ${deg}deg)`
  }
})
</script>

<style scoped>
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  padding-top: calc(10px + env(safe-area-inset-top, 0px));
  background: linear-gradient(135deg, #43A047, #66BB6A);
  color: white;
  flex-shrink: 0;
}

.top-bar__left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.top-bar__logo {
  font-size: 32px;
  animation: float 2s ease-in-out infinite;
}

.top-bar__title {
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 1px;
  margin-bottom: 1px;
}

.top-bar__date {
  font-size: 12px;
  opacity: 0.85;
}

.top-bar__right {
  flex-shrink: 0;
}

.top-bar__progress {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.top-bar__progress-text {
  font-size: 13px;
  font-weight: 700;
  opacity: 0.9;
}

.top-bar__progress-ring {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.top-bar__progress-ring::after {
  content: '';
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #43A047;
}

.top-bar__progress-pct {
  position: relative;
  z-index: 1;
  font-size: 12px;
  font-weight: 800;
  color: white;
}

.top-bar__weekend {
  background: rgba(255,255,255,0.2);
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
}
</style>
