<template>
  <div class="daily-plan">
    <!-- 周末提示 -->
    <div v-if="!isWeekday" class="weekend-banner">
      <span class="emoji">🎉</span>
      <span>今天是周末，好好休息吧！周一到周五再来打卡哦~</span>
      <span class="emoji">😴</span>
    </div>

    <!-- 今日核心任务 -->
    <section class="daily-plan__section">
      <h3 class="daily-plan__section-title">📋 今日必做任务</h3>
      <CheckinList :tasks="dailyTasks" />
    </section>

    <!-- 自定义任务 -->
    <section class="daily-plan__section">
      <h3 class="daily-plan__section-title">✏️ 自定义任务</h3>
      <p class="daily-plan__section-hint">添加你自己的小任务，比如练钢琴、画画、整理书包~</p>

      <!-- 添加输入区 -->
      <div class="custom-add">
        <input
          v-model="newTaskName"
          class="custom-add__input"
          placeholder="输入新任务，比如：练钢琴"
          maxlength="20"
          @keyup.enter="handleAddTask"
        />
        <button
          class="custom-add__btn"
          :disabled="!newTaskName.trim()"
          @click="handleAddTask"
        >
          ＋ 添加
        </button>
      </div>

      <!-- 自定义任务列表 -->
      <div v-if="checkinStore.customTasks.length > 0" class="custom-list">
        <div
          v-for="task in checkinStore.customTasks"
          :key="task.id"
          class="custom-item"
          :class="{ 'custom-item--done': checkinStore.isTaskDone(task.id) }"
        >
          <span class="custom-item__icon">{{ task.icon }}</span>
          <span class="custom-item__name">{{ task.name }}</span>

          <div class="custom-item__actions">
            <!-- 未完成：打卡按钮 -->
            <button
              v-if="!checkinStore.isTaskDone(task.id)"
              class="custom-item__check-btn"
              @click="checkinStore.doCheckin(task.id, null)"
            >
              ✅ 打卡
            </button>

            <!-- 已完成：显示完成状态 + 撤销 -->
            <template v-else>
              <span class="custom-item__done-label">✅ 完成</span>
              <button class="custom-item__undo-btn" @click="checkinStore.undoCheckin(task.id)">
                撤销
              </button>
            </template>

            <!-- 删除（仅未完成时可删） -->
            <button
              v-if="!checkinStore.isTaskDone(task.id)"
              class="custom-item__del-btn"
              @click="handleRemoveTask(task.id)"
              title="删除任务"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-else class="custom-empty">
        <span class="custom-empty__icon">📝</span>
        <p>还没有自定义任务，添加一个吧！</p>
      </div>
    </section>

    <!-- 本周打卡日历 -->
    <section class="daily-plan__section">
      <h3 class="daily-plan__section-title">📅 本周打卡日历</h3>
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

    <!-- 快速跳转各学科 -->
    <section class="daily-plan__section">
      <h3 class="daily-plan__section-title">🚀 快速跳转</h3>
      <div class="quick-links">
        <router-link
          v-for="cat in otherCategories"
          :key="cat.id"
          :to="cat.route"
          class="quick-link"
        >
          <span class="quick-link__icon">{{ cat.icon }}</span>
          <span class="quick-link__name">{{ cat.name }}</span>
          <span class="quick-link__arrow">→</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCheckinStore } from '@/stores/checkin'
import { taskCategories } from '@/data/tasks'
import { isWeekday, getTodayStr } from '@/composables/useDateCheck'
import CheckinList from '@/components/checkin/CheckinList.vue'

const checkinStore = useCheckinStore()
const newTaskName = ref('')

const dailyTasks = computed(() => {
  const cat = taskCategories.find(c => c.id === 'daily')
  return cat ? cat.tasks : []
})

const otherCategories = computed(() =>
  taskCategories.filter(c => c.id !== 'daily')
)

function handleAddTask() {
  if (!newTaskName.value.trim()) return
  checkinStore.addCustomTask(newTaskName.value)
  newTaskName.value = ''
}

