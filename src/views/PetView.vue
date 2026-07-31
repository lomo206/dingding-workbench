<template>
  <div class="pet-view">
    <!-- 恐龙展示主区域 -->
    <div class="pet-stage">
      <!-- 背景装饰 -->
      <div class="pet-stage__bg">
        <span class="pet-stage__leaf" v-for="i in 8" :key="i" :style="leafStyle(i)">🌿</span>
      </div>

      <!-- 戳一戳提示 -->
      <div class="pet-stage__poke-hint" :class="{ 'pet-stage__poke-hint--hidden': pokeCount > 0 }">
        👆 戳一戳我！
      </div>

      <!-- 恐龙蛋 / 恐龙展示 -->
      <div
        class="pet-stage__creature"
        :class="[creatureClass, { 'pet-stage__creature--poking': isPoking }]"
        @click="handlePoke"
      >
        <div class="pet-stage__egg-shell" v-if="isEgg">
          <div class="pet-stage__egg-crack" :class="{ 'pet-stage__egg-crack--active': eggCracking }">
            <span class="pet-stage__egg-emoji">🥚</span>
          </div>
        </div>
        <div class="pet-stage__dino" v-else>
          <span class="pet-stage__dino-emoji">{{ petStore.currentStageInfo.emoji }}</span>
          <div class="pet-stage__shadow"></div>
        </div>

        <!-- 喂食反馈粒子 -->
        <div class="pet-stage__particles">
          <span
            v-for="p in particles"
            :key="p.id"
            class="pet-stage__particle"
            :style="{ '--x': p.x + 'px', '--y': p.y + 'px', '--emoji': p.emoji }"
          ></span>
        </div>

        <!-- 心情粒子（戳一戳时） -->
        <div class="pet-stage__mood-particles" v-if="moodParticles.length">
          <span
            v-for="mp in moodParticles"
            :key="mp.id"
            class="pet-stage__mood-particle"
            :style="{ '--x': mp.x + 'px', '--y': mp.y + 'px' }"
          >{{ mp.emoji }}</span>
        </div>

        <!-- 反馈文字气泡 -->
        <div v-if="feedReaction" class="pet-stage__reaction" :class="reactionClass" :key="feedReactionKey">
          {{ feedReaction }}
        </div>
      </div>
    </div>

    <!-- 状态信息 -->
    <div class="pet-info">
      <div class="pet-info__name">
        <span class="pet-info__emoji">{{ petStore.currentStageInfo.emoji }}</span>
        <span class="pet-info__text">{{ settingsStore.petName || '霸王龙' }}</span>
        <button class="pet-info__edit-btn" @click="showRename = true" title="修改名字">
          ✏️
        </button>
        <span class="pet-info__stage-badge">{{ petStore.currentStageInfo.name }}</span>
      </div>

      <!-- 心情描述 -->
      <div class="pet-info__mood-desc" :class="moodDescClass">
        {{ moodDescription }}
      </div>

      <!-- 状态条 -->
      <div class="pet-info__stats">
        <div class="pet-info__stat">
          <div class="pet-info__stat-header">
            <span>🍖 饱食度</span>
            <span :class="hungerTextClass">{{ petStore.hunger }}%</span>
          </div>
          <ProgressBar :percent="petStore.hunger" :color="hungerColor" :height="12" :show-label="false" />
        </div>
        <div class="pet-info__stat">
          <div class="pet-info__stat-header">
            <span>💚 心情</span>
            <span :class="moodTextClass">{{ petStore.mood }}%</span>
          </div>
          <ProgressBar :percent="petStore.mood" :color="moodColor" :height="12" :show-label="false" />
        </div>
        <div class="pet-info__stat">
          <div class="pet-info__stat-header">
            <span>⭐ 经验</span>
            <span>{{ petStore.exp }} / {{ petStore.nextStage?.minExp || 'MAX' }}</span>
          </div>
          <ProgressBar :percent="petStore.stageProgress" color="#9B59B6" :height="12" :show-label="false" />
        </div>
      </div>
    </div>

    <!-- 喂食互动区 -->
    <div class="feed-zone">
      <h4 class="feed-zone__title">🍽️ 喂食互动区</h4>
      <p class="feed-zone__hint">点击食物喂给恐龙吃，戳一戳恐龙也会很开心哦！</p>

      <div class="feed-zone__items">
        <button
          v-for="food in foodList"
          :key="food.type"
          class="feed-btn"
          :class="{ 'feed-btn--empty': petStore.inventory[food.type] <= 0 }"
          :disabled="petStore.inventory[food.type] <= 0"
          @click="handleFeed(food)"
        >
          <span class="feed-btn__emoji">{{ food.emoji }}</span>
          <div class="feed-btn__info">
            <span class="feed-btn__name">{{ food.name }}</span>
            <span class="feed-btn__effect">饱食+{{ food.hungerRestore }} 心情+{{ food.moodBoost }}</span>
          </div>
          <span class="feed-btn__count">×{{ petStore.inventory[food.type] || 0 }}</span>
        </button>
      </div>

      <div v-if="totalFood === 0" class="feed-zone__empty">
        😢 还没有食物哦，快去打卡获取吧！
      </div>
    </div>

    <!-- 成长阶段展示 -->
    <div class="stages">
      <h4 class="stages__title">🦖 成长之路</h4>
      <div class="stages__track">
        <div
          v-for="(s, idx) in petStages"
          :key="s.id"
          class="stages__node"
          :class="{
            'stages__node--reached': petStore.exp >= s.minExp,
            'stages__node--current': petStore.stage === s.id
          }"
        >
          <div class="stages__node-dot">
            <span>{{ s.emoji }}</span>
          </div>
          <div class="stages__node-name">{{ s.name }}</div>
          <div class="stages__node-exp">{{ s.minExp }}exp</div>
          <div v-if="idx < petStages.length - 1" class="stages__node-line" :class="{
            'stages__node-line--done': petStore.exp >= petStages[idx + 1].minExp
          }"></div>
        </div>
      </div>
    </div>

    <!-- 改名弹窗 -->
    <Teleport to="body">
      <div v-if="showRename" class="rename-overlay" @click.self="cancelRename">
        <div class="rename-dialog">
          <div class="rename-dialog__emoji">🦖</div>
          <h3 class="rename-dialog__title">修改恐龙名字</h3>
          <p class="rename-dialog__hint">给你的小恐龙取个新名字吧！</p>
          <input
            ref="renameInput"
            v-model="renameValue"
            class="rename-dialog__input"
            :placeholder="settingsStore.petName"
            maxlength="10"
            @keyup.enter="confirmRename"
          />
          <div class="rename-dialog__btns">
            <button class="rename-dialog__btn rename-dialog__btn--cancel" @click="cancelRename">取消</button>
            <button class="rename-dialog__btn rename-dialog__btn--confirm" @click="confirmRename">✅ 确定</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { usePetStore } from '@/stores/pet'
