// 英语点读 - 语音朗读 composable
// 使用 Web Speech API + Google TTS 双引擎确保发音

let audioCtx = null

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  if (audioCtx.state === 'suspended') audioCtx.resume()
  return audioCtx
}

/**
 * Google TTS 发音（免费、稳定、高质量）
 * 使用 Google 翻译的 TTS 接口
 */
function googleTTS(text, lang = 'en', onStart, onEnd) {
  return new Promise((resolve) => {
    try {
      // Google 翻译 TTS 接口
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${lang}&client=tw-ob`
      const audio = new Audio(url)
      audio.crossOrigin = 'anonymous'

      audio.onplay = () => { if (onStart) onStart(text) }
      audio.onended = () => { if (onEnd) onEnd(text); resolve(true) }
      audio.onerror = () => { resolve(false) }

      audio.play().catch(() => resolve(false))
    } catch {
      resolve(false)
    }
  })
}

/**
 * 朗读英文 — 优先 Google TTS，降级 Web Speech API，再降级 AudioContext
 */
export async function speak(text, onStart, onEnd) {
  // 1. 尝试 Google TTS（最稳定）
  const ttsOk = await googleTTS(text, 'en', onStart, onEnd)
  if (ttsOk) return

  // 2. 降级：Web Speech API
  if (window.speechSynthesis) {
    const voices = window.speechSynthesis.getVoices()
    if (voices.length > 0) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.8
      utterance.pitch = 1.1

      const enVoice = voices.find(v => v.lang.startsWith('en')) || voices[0]
      if (enVoice) utterance.voice = enVoice

      utterance.onstart = () => { if (onStart) onStart(text) }
      utterance.onend = () => { if (onEnd) onEnd(text) }
      utterance.onerror = () => { playFallback(text, onStart, onEnd) }

      window.speechSynthesis.speak(utterance)
      return
    }
  }

  // 3. 最后降级
  playFallback(text, onStart, onEnd)
}

/**
 * AudioContext 降级方案
 */
function playFallback(text, onStart, onEnd) {
  if (onStart) onStart(text)
  const words = text.split(/\s+/)
  words.forEach((_, i) => {
    setTimeout(() => { playTone(500 + Math.random() * 300, 0.1, 'sine') }, i * 200)
  })
  const duration = Math.max(600, words.length * 250)
  setTimeout(() => { if (onEnd) onEnd(text) }, duration)
}

function playTone(frequency = 440, duration = 0.3, type = 'sine') {
  try {
    const ctx = getAudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.value = frequency
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + duration)
  } catch { /* silent */ }
}

/**
 * 朗读字母
 */
export async function speakLetter(letter, onStart, onEnd) {
  const ttsOk = await googleTTS(letter, 'en', onStart, onEnd)
  if (ttsOk) return

  if (window.speechSynthesis && window.speechSynthesis.getVoices().length > 0) {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(letter)
    utterance.lang = 'en-US'
    utterance.rate = 0.6
    utterance.pitch = 1.2
    const voices = window.speechSynthesis.getVoices()
    const enVoice = voices.find(v => v.lang.startsWith('en')) || voices[0]
    if (enVoice) utterance.voice = enVoice
    utterance.onstart = () => { if (onStart) onStart(letter) }
    utterance.onend = () => { if (onEnd) onEnd(letter) }
    utterance.onerror = () => playFallback(letter, onStart, onEnd)
    window.speechSynthesis.speak(utterance)
  } else {
    playFallback(letter, onStart, onEnd)
  }
}

/**
 * 朗读单词+拼读
 */
export async function speakAndSpell(word, onStart, onEnd) {
  const text = `${word}. ${word.split('').join('-')}. ${word}.`
  await speak(text, onStart, onEnd)
}

/**
 * 停止朗读
 */
export function stopSpeak() {
  window.speechSynthesis?.cancel()
  // 停止所有 audio 元素
  document.querySelectorAll('audio').forEach(a => { a.pause(); a.remove() })
}
