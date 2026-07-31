<template>
  <div class="profile">
    <!-- 用户信息头部 -->
    <div class="profile__header">
      <div class="profile__avatar">🦖</div>
      <div class="profile__info">
        <h3 class="profile__name">{{ settingsStore.childName || '小朋友' }}</h3>
        <p class="profile__pet">
          {{ petStore.currentStageInfo.emoji }}
          {{ settingsStore.petName || '霸王龙' }}
          · {{ petStore.currentStageInfo.name }}
        </p>
      </div>
      <div class="profile__level">
        <span class="profile__level-badge">{{ petStore.currentStageInfo.name }}</span>
      </div>
    </div>

    <!-- 统计卡片 -->
    <StatsCard />

    <!-- 设置面板 -->
    <SettingsPanel />

    <!-- 关于 -->
    <div class="profile__about">
      <p>🦖 恐龙打卡 v1.0 · 每天打卡，养大你的恐龙！</p>
    </div>
  </div>
</template>

<script setup>
import { useSettingsStore } from '@/stores/settings'
import { usePetStore } from '@/stores/pet'
import StatsCard from '@/components/profile/StatsCard.vue'
import SettingsPanel from '@/components/profile/SettingsPanel.vue'

const settingsStore = useSettingsStore()
const petStore = usePetStore()
</script>

<style scoped>
.profile {
  padding: 0 0 100px;
}

.profile__header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  margin-bottom: 16px;
}

.profile__avatar {
  font-size: 48px;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #FFF0E0, #FFE0C0);
  border-radius: 50%;
  flex-shrink: 0;
}

.profile__info {
  flex: 1;
}

.profile__name {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-text);
  margin-bottom: 2px;
}

.profile__pet {
  font-size: 14px;
  color: var(--color-text-light);
  font-weight: 600;
}

.profile__level-badge {
  display: inline-block;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
  padding: 4px 14px;
  border-radius: 14px;
  font-size: 13px;
  font-weight: 700;
}

.profile__about {
  text-align: center;
  padding: 20px;
  font-size: 12px;
  color: var(--color-text-light);
}
</style>
