<template>
  <div class="app">
    <!-- 顶部导航栏 -->
    <TopBar @toggle-pet="showPetCard = !showPetCard" />

    <!-- 页面内容 -->
    <main class="app__content">
      <!-- 宠物快捷状态卡片（可折叠） -->
      <Transition name="slide-down">
        <div v-if="showPetCard" class="app__pet-card">
          <div class="app__pet-card-inner">
            <div class="app__pet-avatar" @click="$router.push('/pet')">
              <span class="app__pet-emoji">{{ petStore.currentStageInfo.emoji }}</span>
              <span class="app__pet-face">{{ petStore.hungerEmoji }}</span>
            </div>
            <div class="app__pet-info">
              <div class="app__pet-name" @click="$router.push('/pet')">
                {{ settingsStore.petName || '霸王龙' }}
                <span class="app__pet-stage">{{ petStore.currentStageInfo.name }}期</span>
              </div>
              <div class="app__pet-bars">
                <div class="app__pet-bar">
                  <span class="app__pet-bar-label">🍖</span>
                  <div class="app__pet-bar-track">
                    <div class="app__pet-bar-fill" :style="{ width: petStore.hunger + '%', background: hungerColor }"></div>
                  </div>
                  <span class="app__pet-bar-val" :class="hungerTextClass">{{ petStore.hunger }}%</span>
                </div>
                <div class="app__pet-bar">
                  <span class="app__pet-bar-label">💚</span>
                  <div class="app__pet-bar-track">
                    <div class="app__pet-bar-fill" :style="{ width: petStore.mood + '%', background: moodColor }"></div>
                  </div>
                  <span class="app__pet-bar-val" :class="moodTextClass">{{ petStore.mood }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>

      <!-- 页面视图 -->
      <router-view v-slot="{ Component }">
        <transition name="slide-up" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- 底部Tab导航 -->
    <BottomTab />

    <!-- 欢迎弹窗 -->
    <WelcomeDialog v-if="settingsStore.showWelcome" @confirm="handleWelcome" />

    <!-- 升级弹窗 -->
    <LevelUpDialog
      v-if="petStore.showLevelUp"
      :stage-info="petStore.levelUpInfo"
      @close="petStore.dismissLevelUp"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useCheckinStore } from '@/stores/checkin'
import { usePetStore } from '@/stores/pet'
import { useSettingsStore } from '@/stores/settings'
import { loadAll, getDefaultData, saveAll } from '@/composables/useLocalStorage'
import { checkWeeklyUpgrade } from '@/composables/useWeeklyUpgrade'
import { getAllTaskIds } from '@/data/tasks'
import TopBar from '@/components/layout/TopBar.vue'
import BottomTab from '@/components/layout/BottomTab.vue'
import WelcomeDialog from '@/components/common/WelcomeDialog.vue'
import LevelUpDialog from '@/components/pet/LevelUpDialog.vue'

const checkinStore = useCheckinStore()
const petStore = usePetStore()
const settingsStore = useSettingsStore()

const showPetCard = ref(true)

const hungerColor = computed(() => {
  if (petStore.hunger >= 60) return '#66BB6A'
  if (petStore.hunger >= 30) return '#FFCA28'
  return '#EF5350'
})

const hungerTextClass = computed(() => {
  if (petStore.hunger >= 60) return 'text-green'
  if (petStore.hunger >= 30) return 'text-yellow'
  return 'text-red'
})

const moodColor = computed(() => {
  if (petStore.mood >= 60) return '#66BB6A'
  if (petStore.mood >= 30) return '#FFCA28'
  return '#EF5350'
})

const moodTextClass = computed(() => {
  if (petStore.mood >= 60) return 'text-green'
  if (petStore.mood >= 30) return 'text-yellow'
  return 'text-red'
})

onMounted(() => {
  let data = loadAll()
  if (!data) {
    data = getDefaultData()
    saveAll(data)
  }

  settingsStore.init(data)
  petStore.init(data)
  checkinStore.init(data)

  const result = checkWeeklyUpgrade(
    checkinStore.weeklyRecords,
    checkinStore.records,
    getAllTaskIds()
  )
  if (result.shouldUpgrade) {
    result.weekRecord.upgradeGranted = true
    petStore.grantWeeklyUpgrade(result.weekKey)
  }
})

function handleWelcome({ name, petName }) {
  settingsStore.setProfile(name, petName)
  persistAll()
}

function persistAll() {
  saveAll({
    version: 1,
    settings: {
      childName: settingsStore.childName,
      petName: settingsStore.petName,
      petType: 'dino'
    },
    pet: {
      stage: petStore.stage,
      exp: petStore.exp,
      hunger: petStore.hunger,
      mood: petStore.mood,
      lastUpdate: petStore.lastUpdate,
      weeklyUpgradeHistory: petStore.weeklyUpgradeHistory
    },
    inventory: { ...petStore.inventory },
    checkinRecords: { ...checkinStore.records },
    weeklyRecords: { ...checkinStore.weeklyRecords },
    customTasks: [...checkinStore.customTasks]
  })
}

watch(
  () => [
    checkinStore.records,
    checkinStore.weeklyRecords,
    checkinStore.customTasks,
    petStore.stage,
    petStore.exp,
    petStore.hunger,
    petStore.mood,
    petStore.inventory,
    settingsStore.childName,
    settingsStore.petName
  ],
  () => { persistAll() },
  { deep: true }
)
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: var(--color-bg);
}

.app__content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
}

/* 宠物快捷卡片 */
.app__pet-card {
  overflow: hidden;
}

.app__pet-card-inner {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 10px 12px 0;
  padding: 12px 14px;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

.app__pet-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
  animation: float 2s ease-in-out infinite;
}

.app__pet-avatar:active {
  transform: scale(0.9);
}

.app__pet-emoji {
  font-size: 26px;
}

.app__pet-face {
  position: absolute;
  bottom: -3px;
  right: -3px;
  font-size: 16px;
  background: white;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
}

.app__pet-info {
  flex: 1;
  min-width: 0;
}

.app__pet-name {
  font-size: 15px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
}

.app__pet-stage {
  font-size: 11px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
  padding: 1px 8px;
  border-radius: 8px;
  font-weight: 600;
}

.app__pet-bars {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.app__pet-bar {
  display: flex;
  align-items: center;
  gap: 6px;
}

.app__pet-bar-label {
  font-size: 14px;
  width: 20px;
  text-align: center;
}

.app__pet-bar-track {
  flex: 1;
  height: 6px;
  background: #E8E8E8;
  border-radius: 3px;
  overflow: hidden;
}

.app__pet-bar-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.4s ease;
}

.app__pet-bar-val {
  font-size: 11px;
  font-weight: 700;
  width: 32px;
  text-align: right;
}

.text-green { color: #43A047; }
.text-yellow { color: #F9A825; }
.text-red { color: #EF5350; }

/* 过渡动画 */
.slide-down-enter-active {
  transition: all 0.3s ease;
}
.slide-down-leave-active {
  transition: all 0.2s ease;
}
.slide-down-enter-from {
  opacity: 0;
  max-height: 0;
  margin-top: 0;
}
.slide-down-enter-to {
  opacity: 1;
  max-height: 120px;
}
.slide-down-leave-from {
  opacity: 1;
  max-height: 120px;
}
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
  margin-top: 0;
}

.slide-up-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-leave-active {
  transition: all 0.15s ease;
}
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
