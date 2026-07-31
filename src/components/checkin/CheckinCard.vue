<template>
  <div class="checkin-card" :class="{ 'checkin-card--done': done }">
    <div class="checkin-card__inner">
      <div class="checkin-card__header">
        <span class="checkin-card__icon">{{ task.icon }}</span>
        <div class="checkin-card__info">
          <h4 class="checkin-card__name">{{ task.name }}</h4>
          <p v-if="task.target" class="checkin-card__target">
            目标：{{ task.target }}{{ task.unit }}
          </p>
        </div>
        <div v-if="done" class="checkin-card__check">✅</div>
        <div v-else class="checkin-card__pending">⏳</div>
      </div>

      <div v-if="!done" class="checkin-card__input">
        <!-- 布尔类型：直接打卡按钮 -->
        <template v-if="task.inputType === 'boolean'">
          <button class="checkin-card__submit-btn" @click="handleCheckin(null)">
            📝 打卡完成！
          </button>
        </template>

        <!-- 数量输入 -->
        <template v-else-if="task.inputType === 'count'">
          <div class="checkin-card__input-row">
            <CountInput v-model="countValue" :unit="task.unit" :min="0" />
            <button
              class="checkin-card__submit-btn checkin-card__submit-btn--sm"
              :disabled="countValue <= 0"
              @click="handleCheckin(countValue)"
            >
              ✅ 打卡
            </button>
          </div>
        </template>

        <!-- 时长输入 -->
        <template v-else-if="task.inputType === 'time'">
          <TimeInput v-model="timeValue" />
          <button
            class="checkin-card__submit-btn checkin-card__submit-btn--sm"
            :disabled="timeValue <= 0"
            @click="handleCheckin(timeValue)"
            style="margin-top: 8px"
          >
            ✅ 打卡
          </button>
        </template>

        <!-- 文本输入 -->
        <template v-else-if="task.inputType === 'text'">
          <div class="checkin-card__input-row">
            <input
              v-model="textValue"
              :placeholder="task.hint || '输入内容...'"
              class="checkin-card__text-input"
              @keyup.enter="handleCheckin(textValue)"
            />
            <button
              class="checkin-card__submit-btn checkin-card__submit-btn--sm"
              :disabled="!textValue.trim()"
              @click="handleCheckin(textValue)"
            >
              ✅ 打卡
            </button>
          </div>
        </template>
      </div>

      <div v-else class="checkin-card__done-section">
        <p class="checkin-card__done-text">
          <template v-if="task.inputType === 'boolean'">已完成</template>
          <template v-else-if="task.inputType === 'count'">{{ doneValue }}{{ task.unit }}</template>
          <template v-else-if="task.inputType === 'time'">{{ doneValue }}分钟</template>
          <template v-else>{{ doneValue }}</template>
        </p>
        <button class="checkin-card__undo-btn" @click="handleUndo">↩ 撤销</button>
      </div>
    </div>

    <!-- 奖励提示 -->
    <div class="checkin-card__reward">
      <span>奖励：{{ rewardEmoji }} ×1 + {{ task.reward.exp }}经验</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCheckinStore } from '@/stores/checkin'
import CountInput from './CountInput.vue'
import TimeInput from './TimeInput.vue'

const props = defineProps({
  task: { type: Object, required: true }
})

const checkinStore = useCheckinStore()

const countValue = ref(0)
const timeValue = ref(0)
const textValue = ref('')

const done = computed(() => checkinStore.isTaskDone(props.task.id))
const doneValue = computed(() => checkinStore.getTaskValue(props.task.id))

const rewardEmoji = computed(() => {
  const map = { apple: '🍎', bone: '🦴', cake: '🎂' }
  return map[props.task.reward.food] || '🎁'
})

function handleCheckin(value) {
  checkinStore.doCheckin(props.task.id, value)
}

function handleUndo() {
  checkinStore.undoCheckin(props.task.id)
}
</script>

<style scoped>
.checkin-card {
  background: var(--color-card-bg);
  border-radius: var(--radius-lg);
  padding: 0;
  box-shadow: var(--shadow-card);
  transition: all 0.3s ease;
  overflow: hidden;
  border: 2px solid transparent;
}

.checkin-card:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-2px);
}

.checkin-card--done {
  border-color: var(--color-success);
  background: linear-gradient(135deg, #F0FFF0, #FFFFFF);
}

.checkin-card__inner {
  padding: 18px;
}

.checkin-card__header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.checkin-card__icon {
  font-size: 28px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.checkin-card__info {
  flex: 1;
  min-width: 0;
}

.checkin-card__name {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 2px;
}

.checkin-card__target {
  font-size: 12px;
  color: var(--color-text-light);
}

.checkin-card__check,
.checkin-card__pending {
  font-size: 24px;
  flex-shrink: 0;
}

.checkin-card__input {
  padding-top: 4px;
}

.checkin-card__input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.checkin-card__text-input {
  flex: 1;
  min-width: 120px;
}

.checkin-card__submit-btn {
  background: linear-gradient(135deg, var(--color-success), var(--color-success-light));
  color: white;
  padding: 12px 24px;
  border-radius: var(--radius-sm);
  font-size: 15px;
  font-weight: 700;
  box-shadow: 0 3px 0 #4DA85A;
  transition: all 0.15s ease;
  white-space: nowrap;
  min-height: var(--touch-min);
}

.checkin-card__submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 0 #4DA85A;
}

.checkin-card__submit-btn:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #4DA85A;
}

.checkin-card__submit-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.checkin-card__submit-btn--sm {
  padding: 8px 16px;
  font-size: 14px;
}

.checkin-card__done-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 4px;
}

.checkin-card__done-text {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-success);
}

.checkin-card__undo-btn {
  font-size: 13px;
  color: var(--color-text-light);
  background: transparent;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.2s ease;
  min-height: var(--touch-min);
}

.checkin-card__undo-btn:hover {
  color: var(--color-danger);
  background: rgba(255, 107, 107, 0.1);
}

.checkin-card__reward {
  padding: 8px 18px;
  background: #FFFDF5;
  border-top: 1px solid #F5F0E0;
  font-size: 12px;
  color: var(--color-text-light);
  text-align: right;
}
</style>
