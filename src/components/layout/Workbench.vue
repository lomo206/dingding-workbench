<template>
  <div class="workbench">
    <div class="workbench__header">
      <div class="workbench__title-area">
        <h2 class="workbench__title">{{ currentTitle }}</h2>
        <p class="workbench__date">{{ dateDisplay }}</p>
      </div>
      <div class="workbench__progress">
        <div v-if="isWeekday" class="workbench__progress-info">
          <span class="workbench__progress-text">
            今日完成 {{ checkinStore.todayProgress.done }}/{{ checkinStore.todayProgress.total }}
          </span>
          <div class="workbench__progress-ring" :style="ringStyle">
            <span class="workbench__progress-num">{{ checkinStore.todayPercent }}%</span>
          </div>
        </div>
        <div v-else class="workbench__weekend">
          <span>🎉 周末休息中~</span>
        </div>
      </div>
    </div>

    <div class="workbench__body">
      <!-- 宠物状态栏（内嵌在右侧工作区顶部） -->
      <PetStatus />

      <!-- 路由视图 -->
      <router-view v-slot="{ Component }">
        <transition name="slide-up" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>

    <!-- 食物喂食栏 -->
    <FoodBar />

    <!-- 打卡成功提示 -->
    <CheckinToast
      v-if="checkinStore.toastVisible"
      :message="checkinStore.toastMessage"
      @close="checkinStore.dismissToast"
    />

    <!-- 升级弹窗 -->
    <LevelUpDialog
      v-if="petStore.showLevelUp"
      :stage-info="petStore.levelUpInfo"
      @close="petStore.dismissLevelUp"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCheckinStore } from '@/stores/checkin'
import { usePetStore } from '@/stores/pet'
import { isWeekday, getDateDisplay } from '@/composables/useDateCheck'
import PetStatus from '@/components/pet/PetStatus.vue'
import FoodBar from '@/components/pet/FoodBar.vue'
import CheckinToast from '@/components/checkin/CheckinToast.vue'
import LevelUpDialog from '@/components/pet/LevelUpDialog.vue'

const route = useRoute()
const checkinStore = useCheckinStore()
const petStore = usePetStore()

const currentTitle = computed(() => route.meta?.title || '每日计划')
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
.workbench {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.workbench__header {
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #C8E6C9;
  background: rgba(255,255,255,0.5);
  backdrop-filter: blur(10px);
}

.workbench__title {
  font-size: 24px;
  font-weight: 900;
  color: var(--color-text);
  margin-bottom: 2px;
}

.workbench__date {
  font-size: 14px;
  color: var(--color-text-light);
}

.workbench__progress {
  display: flex;
  align-items: center;
  gap: 12px;
}

.workbench__progress-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.workbench__progress-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-light);
}

.workbench__progress-ring {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.workbench__progress-ring::after {
  content: '';
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
}

.workbench__progress-num {
  position: relative;
  z-index: 1;
  font-size: 14px;
  font-weight: 800;
  color: var(--color-text);
}

.workbench__weekend {
  background: linear-gradient(135deg, #C8E6C9, #A5D6A7);
  padding: 10px 20px;
  border-radius: var(--radius-md);
  font-weight: 700;
  color: #2E7D32;
  font-size: 15px;
}

.workbench__body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 30px 10px;
}
</style>
