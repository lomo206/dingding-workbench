<template>
  <div class="home">
    <!-- 宠物状态 -->
    <PetStatus />

    <!-- 周末提示 -->
    <div v-if="!isWeekday" class="weekend-banner">
      <span class="emoji">🎉</span>
      <span>今天是周末，好好休息吧！周一到周五再来打卡哦~</span>
      <span class="emoji">😴</span>
    </div>

    <!-- 今日必做任务 -->
    <section class="home__section">
      <h3 class="home__section-title">📋 今日必做任务</h3>
      <CheckinList :tasks="dailyTasks" />
    </section>

    <!-- 本周打卡日历 -->
    <section class="home__section">
      <h3 class="home__section-title">📅 本周打卡日历</h3>
      <div class="week-calendar">
        <div
          v-for="day in checkinStore.weekDayStatus"
          :key="day.date"
          class="week-calendar__day"
          :class="{
            'week-calendar__day--done': day.done,
            'week-calendar__day--today': day.isToday,
            'week-calendar__day--future': isFuture(day.date)
          }"
        >
          <div class="week-calendar__day-name">{{ day.dayName }}</div>
          <div class="week-calendar__day-icon">{{ day.done ? '🦖' : day.isToday ? '📌' : '○' }}</div>
          <div class="week-calendar__day-label">{{ day.done ? '完成' : day.isToday ? '今天' : '待定' }}</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCheckinStore } from '@/stores/checkin'
import { taskCategories } from '@/data/tasks'
import { isWeekday, getTodayStr } from '@/composables/useDateCheck'
import PetStatus from '@/components/pet/PetStatus.vue'
import CheckinList from '@/components/checkin/CheckinList.vue'

const checkinStore = useCheckinStore()

const dailyTasks = computed(() => {
  const cat = taskCategories.find(c => c.id === 'daily')
  return cat ? cat.tasks : []
})

function isFuture(dateStr) {
  return dateStr > getTodayStr()
}
</script>

<style scoped>
.home {
  padding: 0 0 100px;
}

.home__section {
  margin-bottom: 20px;
}

.home__section-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 本周日历 */
.week-calendar {
  display: flex;
  gap: 6px;
}

.week-calendar__day {
  flex: 1;
  background: white;
  border-radius: var(--radius-md);
  padding: 12px 6px;
  text-align: center;
  box-shadow: var(--shadow-card);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.week-calendar__day--done {
  border-color: var(--color-success);
  background: linear-gradient(135deg, #F0FFF0, white);
}

.week-calendar__day--today {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 140, 66, 0.15);
}

.week-calendar__day--future {
  opacity: 0.5;
}

.week-calendar__day-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.week-calendar__day-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.week-calendar__day-label {
  font-size: 11px;
  color: var(--color-text-light);
  font-weight: 600;
}
</style>
