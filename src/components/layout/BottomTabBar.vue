<template>
  <nav class="tab-bar">
    <router-link
      v-for="tab in tabs"
      :key="tab.path"
      :to="tab.path"
      class="tab-bar__item"
      :class="{ 'tab-bar__item--active': isActive(tab.path) }"
    >
      <span class="tab-bar__icon">{{ tab.icon }}</span>
      <span class="tab-bar__label">{{ tab.label }}</span>
    </router-link>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  { path: '/home',   icon: '🦖', label: '首页' },
  { path: '/checkin', icon: '✅', label: '打卡' },
  { path: '/profile', icon: '👤', label: '我的' },
]

function isActive(path) {
  return route.path === path
}
</script>

<style scoped>
.tab-bar {
  display: flex;
  height: calc(var(--tab-bar-height) + var(--safe-area-bottom));
  padding-bottom: var(--safe-area-bottom);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid #F0EDE0;
  flex-shrink: 0;
}

.tab-bar__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  text-decoration: none;
  color: var(--color-text-light);
  transition: all 0.2s ease;
  min-height: var(--touch-min);
}

.tab-bar__item--active {
  color: var(--color-primary);
}

.tab-bar__icon {
  font-size: 24px;
}

.tab-bar__label {
  font-size: 11px;
  font-weight: 600;
}
</style>
