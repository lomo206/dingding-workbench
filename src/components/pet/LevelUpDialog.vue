<template>
  <Teleport to="body">
    <div class="levelup-overlay" @click="$emit('close')">
      <div class="levelup" @click.stop>
        <!-- 光芒动画 -->
        <div class="levelup__rays">
          <div v-for="i in 16" :key="i" class="levelup__ray" :style="{ '--i': i }"></div>
        </div>

        <!-- 星星粒子 -->
        <div class="levelup__stars">
          <span v-for="i in 20" :key="i" class="levelup__star" :style="starStyle(i)">⭐</span>
        </div>

        <!-- 主体内容 -->
        <div class="levelup__body">
          <div class="levelup__emoji">{{ stageEmoji }}</div>
          <h2 class="levelup__title">
            <template v-if="isWeeklyBonus">🎊 太厉害了！</template>
            <template v-else>🎉 恭喜升级！</template>
          </h2>
          <p class="levelup__desc">{{ description }}</p>
          <div class="levelup__stage-badge">{{ stageName }}</div>
          <button class="levelup__btn" @click="$emit('close')">
            继续加油！💪
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  stageInfo: { type: Object, default: null }
})

defineEmits(['close'])

const stageEmoji = computed(() => props.stageInfo?.emoji || '🐣')
const stageName = computed(() => props.stageInfo?.name || '未知')
const isWeeklyBonus = computed(() => props.stageInfo?.weeklyBonus || false)

const description = computed(() => {
  if (isWeeklyBonus) return '这周每天都有打卡，宠物获得额外奖励！'
  return props.stageInfo?.description || '你的宠物成长了！'
})

function starStyle(i) {
  const angle = Math.random() * 360
  const distance = 80 + Math.random() * 150
  const delay = Math.random() * 2
  const size = 10 + Math.random() * 20
  return {
    '--angle': `${angle}deg`,
    '--distance': `${distance}px`,
    '--delay': `${delay}s`,
    fontSize: `${size}px`
  }
}
</script>

<style scoped>
.levelup-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  background: rgba(0,0,0,0.5);
  animation: fadeIn 0.3s ease;
  backdrop-filter: blur(4px);
}

.levelup {
  position: relative;
  background: white;
  border-radius: 30px;
  padding: 0;
  box-shadow: 0 30px 80px rgba(0,0,0,0.3);
  animation: popIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  max-width: 400px;
  width: 90%;
}

.levelup__rays {
  position: absolute;
  inset: -20px;
  animation: glow-pulse 2s ease-in-out infinite;
}

.levelup__ray {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 100px;
  background: linear-gradient(to top, rgba(255, 217, 61, 0.6), transparent);
  transform-origin: bottom center;
  transform: translate(-50%, -100%) rotate(calc(var(--i) * 22.5deg));
  animation: ray-fade 1.5s ease-in-out infinite;
  animation-delay: calc(var(--i) * 0.1s);
}

@keyframes glow-pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

@keyframes ray-fade {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.8; }
}

.levelup__stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.levelup__star {
  position: absolute;
  top: 50%;
  left: 50%;
  animation: star-fly 2s var(--delay) ease-out infinite;
  opacity: 0;
}

@keyframes star-fly {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) rotate(0deg) translateX(0);
  }
  20% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) rotate(calc(var(--angle))) translateX(var(--distance));
  }
}

.levelup__body {
  position: relative;
  z-index: 1;
  padding: 40px 30px;
  text-align: center;
}

.levelup__emoji {
  font-size: 80px;
  margin-bottom: 16px;
  animation: bounce 0.6s ease infinite;
}

.levelup__title {
  font-size: 26px;
  font-weight: 900;
  color: var(--color-text);
  margin-bottom: 8px;
}

.levelup__desc {
  font-size: 15px;
  color: var(--color-text-light);
  margin-bottom: 16px;
  line-height: 1.5;
}

.levelup__stage-badge {
  display: inline-block;
  background: linear-gradient(135deg, #FFD93D, #FF8C42);
  color: white;
  padding: 6px 24px;
  border-radius: 20px;
  font-size: 18px;
  font-weight: 800;
  margin-bottom: 24px;
  box-shadow: 0 4px 15px rgba(67, 160, 71, 0.3);
}

.levelup__btn {
  display: block;
  margin: 0 auto;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
  padding: 14px 40px;
  border-radius: var(--radius-md);
  font-size: 18px;
  font-weight: 800;
  box-shadow: 0 4px 0 #2E7D32, 0 8px 20px rgba(67, 160, 71, 0.3);
  transition: all 0.2s ease;
}

.levelup__btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #2E7D32, 0 12px 25px rgba(67, 160, 71, 0.4);
}

.levelup__btn:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #2E7D32;
}
</style>
