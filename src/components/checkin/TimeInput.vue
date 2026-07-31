<template>
  <div class="time-input">
    <div class="time-input__presets">
      <button
        v-for="opt in presetOptions"
        :key="opt"
        class="time-input__preset"
        :class="{ 'time-input__preset--active': modelValue === opt }"
        @click="select(opt)"
      >
        {{ opt }}分钟
      </button>
      <button
        class="time-input__preset time-input__preset--custom"
        :class="{ 'time-input__preset--active': isCustom }"
        @click="focusCustom"
      >
        自定义
      </button>
    </div>
    <div v-if="isCustom" class="time-input__custom">
      <input
        ref="customInput"
        type="number"
        class="time-input__custom-input"
        :value="modelValue"
        @input="onCustomInput"
        placeholder="输入分钟数"
        min="1"
      />
      <span class="time-input__unit">分钟</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  presets: { type: Array, default: () => [10, 15, 20, 30, 45, 60] }
})

const emit = defineEmits(['update:modelValue'])
const customInput = ref(null)

const presetOptions = computed(() => props.presets)
const isCustom = computed(() => !presetOptions.value.includes(props.modelValue) && props.modelValue > 0)

function select(val) {
  emit('update:modelValue', val)
}

function focusCustom() {
  nextTick(() => {
    customInput.value?.focus()
  })
}

function onCustomInput(e) {
  const val = parseInt(e.target.value) || 0
  emit('update:modelValue', Math.max(0, val))
}
</script>

<style scoped>
.time-input__presets {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.time-input__preset {
  padding: 10px 16px;
  border-radius: 20px;
  font-size: 14px;
  min-height: 40px;
  font-weight: 600;
  background: #F0F0F0;
  color: var(--color-text);
  transition: all 0.2s ease;
}

.time-input__preset:hover {
  background: #E0E0E0;
}

.time-input__preset--active {
  background: var(--color-primary);
  color: white;
}

.time-input__preset--active:hover {
  background: var(--color-primary);
}

.time-input__preset--custom {
  border: 2px dashed #CCC;
  background: transparent;
}

.time-input__preset--custom.time-input__preset--active {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.time-input__custom {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  animation: fadeIn 0.2s ease;
}

.time-input__custom-input {
  width: 80px;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
}

.time-input__unit {
  font-size: 14px;
  color: var(--color-text-light);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
