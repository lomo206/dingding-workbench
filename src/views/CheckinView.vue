<template>
  <div class="checkin-page">
    <!-- 学科子 Tab -->
    <div class="subject-tabs">
      <button
        v-for="sub in subjects"
        :key="sub.id"
        class="subject-tab"
        :class="{ 'subject-tab--active': activeSubject === sub.id }"
        @click="activeSubject = sub.id"
      >
        <span class="subject-tab__icon">{{ sub.icon }}</span>
        <span class="subject-tab__name">{{ sub.name }}</span>
      </button>
    </div>

    <!-- 当前学科内容 -->
    <div class="subject-content" v-if="currentCategory">
      <div class="subject-header">
        <span class="subject-header__icon">{{ currentCategory.icon }}</span>
        <div>
          <h3 class="subject-header__title">{{ currentCategory.name }}</h3>
          <p class="subject-header__subtitle">{{ subjectSubtitles[currentCategory.id] }}</p>
        </div>
      </div>
      <CheckinList :tasks="currentTasks" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { taskCategories } from '@/data/tasks'
import CheckinList from '@/components/checkin/CheckinList.vue'

const activeSubject = ref('daily')

const subjects = taskCategories.map(c => ({
  id: c.id, name: c.name, icon: c.icon
}))

const currentCategory = computed(() =>
  taskCategories.find(c => c.id === activeSubject.value)
)

const currentTasks = computed(() =>
  currentCategory.value?.tasks || []
)

const subjectSubtitles = {
  daily: '每天进步一点点！',
  chinese: '写字、背诵、阅读！',
  math: '口算练习、应用题！',
  english: '背单词、练听力！',
}
</script>

<style scoped>
.checkin-page {
  padding: 0 0 100px;
}

/* 学科子 Tab */
.subject-tabs {
  display: flex;
  gap: 6px;
  margin-bottom: 16px;
  overflow-x: auto;
  padding-bottom: 4px;
  -webkit-overflow-scrolling: touch;
}

.subject-tabs::-webkit-scrollbar {
  display: none;
}

.subject-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  background: #F5F5F5;
  color: var(--color-text);
  transition: all 0.2s ease;
  min-height: var(--touch-min);
  flex-shrink: 0;
}

.subject-tab--active {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
  box-shadow: 0 3px 12px rgba(255, 140, 66, 0.3);
}

.subject-tab__icon {
  font-size: 18px;
}

/* 学科头部 */
.subject-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  padding: 16px;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

.subject-header__icon {
  font-size: 36px;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #FFF0E0, #FFE0C0);
  border-radius: var(--radius-md);
}

.subject-header__title {
  font-size: 18px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 2px;
}

.subject-header__subtitle {
  font-size: 12px;
  color: var(--color-text-light);
}
</style>