import { useSettingsStore } from '@/stores/settings'
import { petStages, foodTypes } from '@/data/petStages'
import ProgressBar from '@/components/common/ProgressBar.vue'

const petStore = usePetStore()
const settingsStore = useSettingsStore()

const particles = ref([])
const moodParticles = ref([])
const feedReaction = ref('')
const feedReactionKey = ref(0)
const eggCracking = ref(false)
const isPoking = ref(false)
const pokeCount = ref(0)
const reactionType = ref('feed') // 'feed' | 'poke'
let particleId = 0
let moodParticleId = 0

// 改名相关
const showRename = ref(false)
const renameValue = ref('')
const renameInput = ref(null)

const isEgg = computed(() => petStore.stage === 'baby')

const creatureClass = computed(() => {
  if (petStore.hunger <= 0) return 'pet-stage__creature--starving'
  if (petStore.mood >= 80) return 'pet-stage__creature--happy'
  if (petStore.mood < 30) return 'pet-stage__creature--sad'
  return ''
})

const reactionClass = computed(() => {
  return reactionType.value === 'poke' ? 'pet-stage__reaction--poke' : ''
})

// 心情描述
const moodDescription = computed(() => {
  if (petStore.mood >= 80) return '😊 心情超好！蹦蹦跳跳中~'
  if (petStore.mood >= 60) return '🙂 心情不错，很满足~'
  if (petStore.mood >= 40) return '😐 心情一般，有点无聊...'
  if (petStore.mood >= 20) return '😟 心情不太好，想要关注...'
  if (petStore.mood > 0) return '😢 心情很差，快来陪陪我！'
  return '😭 好难过...请喂喂我吧！'
})

