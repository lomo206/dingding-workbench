<template>
  <div class="literacy-section">
    <h4 class="literacy-title">📖 今日识字（每天学3个）</h4>
    <div class="literacy-cards">
      <div v-for="(word, idx) in words" :key="idx" class="literacy-card">
        <div class="literacy-card__char">{{ word.char }}</div>
        <div class="literacy-card__pinyin">{{ word.pinyin }}</div>
        <div class="literacy-card__info">
          <div class="literacy-card__word">
            <span class="literacy-card__label">词语：</span>{{ word.word }}
          </div>
          <div class="literacy-card__sentence">
            <span class="literacy-card__label">造句：</span>{{ word.sentence }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getTodayLiteracy } from '@/data/tasks'

const words = getTodayLiteracy()
</script>

<style scoped>
.literacy-section {
  margin-bottom: 24px;
}

.literacy-title {
  font-size: 17px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 14px;
}

.literacy-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.literacy-card {
  background: white;
  border-radius: var(--radius-lg);
  padding: 18px 16px;
  box-shadow: var(--shadow-card);
  text-align: center;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.literacy-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
  border-color: #C8E6C9;
}

.literacy-card__char {
  font-size: 48px;
  font-weight: 900;
  color: var(--color-primary);
  margin-bottom: 4px;
  font-family: 'STKaiti', '楷体', serif;
}

.literacy-card__pinyin {
  font-size: 14px;
  color: var(--color-text-light);
  margin-bottom: 12px;
  font-style: italic;
}

.literacy-card__info {
  text-align: left;
  font-size: 13px;
  line-height: 1.6;
}

.literacy-card__word {
  color: var(--color-text);
  font-weight: 600;
  margin-bottom: 4px;
}

.literacy-card__sentence {
  color: var(--color-text-light);
  font-size: 12px;
}

.literacy-card__label {
  font-size: 11px;
  color: var(--color-primary);
  font-weight: 700;
}
</style>
