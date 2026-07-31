<template>
  <Teleport to="body">
    <div class="welcome-overlay">
      <div class="welcome">
        <div class="welcome__emoji">🦖</div>
        <h2 class="welcome__title">欢迎来到恐龙乐园！</h2>
        <p class="welcome__desc">
          每天坚持打卡，喂养你的小恐龙，让它成长为霸王龙吧！
        </p>

        <div class="welcome__form">
          <div class="welcome__field">
            <label class="welcome__label">👦 你的名字</label>
            <input
              v-model="name"
              class="welcome__input"
              placeholder="输入你的名字"
              maxlength="10"
              @keyup.enter="focusPet"
            />
          </div>
          <div class="welcome__field">
            <label class="welcome__label">🦖 给恐龙取个名字</label>
            <input
              ref="petInput"
              v-model="petName"
              class="welcome__input"
              placeholder="比如：小暴、霸王..."
              maxlength="10"
              @keyup.enter="handleConfirm"
            />
          </div>
        </div>

        <button
          class="welcome__btn"
          :disabled="!name.trim()"
          @click="handleConfirm"
        >
          🚀 开始冒险！
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['confirm'])

const name = ref('')
const petName = ref('咕咕')
const petInput = ref(null)

function focusPet() {
  petInput.value?.focus()
}

function handleConfirm() {
  if (!name.value.trim()) return
  emit('confirm', {
    name: name.value.trim(),
    petName: petName.value.trim() || '咕咕'
  })
}
</script>

<style scoped>
.welcome-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20000;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(8px);
}

.welcome {
  background: white;
  border-radius: 30px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 30px 80px rgba(0,0,0,0.3);
  max-width: 420px;
  width: 90%;
  animation: popIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.welcome__emoji {
  font-size: 72px;
  margin-bottom: 16px;
  animation: float 2s ease-in-out infinite;
}

.welcome__title {
  font-size: 24px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.welcome__desc {
  font-size: 15px;
  color: var(--color-text-light);
  margin-bottom: 28px;
  line-height: 1.5;
}

.welcome__form {
  text-align: left;
  margin-bottom: 24px;
}

.welcome__field {
  margin-bottom: 16px;
}

.welcome__label {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.welcome__input {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 2px solid #E8E8E8;
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
}

.welcome__input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 140, 66, 0.15);
}

.welcome__btn {
  display: block;
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
  border-radius: var(--radius-md);
  font-size: 18px;
  font-weight: 800;
  box-shadow: 0 4px 0 #E07030;
  transition: all 0.2s ease;
}

.welcome__btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #E07030;
}

.welcome__btn:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #E07030;
}

.welcome__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
