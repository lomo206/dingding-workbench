<template>
  <nav class="sidebar">
    <div class="sidebar__header">
      <div class="sidebar__logo">🦖</div>
      <div class="sidebar__title">恐龙乐园</div>
    </div>

    <div class="sidebar__nav">
      <router-link
        v-for="item in navItems"
        :key="item.route"
        :to="item.route"
        class="sidebar__item"
        :class="{ 'sidebar__item--active': isActive(item.route) }"
      >
        <span class="sidebar__item-icon">{{ item.icon }}</span>
        <span class="sidebar__item-label">{{ item.label }}</span>
        <span v-if="item.badge" class="sidebar__badge">{{ item.badge }}</span>
      </router-link>
    </div>

    <router-link to="/pet" class="sidebar__pet-section">
      <div class="sidebar__pet-label">🦖 我的恐龙</div>
      <div class="sidebar__pet-name">{{ petStore.currentStageInfo.emoji }} {{ settingsStore.petName }}</div>
      <div class="sidebar__pet-stage">{{ petStore.currentStageInfo.name }}期</div>
      <div class="sidebar__pet-hint">点击查看 →</div>
    </router-link>

    <div class="sidebar__food-section">
      <div class="sidebar__food-label">🎒 食物背包</div>
      <div class="sidebar__food-items">
        <div class="sidebar__food-item" v-for="(count, type) in petStore.inventory" :key="type">
          <span class="sidebar__food-emoji">{{ foodEmoji[type] }}</span>
          <span class="sidebar__food-count">×{{ count }}</span>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { usePetStore } from '@/stores/pet'
import { useSettingsStore } from '@/stores/settings'

const route = useRoute()
const petStore = usePetStore()
const settingsStore = useSettingsStore()

const foodEmoji = { apple: '🍎', bone: '🍖', cake: '🎂' }

const navItems = [
  { route: '/daily',   icon: '🦕', label: '每日计划' },
  { route: '/chinese', icon: '🦎', label: '语文学习' },
  { route: '/math',    icon: '🦴', label: '数学学习' },
  { route: '/english', icon: '🐊', label: '英语学习' },
]

function isActive(path) {
  return route.path === path
}
</script>

<style scoped>
.sidebar {
  width: 230px;
  min-width: 230px;
  height: 100vh;
  background: var(--color-sidebar);
  border-right: 2px solid #C8E6C9;
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow-y: auto;
  box-shadow: 2px 0 20px rgba(0,0,0,0.04);
}

.sidebar__header {
  padding: 24px 20px 20px;
  text-align: center;
  border-bottom: 1px solid #C8E6C9;
}

.sidebar__logo {
  font-size: 42px;
  margin-bottom: 6px;
  animation: float 3s ease-in-out infinite;
}

.sidebar__title {
  font-size: 18px;
  font-weight: 900;
  color: var(--color-primary);
  letter-spacing: 2px;
}

.sidebar__nav {
  padding: 12px 12px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  text-decoration: none;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
  transition: all 0.2s ease;
  position: relative;
}

.sidebar__item:hover {
  background: #C8E6C9;
  color: var(--color-primary);
}

.sidebar__item--active {
  background: linear-gradient(135deg, #C8E6C9, #A5D6A7);
  color: var(--color-primary);
  font-weight: 700;
  box-shadow: 0 2px 8px rgba(67, 160, 71, 0.15);
}

.sidebar__item--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 60%;
  background: var(--color-primary);
  border-radius: 0 4px 4px 0;
}

.sidebar__item-icon {
  font-size: 20px;
  width: 28px;
  text-align: center;
}

.sidebar__badge {
  margin-left: auto;
  background: var(--color-danger);
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 10px;
}

.sidebar__pet-section {
  padding: 16px 20px;
  border-top: 1px solid #C8E6C9;
  text-align: center;
  text-decoration: none;
  display: block;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 0;
}

.sidebar__pet-section:hover {
  background: #C8E6C9;
}

.sidebar__pet-label {
  font-size: 12px;
  color: var(--color-text-light);
  margin-bottom: 6px;
}

.sidebar__pet-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 2px;
}

.sidebar__pet-stage {
  font-size: 12px;
  color: var(--color-primary);
  background: #C8E6C9;
  display: inline-block;
  padding: 2px 10px;
  border-radius: 10px;
  font-weight: 600;
  margin-bottom: 6px;
}

.sidebar__pet-hint {
  font-size: 11px;
  color: var(--color-text-light);
  margin-top: 4px;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.sidebar__pet-section:hover .sidebar__pet-hint {
  opacity: 1;
}

.sidebar__food-section {
  padding: 0 20px 20px;
}

.sidebar__food-label {
  font-size: 12px;
  color: var(--color-text-light);
  margin-bottom: 8px;
}

.sidebar__food-items {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.sidebar__food-item {
  display: flex;
  align-items: center;
  gap: 4px;
  background: #F8F8F8;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.sidebar__food-emoji {
  font-size: 18px;
}

.sidebar__food-count {
  color: var(--color-text-light);
}
</style>