const moodDescClass = computed(() => {
  if (petStore.mood >= 80) return 'mood-desc--great'
  if (petStore.mood >= 40) return 'mood-desc--ok'
  return 'mood-desc--bad'
})

const hungerColor = computed(() => {
  if (petStore.hunger >= 60) return '#66BB6A'
  if (petStore.hunger >= 30) return '#FFCA28'
  return '#EF5350'
})

const hungerTextClass = computed(() => {
  if (petStore.hunger >= 60) return 'text-green'
  if (petStore.hunger >= 30) return 'text-yellow'
  return 'text-red'
})

const moodColor = computed(() => {
  if (petStore.mood >= 60) return '#66BB6A'
  if (petStore.mood >= 30) return '#FFCA28'
  return '#EF5350'
})

const moodTextClass = computed(() => {
  if (petStore.mood >= 60) return 'text-green'
  if (petStore.mood >= 30) return 'text-yellow'
  return 'text-red'
})

const foodList = computed(() =>
  Object.entries(foodTypes).map(([type, info]) => ({ type, ...info }))
)

const totalFood = computed(() =>
  Object.values(petStore.inventory).reduce((s, c) => s + c, 0)
)

// ===== 戳一戳 =====
function handlePoke() {
  // 防止连续快速点击
  if (isPoking.value) return
  isPoking.value = true
  pokeCount.value++
  reactionType.value = 'poke'

  // 抖动动画
  setTimeout(() => { isPoking.value = false }, 500)

  // 心情微增
  petStore.mood = Math.min(100, petStore.mood + 1)

  // 心情粒子
  spawnMoodParticles()

  // 心情反馈
  const pokeReactions = getPokeReactions()
  feedReaction.value = pokeReactions[Math.floor(Math.random() * pokeReactions.length)]
  feedReactionKey.value++

  setTimeout(() => { feedReaction.value = '' }, 2000)
}

function getPokeReactions() {
  if (petStore.mood >= 80) return ['嘻嘻！好痒~😆', '哈哈哈！别戳啦！🤣', '好开心呀！💚', '再戳一下！🦖']
  if (petStore.mood >= 60) return ['嗯？谁戳我？🤔', '嘿嘿，有意思~🙂', '你好呀！👋', '戳得真舒服~😌']
  if (petStore.mood >= 30) return ['唔...干嘛呀😐', '好吧，陪你玩~😶', '戳醒了...😴', '有点无聊呢...🫤']
  return ['呜呜...别戳了😢', '我好难过...💔', '想要好吃的...🍖', '陪陪我好不好...🥺']
}

function spawnMoodParticles() {
  const moodEmojis = ['💚', '💕', '✨', '🌟', '💫', '🦋']
  const newParticles = []
  for (let i = 0; i < 6; i++) {
    newParticles.push({
      id: ++moodParticleId,
      x: (Math.random() - 0.5) * 140,
      y: -(30 + Math.random() * 100),
      emoji: moodEmojis[Math.floor(Math.random() * moodEmojis.length)]
    })
  }
  moodParticles.value = newParticles
  setTimeout(() => { moodParticles.value = [] }, 1200)
}

// ===== 喂食 =====
function handleFeed(food) {
  const result = petStore.feed(food.type)
  if (!result.success) return

  reactionType.value = 'feed'

  if (isEgg.value) {
    eggCracking.value = true
    setTimeout(() => { eggCracking.value = false }, 600)
  }

  spawnParticles(food.emoji)

  const reactions = [
    '吼吼！好吃！😋',
    '再来一个！🦖',
    '好开心！💚',
    '谢谢主人！❤️',
    '美味！😆',
  ]
  feedReaction.value = reactions[Math.floor(Math.random() * reactions.length)]
  feedReactionKey.value++

  setTimeout(() => { feedReaction.value = '' }, 2000)
}

function spawnParticles(emoji) {
  const newParticles = []
  for (let i = 0; i < 8; i++) {
    newParticles.push({
      id: ++particleId,
      x: (Math.random() - 0.5) * 120,
      y: -(40 + Math.random() * 80),
      emoji
    })
  }
  particles.value = newParticles
  setTimeout(() => { particles.value = [] }, 1000)
}