function handleRemoveTask(id) {
  checkinStore.removeCustomTask(id)
}

function isFuture(dateStr) {
  return dateStr > getTodayStr()
}
</script>

<style scoped>
.daily-plan {
  padding: 12px;
}

.daily-plan__section {
  margin-bottom: 28px;
}

.daily-plan__section-title {
  font-size: 18px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.daily-plan__section-hint {
  font-size: 13px;
  color: var(--color-text-light);
  margin-bottom: 12px;
}

/* ===== 自定义任务添加区 ===== */
.custom-add {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
}

.custom-add__input {
  flex: 1;
  padding: 12px 16px;
  font-size: 15px;
  border: 2px solid #E8E8E8;
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
  background: white;
}

.custom-add__input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(67, 160, 71, 0.15);
}

.custom-add__btn {
  padding: 12px 22px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
  border-radius: var(--radius-sm);
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 3px 0 #2E7D32;
  transition: all 0.15s ease;
}

.custom-add__btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 0 #2E7D32;
}

.custom-add__btn:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #2E7D32;
}

.custom-add__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ===== 自定义任务列表 ===== */
.custom-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.custom-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  background: white;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.custom-item--done {
  border-color: var(--color-success);
  background: linear-gradient(135deg, #F0FFF0, white);
}

.custom-item__icon {
  font-size: 22px;
  flex-shrink: 0;
}

.custom-item__name {
  flex: 1;
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text);
}

.custom-item__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.custom-item__check-btn {
  padding: 8px 18px;
  background: linear-gradient(135deg, var(--color-success), var(--color-success-light));
  color: white;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 700;
  box-shadow: 0 2px 0 #4DA85A;
  transition: all 0.15s ease;
}

.custom-item__check-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 0 #4DA85A;
}

.custom-item__check-btn:active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 #4DA85A;
}

.custom-item__done-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-success);
}

.custom-item__undo-btn {
  font-size: 12px;
  color: var(--color-text-light);
  background: transparent;
  padding: 4px 10px;
  border-radius: 6px;
}

.custom-item__undo-btn:hover {
  color: var(--color-danger);
  background: rgba(255, 107, 107, 0.1);
}

.custom-item__del-btn {
  font-size: 16px;
  background: transparent;
  padding: 4px 6px;
  border-radius: 6px;
  opacity: 0.5;
  transition: all 0.2s ease;
}

.custom-item__del-btn:hover {
  opacity: 1;
  background: rgba(255, 107, 107, 0.1);
}

/* ===== 空状态 ===== */
.custom-empty {
  text-align: center;
  padding: 24px;
  background: white;
  border-radius: var(--radius-md);
  border: 2px dashed #E0E0E0;
  color: var(--color-text-light);
  font-size: 14px;
}

.custom-empty__icon {
  font-size: 32px;
  display: block;
  margin-bottom: 8px;
}

/* ===== 本周日历 ===== */
.week-calendar {
  display: flex;
  gap: 10px;
}

.week-calendar__day {
  flex: 1;
  background: white;
  border-radius: var(--radius-md);
  padding: 16px 10px;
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
  box-shadow: 0 0 0 3px rgba(67, 160, 71, 0.15);
}

.week-calendar__day--future {
  opacity: 0.5;
}

.week-calendar__day-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.week-calendar__day-icon {
  font-size: 28px;
  margin-bottom: 6px;
}

.week-calendar__day-label {
  font-size: 12px;
  color: var(--color-text-light);
  font-weight: 600;
}

/* 快速跳转 */
.quick-links {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
}

.quick-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  background: white;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  text-decoration: none;
  color: var(--color-text);
  transition: all 0.2s ease;
}

.quick-link:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  color: var(--color-primary);
}

.quick-link__icon {
  font-size: 24px;
}

.quick-link__name {
  flex: 1;
  font-size: 15px;
  font-weight: 700;
}

.quick-link__arrow {
  font-size: 16px;
  color: var(--color-text-light);
}
</style>
