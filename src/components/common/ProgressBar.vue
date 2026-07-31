<template>
  <div class="progress-bar" :class="{ 'progress-bar--animated': animated }">
    <div class="progress-bar__track">
      <div
        class="progress-bar__fill"
        :style="{ width: clampedPercent + '%', background: fillColor }"
      >
        <span v-if="showLabel && percent > 10" class="progress-bar__label">
          {{ label || Math.round(percent) + '%' }}
        </span>
      </div>
    </div>
    <div v-if="showValue" class="progress-bar__value">{{ displayValue }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  percent: { type: Number, default: 0 },
  color: { type: String, default: 'var(--color-primary)' },
  height: { type: Number, default: 12 },
  showLabel: { type: Boolean, default: true },
  showValue: { type: Boolean, default: false },
  label: { type: String, default: '' },
  displayValue: { type: String, default: '' },
  animated: { type: Boolean, default: true }
})

const clampedPercent = computed(() => Math.max(0, Math.min(100, props.percent)))
const fillColor = computed(() => props.color)
</script>

<style scoped>
.progress-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.progress-bar__track {
  flex: 1;
  height: v-bind('props.height + "px"');
  background: #F0F0F0;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
}

.progress-bar__fill {
  height: 100%;
  border-radius: 20px;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-width: 0;
  position: relative;
}

.progress-bar--animated .progress-bar__fill {
  background-size: 200% 100%;
  animation: shimmer 2s ease-in-out infinite;
}

.progress-bar__label {
  font-size: 11px;
  font-weight: 700;
  color: white;
  padding-right: 8px;
  white-space: nowrap;
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);
}

.progress-bar__value {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-light);
  min-width: 40px;
  text-align: right;
}

@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
</style>
