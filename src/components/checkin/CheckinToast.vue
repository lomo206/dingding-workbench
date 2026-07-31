<template>
  <Teleport to="body">
    <div class="toast-overlay" @click="$emit('close')">
      <div class="toast" @click.stop>
        <div class="toast__confetti">
          <span v-for="i in 12" :key="i" class="toast__particle" :style="particleStyle(i)">⭐</span>
        </div>
        <div class="toast__emoji">🎉</div>
        <p class="toast__message">{{ message }}</p>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  message: { type: String, default: '打卡成功！' }
})

defineEmits(['close'])

function particleStyle(i) {
  const angle = (i / 12) * 360
  const delay = Math.random() * 0.3
  return {
    '--angle': `${angle}deg`,
    '--delay': `${delay}s`,
    fontSize: `${12 + Math.random() * 12}px`
  }
}
</script>

<style scoped>
.toast-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  background: rgba(0,0,0,0.2);
  animation: fadeIn 0.2s ease;
}

.toast {
  position: relative;
  background: white;
  border-radius: var(--radius-lg);
  padding: 30px 40px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  animation: popIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}

.toast__confetti {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.toast__particle {
  position: absolute;
  top: 50%;
  left: 50%;
  animation: confetti-burst 1s var(--delay) ease-out forwards;
  opacity: 0;
}

@keyframes confetti-burst {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) rotate(0deg) translateX(0);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) rotate(calc(var(--angle))) translateX(100px);
  }
}

.toast__emoji {
  font-size: 48px;
  margin-bottom: 12px;
  animation: bounce 0.6s ease infinite;
}

.toast__message {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
}
</style>
