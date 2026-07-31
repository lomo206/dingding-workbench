<template>
  <button
    class="base-btn"
    :class="[
      `base-btn--${variant}`,
      `base-btn--${size}`,
      { 'base-btn--disabled': disabled, 'base-btn--block': block }
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <span v-if="icon" class="base-btn__icon">{{ icon }}</span>
    <span v-if="$slots.default" class="base-btn__text"><slot /></span>
  </button>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'primary' }, // primary | success | danger | ghost
  size: { type: String, default: 'md' },         // sm | md | lg
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
  icon: { type: String, default: '' }
})

defineEmits(['click'])
</script>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: var(--radius-md);
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
  user-select: none;
  white-space: nowrap;
}

.base-btn:active:not(.base-btn--disabled) {
  transform: translateY(2px);
  box-shadow: 0 2px 0 rgba(0,0,0,0.1) !important;
}

.base-btn--sm { padding: 6px 14px; font-size: 13px; }
.base-btn--md { padding: 10px 22px; font-size: 15px; }
.base-btn--lg { padding: 14px 30px; font-size: 17px; }

.base-btn--block { width: 100%; }

.base-btn--primary {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #FFF;
  box-shadow: 0 4px 0 #E07030, 0 6px 15px rgba(255, 140, 66, 0.3);
}
.base-btn--primary:hover:not(.base-btn--disabled) {
  box-shadow: 0 6px 0 #E07030, 0 8px 20px rgba(255, 140, 66, 0.4);
  transform: translateY(-1px);
}

.base-btn--success {
  background: linear-gradient(135deg, var(--color-success), var(--color-success-light));
  color: #FFF;
  box-shadow: 0 4px 0 #4DA85A, 0 6px 15px rgba(107, 203, 119, 0.3);
}
.base-btn--success:hover:not(.base-btn--disabled) {
  box-shadow: 0 6px 0 #4DA85A, 0 8px 20px rgba(107, 203, 119, 0.4);
  transform: translateY(-1px);
}

.base-btn--danger {
  background: linear-gradient(135deg, var(--color-danger), var(--color-danger-light));
  color: #FFF;
  box-shadow: 0 4px 0 #D05555, 0 6px 15px rgba(255, 107, 107, 0.3);
}

.base-btn--ghost {
  background: transparent;
  color: var(--color-text);
  border: 2px solid #E0E0E0;
}
.base-btn--ghost:hover:not(.base-btn--disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: rgba(255, 140, 66, 0.05);
}

.base-btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  filter: grayscale(30%);
}

.base-btn__icon { font-size: 1.2em; line-height: 1; }
</style>
