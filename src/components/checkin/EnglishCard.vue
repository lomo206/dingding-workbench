<template>
  <div class="english-section">
    <!-- ===== 字母表学习（可折叠） ===== -->
    <div class="english-block">
      <div class="english-block__header" @click="showAlphabet = !showAlphabet">
        <h4 class="english-title">🔤 字母表 ABC（点击字母听发音）</h4>
        <span class="english-block__toggle">{{ showAlphabet ? '收起 ▲' : '展开 ▼' }}</span>
      </div>
      <div v-if="showAlphabet" class="alphabet-grid">
        <button
          v-for="item in alphabet"
          :key="item.letter"
          class="alphabet-card"
          :class="{ 'alphabet-card--speaking': speakingLetter === item.letter }"
          @click="handleLetterClick(item)"
        >
          <div class="alphabet-card__big">{{ item.letter }}</div>
          <div class="alphabet-card__small">{{ item.lower }}</div>
          <div class="alphabet-card__word">
            <span class="alphabet-card__emoji">{{ item.emoji }}</span>
            {{ item.word }}
          </div>
          <div class="alphabet-card__meaning">{{ item.meaning }}</div>
          <div v-if="speakingLetter === item.letter" class="alphabet-card__speaking">🔊</div>
        </button>
      </div>
    </div>

    <!-- ===== 基础单词（可点读） ===== -->
    <div class="english-block">
      <h4 class="english-title">📝 今日基础单词（点击听发音）</h4>
      <p class="english-hint">👆 点击单词卡片听发音，再点一下听拼读~</p>
      <div class="word-cards">
        <button
          v-for="(w, idx) in words"
          :key="idx"
          class="word-card"
          :class="{ 'word-card--speaking': speakingWord === w.word }"
          @click="handleWordClick(w)"
        >
          <div class="word-card__english">{{ w.word }}</div>
          <div class="word-card__phonics">{{ w.phonics }}</div>
          <div class="word-card__meaning">{{ w.meaning }}</div>
          <div v-if="speakingWord === w.word" class="word-card__speaker">🔊</div>
        </button>
      </div>
    </div>

    <!-- ===== 自然拼读（可点读） ===== -->
    <div class="english-block">
      <h4 class="english-title">🗣️ 今日自然拼读（点击听发音）</h4>
      <p class="english-hint">👆 点击拼读卡片听发音规律，再点例词听单词~</p>
      <div class="phonics-grid">
        <div v-for="(g, idx) in phonics" :key="idx" class="phonics-card">
          <button
            class="phonics-card__header-btn"
            :class="{ 'phonics-card__header-btn--speaking': speakingPhonic === g.pattern }"
            @click="handlePhonicClick(g)"
          >
            <span class="phonics-card__pattern">{{ g.pattern }}</span>
            <span class="phonics-card__sound">{{ g.sound }}</span>
            <span v-if="speakingPhonic === g.pattern" class="phonics-card__speaker">🔊</span>
          </button>
          <div class="phonics-card__words">
            <button
              v-for="w in g.words"
              :key="w"
              class="phonics-card__word"
              :class="{ 'phonics-card__word--speaking': speakingPhonicWord === w }"
              @click.stop="handlePhonicWordClick(w)"
            >
              {{ w }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getTodayWords, getTodayPhonics, alphabet } from '@/data/tasks'
import { speak, speakAndSpell, speakLetter, speakPattern } from '@/composables/useSpeech'

const showAlphabet = ref(false)
const speakingLetter = ref('')
const speakingWord = ref('')
const speakingPhonic = ref('')
const speakingPhonicWord = ref('')

const words = getTodayWords()
const phonics = getTodayPhonics()

// 点击字母：先朗读字母本身，再朗读示例单词
async function handleLetterClick(item) {
  if (speakingLetter.value === item.letter) return
  speakingLetter.value = item.letter
  // 先读字母发音（如 "A"），再读单词（如 "apple"）
  await speakLetter(item.letter, () => {}, () => {})
  await speak(item.word, () => {}, () => { speakingLetter.value = '' })
}

// 点击单词：第一次朗读，第二次拼读
let wordClickCount = {}
async function handleWordClick(w) {
  if (speakingWord.value === w.word) return
  speakingWord.value = w.word
  const prev = wordClickCount[w.word] || 0
  wordClickCount[w.word] = prev + 1

  if (prev % 2 === 0) {
    await speak(w.word, () => {}, () => { speakingWord.value = '' })
  } else {
    await speakAndSpell(w.word, () => {}, () => { speakingWord.value = '' })
  }
}