// ===== 改名 =====
function confirmRename() {
  const name = renameValue.value.trim()
  if (name) {
    settingsStore.setPetName(name)
  }
  showRename.value = false
  renameValue.value = ''
}

function cancelRename() {
  showRename.value = false
  renameValue.value = ''
}

// 弹窗打开时自动聚焦
import { watch } from 'vue'
watch(showRename, async (val) => {
  if (val) {
    await nextTick()
    renameInput.value?.focus()
  }
})

function leafStyle(i) {
  return {
    top: `${10 + Math.random() * 80}%`,
    left: `${5 + Math.random() * 90}%`,
    fontSize: `${16 + Math.random() * 20}px`,
    opacity: 0.3 + Math.random() * 0.3,
    animationDelay: `${Math.random() * 3}s`
  }
}
</script>

<style scoped>
.pet-view {
  padding: 12px;
  padding-bottom: 20px;
}

/* ===== 恐龙展示区 ===== */
.pet-stage {
  position: relative;
  height: 260px;
  background: linear-gradient(180deg, #E8F5E9 0%, #C8E6C9 40%, #A5D6A7 100%);
  border-radius: var(--radius-lg);
  margin-bottom: 20px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pet-stage__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.pet-stage__leaf {
  position: absolute;
  animation: leaf-sway 4s ease-in-out infinite;
}

@keyframes leaf-sway {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}

/* 戳一戳提示 */
.pet-stage__poke-hint {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  font-weight: 700;
  color: #43A047;
  background: rgba(255,255,255,0.85);
  padding: 4px 16px;
  border-radius: 20px;
  z-index: 5;
  animation: hint-pulse 1.5s ease-in-out infinite;
  transition: opacity 0.3s ease;
}

.pet-stage__poke-hint--hidden {
  opacity: 0;
  pointer-events: none;
}

@keyframes hint-pulse {
  0%, 100% { opacity: 0.7; transform: translateX(-50%) translateY(0); }
  50% { opacity: 1; transform: translateX(-50%) translateY(-3px); }
}

.pet-stage__creature {
  position: relative;
  z-index: 2;
  cursor: pointer;
  transition: transform 0.1s ease;
}

.pet-stage__creature:hover {
  transform: scale(1.05);
}

.pet-stage__creature:active {
  transform: scale(0.95);
}

/* 戳一戳抖动 */
.pet-stage__creature--poking {
  animation: poke-shake 0.4s ease !important;
}

@keyframes poke-shake {
  0%, 100% { transform: translateX(0); }
  10% { transform: translateX(-8px) rotate(-3deg); }
  20% { transform: translateX(8px) rotate(3deg); }
  30% { transform: translateX(-6px) rotate(-2deg); }
  40% { transform: translateX(6px) rotate(2deg); }
  50% { transform: translateX(-3px) rotate(-1deg); }
  60% { transform: translateX(3px) rotate(1deg); }
  70% { transform: translateX(-1px); }
  100% { transform: translateX(0); }
}

.pet-stage__creature--happy .pet-stage__dino-emoji {
  animation: dino-bounce 0.6s ease infinite;
}

.pet-stage__creature--sad .pet-stage__dino-emoji {
  animation: dino-slow 2s ease-in-out infinite;
  filter: grayscale(30%);
}

.pet-stage__creature--starving .pet-stage__dino-emoji {
  animation: dino-shake 0.3s ease infinite;
  filter: grayscale(60%);
}

@keyframes dino-bounce {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-10px) scale(1.05); }
}

@keyframes dino-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes dino-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-3px); }
  75% { transform: translateX(3px); }
}

/* 恐龙蛋 */
.pet-stage__egg-shell {
  position: relative;
}

.pet-stage__egg-emoji {
  font-size: 100px;
  display: block;
  animation: egg-float 3s ease-in-out infinite;
}

@keyframes egg-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  30% { transform: translateY(-8px) rotate(3deg); }
  60% { transform: translateY(-2px) rotate(-2deg); }
}

.pet-stage__egg-crack--active .pet-stage__egg-emoji {
  animation: egg-crack 0.5s ease;
}

@keyframes egg-crack {
  0% { transform: scale(1); }
  30% { transform: scale(1.1) rotate(5deg); }
  60% { transform: scale(0.95) rotate(-5deg); }
  100% { transform: scale(1); }
}

