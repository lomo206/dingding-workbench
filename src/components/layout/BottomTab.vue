<template>
  <nav class="tab-bar">
    <router-link
      v-for="item in tabs"
      :key="item.route"
      :to="item.route"
      class="tab-bar__item"
      :class="{ 'tab-bar__item--active': isActive(item.route) }"
    >
      <span class="tab-bar__icon">{{ item.icon }}</span>
      <span class="tab-bar__label">{{ item.label }}</span>
    </router-link>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  { route: '/daily',   icon: '🦕', label: '打卡' },
  { route: '/chinese', icon: '🦎', label: '语文' },
  { route: '/math',    icon: '🦴', label: '数学' },
  { route: '/english', icon: '🐊', label: '英语' },
  { route: '/pet',     icon: '🦖', label: '宠物' },
]

function isActive(path) {
  return route.path === path
}
</script>

<style scoped>
.tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: var(--tab-bar-height);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: white;
  border-top: 1px solid #C8E6C9;
  box-shadow: 0 -2px 12px rgba(0,0,0,0.04);
  flex-shrink: 0;
  position: relative;
  z-index: 100;
}

.tab-bar__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  flex: 1;
  height: 100%;
  text-decoration: none;
  color: var(--color-text-light);
  transition: all 0.2s ease;
  position: relative;
  padding-top: 4px;
}

.tab-bar__item--active {
  color: var(--color-primary);
}

.tab-bar__item--active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: var(--color-primary);
  border-radius: 0 0 3px 3px;
}

.tab-bar__icon {
  font-size: 22px;
  transition: transform 0.2s ease;
}

.tab-bar__item--active .tab-bar__icon {
  transform: scale(1.15);
}

.tab-bar__label {
  font-size: 11px;
  font-weight: 600;
}
</style>