// 点击拼读规律
async function handlePhonicClick(g) {
  if (speakingPhonic.value === g.pattern) return
  speakingPhonic.value = g.pattern
  await speakPattern(g.pattern, () => {}, () => { speakingPhonic.value = '' })
}

// 点击拼读例词
async function handlePhonicWordClick(w) {
  if (speakingPhonicWord.value === w) return
  speakingPhonicWord.value = w
  await speakAndSpell(w, () => {}, () => { speakingPhonicWord.value = '' })
}
</script>

<style scoped>
.english-section {
  margin-bottom: 24px;
}

.english-block {
  margin-bottom: 24px;
}

.english-block__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
}

.english-block__toggle {
  font-size: 13px;
  color: var(--color-primary);
  font-weight: 700;
}

.english-title {
  font-size: 17px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 6px;
}

.english-hint {
  font-size: 12px;
  color: var(--color-text-light);
  margin-bottom: 12px;
}

/* ===== 字母表 ===== */
.alphabet-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  margin-top: 12px;
}

.alphabet-card {
  position: relative;
  background: white;
  border-radius: var(--radius-md);
  padding: 12px 6px;
  box-shadow: var(--shadow-card);
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  font-family: var(--font-family);
}

.alphabet-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  border-color: var(--color-primary);
}

.alphabet-card--speaking {
  border-color: var(--color-accent);
  background: #FFFDE7;
  animation: glow 0.8s ease-in-out infinite;
}

.alphabet-card__big {
  font-size: 28px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 2px;
}

.alphabet-card__small {
  font-size: 14px;
  color: var(--color-text-light);
  margin-bottom: 8px;
  font-style: italic;
}

.alphabet-card__word {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 2px;
}

.alphabet-card__emoji {
  font-size: 16px;
}

.alphabet-card__meaning {
  font-size: 11px;
  color: var(--color-text-light);
}

.alphabet-card__speaking {
  position: absolute;
  top: 4px;
  right: 6px;
  font-size: 14px;
  animation: pulse 0.5s ease infinite;
}

/* ===== 基础单词卡片 ===== */
.word-cards {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.word-card {
  position: relative;
  background: white;
  border-radius: var(--radius-md);
  padding: 14px 10px;
  box-shadow: var(--shadow-card);
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  font-family: var(--font-family);
}

.word-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  border-color: var(--color-primary);
}

.word-card--speaking {
  border-color: var(--color-accent);
  background: #FFFDE7;
  animation: glow 0.8s ease-in-out infinite;
}

.word-card__english {
  font-size: 20px;
  font-weight: 800;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.word-card__phonics {
  font-size: 12px;
  color: var(--color-text-light);
  font-style: italic;
  margin-bottom: 6px;
}

.word-card__meaning {
  font-size: 13px;
  color: var(--color-text);
  font-weight: 600;
}

.word-card__speaker {
  position: absolute;
  top: 4px;
  right: 6px;
  font-size: 14px;
  animation: pulse 0.5s ease infinite;
}

/* ===== 自然拼读 ===== */
.phonics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.phonics-card {
  background: white;
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-card);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.phonics-card:hover {
  border-color: #C8E6C9;
}

.phonics-card__header-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  margin-bottom: 12px;
  padding: 8px 0 10px;
  border-bottom: 2px dashed #E8F5E9;
  cursor: pointer;
  transition: all 0.2s ease;
  background: transparent;
  border-radius: 0;
  font-family: var(--font-family);
  position: relative;
}

.phonics-card__header-btn:hover {
  background: #E8F5E9;
  border-radius: var(--radius-sm);
}

.phonics-card__header-btn--speaking {
  background: #FFFDE7;
  border-radius: var(--radius-sm);
}

.phonics-card__pattern {
  font-size: 28px;
  font-weight: 900;
  color: var(--color-primary);
  font-family: monospace;
}

.phonics-card__sound {
  font-size: 14px;
  color: var(--color-text-light);
  font-style: italic;
}

.phonics-card__speaker {
  font-size: 16px;
  animation: pulse 0.5s ease infinite;
}

.phonics-card__words {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
}

.phonics-card__word {
  background: #E8F5E9;
  color: var(--color-text);
  padding: 6px 14px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  font-family: var(--font-family);
}

.phonics-card__word:hover {
  background: #C8E6C9;
  transform: scale(1.05);
}

.phonics-card__word--speaking {
  background: #FFD93D;
  border-color: #FFCA28;
  animation: pulse 0.5s ease infinite;
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 5px rgba(255, 202, 40, 0.5); }
  50% { box-shadow: 0 0 15px rgba(255, 202, 40, 0.8); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.15); }
}
</style>