/* 恐龙本体 */
.pet-stage__dino-emoji {
  font-size: 120px;
  display: block;
  filter: drop-shadow(0 10px 20px rgba(0,0,0,0.15));
  user-select: none;
  -webkit-user-select: none;
}

.pet-stage__shadow {
  width: 80px;
  height: 12px;
  background: rgba(0,0,0,0.1);
  border-radius: 50%;
  margin: 10px auto 0;
}

/* 喂食粒子 */
.pet-stage__particles {
  position: absolute;
  top: 50%;
  left: 50%;
  pointer-events: none;
}

.pet-stage__particle {
  position: absolute;
  font-size: 20px;
  animation: particle-fly 0.8s ease-out forwards;
}

.pet-stage__particle::after {
  content: var(--emoji);
}

@keyframes particle-fly {
  0% { opacity: 1; transform: translate(0, 0) scale(1); }
  100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(0.3); }
}

/* 心情粒子（戳一戳） */
.pet-stage__mood-particles {
  position: absolute;
  top: 50%;
  left: 50%;
  pointer-events: none;
  z-index: 5;
}

.pet-stage__mood-particle {
  position: absolute;
  font-size: 18px;
  animation: mood-particle-float 1.2s ease-out forwards;
}

@keyframes mood-particle-float {
  0% { opacity: 1; transform: translate(0, 0) scale(0.5); }
  30% { opacity: 1; transform: translate(calc(var(--x) * 0.3), calc(var(--y) * 0.3)) scale(1.2); }
  100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(0.3); }
}

/* 反馈气泡 */
.pet-stage__reaction {
  position: absolute;
  top: 20%;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  padding: 6px 18px;
  border-radius: 20px;
  font-size: 16px;
  font-weight: 800;
  color: var(--color-primary);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  animation: reaction-pop 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
  z-index: 10;
  pointer-events: none;
}

