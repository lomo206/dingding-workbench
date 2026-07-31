<template>
  <div class="count-input">
    <button class="count-input__btn count-input__btn--minus" @click="decrement" :disabled="modelValue <= min">
      −
    </button>
    <div class="count-input__value">
      <span class="count-input__num">{{ modelValue }}</span>
      <span v-if="unit" class="count-input__unit">{{ unit }}</span>
    </div>
    <button class="count-input__btn count-input__btn--plus" @click="increment" :disabled="max !== null && modelValue >= max">
      +
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Number, default: 0 },
  min: { type: Number, default: 0 },
  max: { type: Number, default: null },
  step: { type: Number, default: 1 },
  unit: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue'])

function increment() {
  const val = props.modelValue + props.step
  if (props.max !== null && val > props.max) return
  emit('update:modelValue', val)
}

function decrement() {
  const val = props.modelValue - props.step
  if (val < props.min) return
  emit('update:modelValue', val)
}
</script>

<style scoped>
.count-input {
  display: flex;
  align-items: center;
  gap: 0;
  background: #F8F8F8;
  border-radius: var(--radius-md);
  overflow: hidden;
  width: fit-content;
}

.count-input__btn {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  color: var(--color-primary);
  background: transparent;
  transition: all 0.15s ease;
}

.count-input__btn:hover:not(:disabled) {
  background: rgba(255, 140, 66, 0.1);
}

.count-input__btn:disabled {
  color: #CCC;
  cursor: not-allowed;
}

.count-input__value {
  min-width: 60px;
  text-align: center;
  padding: 0 10px;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 3px;
}

.count-input__num {
  font-size: 20px;
  font-weight: 800;
  color: var(--color-text);
}

.count-input__unit {
  font-size: 13px;
  color: var(--color-text-light);
}
</style>
