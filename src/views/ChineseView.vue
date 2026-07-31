<template>
  <div class="subject-view">
    <div class="subject-view__header">
      <span class="subject-view__icon">🦎</span>
      <div>
        <h3 class="subject-view__title">语文学习</h3>
        <p class="subject-view__subtitle">识字、写字、背诵、阅读，每天进步一点点！</p>
      </div>
    </div>

    <!-- 每日识字卡片 -->
    <LiteracyCard />

    <!-- 打卡任务 -->
    <CheckinList :tasks="tasks" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { taskCategories } from '@/data/tasks'
import CheckinList from '@/components/checkin/CheckinList.vue'
import LiteracyCard from '@/components/checkin/LiteracyCard.vue'

const tasks = computed(() => {
  const cat = taskCategories.find(c => c.id === 'chinese')
  return cat ? cat.tasks : []
})
</script>

<style scoped>
.subject-view {
  padding: 12px;
}

.subject-view__header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
  padding: 20px;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

.subject-view__icon {
  font-size: 40px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #C8E6C9, #A5D6A7);
  border-radius: var(--radius-md);
}

.subject-view__title {
  font-size: 22px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 2px;
}

.subject-view__subtitle {
  font-size: 13px;
  color: var(--color-text-light);
}
</style>