.pet-stage__reaction--poke {
  background: linear-gradient(135deg, #FFF9C4, #FFF176);
  color: #F57F17;
  box-shadow: 0 4px 15px rgba(255, 202, 40, 0.3);
}

@keyframes reaction-pop {
  0% { opacity: 0; transform: translateX(-50%) scale(0.5); }
  70% { transform: translateX(-50%) scale(1.1); }
  100% { opacity: 1; transform: translateX(-50%) scale(1); }
}

/* ===== 状态信息 ===== */
.pet-info {
  background: white;
  border-radius: var(--radius-lg);
  padding: 20px;
  box-shadow: var(--shadow-card);
  margin-bottom: 20px;
}

.pet-info__name {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.pet-info__emoji {
  font-size: 36px;
}

.pet-info__text {
  font-size: 22px;
  font-weight: 900;
  color: var(--color-text);
}

.pet-info__edit-btn {
  font-size: 18px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #E8F5E9;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
  padding: 0;
}

.pet-info__edit-btn:hover {
  background: #C8E6C9;
  transform: scale(1.15);
}

.pet-info__edit-btn:active {
  transform: scale(0.9);
}

.pet-info__stage-badge {
  font-size: 13px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
  padding: 3px 12px;
  border-radius: 12px;
  font-weight: 700;
  margin-left: auto;
}

/* 心情描述 */
.pet-info__mood-desc {
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 10px;
  margin-bottom: 16px;
  font-weight: 600;
  animation: fadeIn 0.4s ease;
}

.mood-desc--great {
  background: #E8F5E9;
  color: #2E7D32;
  border-left: 4px solid #43A047;
}

.mood-desc--ok {
  background: #FFF8E1;
  color: #F57F17;
  border-left: 4px solid #FFCA28;
}

.mood-desc--bad {
  background: #FFEBEE;
  color: #C62828;
  border-left: 4px solid #EF5350;
}

.pet-info__stats {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pet-info__stat-header {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 6px;
}

.text-green { color: #43A047; }
.text-yellow { color: #F9A825; }
.text-red { color: #EF5350; }

/* ===== 喂食区 ===== */
.feed-zone {
  background: white;
  border-radius: var(--radius-lg);
  padding: 20px;
  box-shadow: var(--shadow-card);
  margin-bottom: 20px;
}

.feed-zone__title {
  font-size: 17px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 4px;
}

.feed-zone__hint {
  font-size: 13px;
  color: var(--color-text-light);
  margin-bottom: 14px;
}

.feed-zone__items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.feed-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 14px 16px;
  background: #F5F5F5;
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  text-align: left;
  font-family: var(--font-family);
}

.feed-btn:hover:not(:disabled) {
  background: #E8F5E9;
  transform: translateX(4px);
  box-shadow: 0 2px 12px rgba(67, 160, 71, 0.15);
}

.feed-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.feed-btn--empty {
  opacity: 0.4;
}

.feed-btn__emoji {
  font-size: 32px;
  width: 48px;
  text-align: center;
  flex-shrink: 0;
}

.feed-btn__info {
  flex: 1;
}

.feed-btn__name {
  display: block;
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 2px;
}

.feed-btn__effect {
  font-size: 12px;
  color: var(--color-text-light);
}

.feed-btn__count {
  font-size: 14px;
  font-weight: 800;
  color: var(--color-primary);
  min-width: 30px;
  text-align: center;
}

.feed-zone__empty {
  text-align: center;
  padding: 20px;
  color: var(--color-text-light);
  font-size: 14px;
}

/* ===== 成长之路 ===== */
.stages {
  background: white;
  border-radius: var(--radius-lg);
  padding: 20px;
  box-shadow: var(--shadow-card);
}

.stages__title {
  font-size: 17px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 20px;
}

.stages__track {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
}

.stages__node {
  flex: 1;
  text-align: center;
  position: relative;
}

.stages__node-dot {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #F0F0F0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 8px;
  font-size: 28px;
  transition: all 0.3s ease;
  border: 3px solid #E0E0E0;
}

.stages__node--reached .stages__node-dot {
  background: #E8F5E9;
  border-color: var(--color-primary);
}

.stages__node--current .stages__node-dot {
  background: var(--color-primary);
  border-color: #2E7D32;
  box-shadow: 0 0 0 6px rgba(67, 160, 71, 0.2);
  animation: glow 2s ease-in-out infinite;
}

.stages__node-name {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 2px;
}

.stages__node-exp {
  font-size: 11px;
  color: var(--color-text-light);
}

.stages__node-line {
  position: absolute;
  top: 26px;
  left: 50%;
  width: 100%;
  height: 3px;
  background: #E0E0E0;
  z-index: 0;
}

.stages__node-line--done {
  background: var(--color-primary);
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 0 6px rgba(67, 160, 71, 0.2); }
  50% { box-shadow: 0 0 0 12px rgba(67, 160, 71, 0.1); }
}

/* ===== 改名弹窗 ===== */
.rename-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20000;
  animation: fadeIn 0.2s ease;
}

.rename-dialog {
  background: white;
  border-radius: 24px;
  padding: 32px 28px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  max-width: 360px;
  width: 90%;
  animation: popIn 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.rename-dialog__emoji {
  font-size: 56px;
  margin-bottom: 12px;
  animation: float 2s ease-in-out infinite;
}

.rename-dialog__title {
  font-size: 20px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 6px;
}

.rename-dialog__hint {
  font-size: 14px;
  color: var(--color-text-light);
  margin-bottom: 20px;
}

.rename-dialog__input {
  width: 100%;
  padding: 12px 16px;
  font-size: 18px;
  text-align: center;
  border: 2px solid #C8E6C9;
  border-radius: 14px;
  margin-bottom: 20px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.rename-dialog__input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(67, 160, 71, 0.15);
}

.rename-dialog__btns {
  display: flex;
  gap: 10px;
}

.rename-dialog__btn {
  flex: 1;
  padding: 12px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.rename-dialog__btn--cancel {
  background: #F5F5F5;
  color: var(--color-text-light);
}

.rename-dialog__btn--cancel:hover {
  background: #E0E0E0;
}

.rename-dialog__btn--confirm {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: white;
}

.rename-dialog__btn--confirm:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(67, 160, 71, 0.3);
}

.rename-dialog__btn:active {
  transform: scale(0.97);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes popIn {
  0% { opacity: 0; transform: scale(0.8); }
  70% { transform: scale(1.03); }
  100% { opacity: 1; transform: scale(1); }
}
</style>
