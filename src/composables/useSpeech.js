// 英语点读 - 语音朗读 composable
// 首选 Web Speech API，降级使用 AudioContext 合成音调

let audioCtx = null

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

/**
 * 用振荡器生成简单音调（降级方案）
 */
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
  } catch (e) {
    // 静默失败
  }
}

/**
 * 播放字母提示音
 */
function playLetterTone() {
  playTone(660, 0.15, 'sine')
  setTimeout(() => playTone(880, 0.2, 'sine'), 100)
}

/**
 * 朗读英文（优先 Web Speech，降级 AudioContext 音调）
 */
export function speak(text, onStart, onEnd) {
  // 首选：Web Speech API
  if (window.speechSynthesis) {
    // 先检查有没有语音
    const voices = window.speechSynthesis.getVoices()
    if (voices.length > 0) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.8
      utterance.pitch = 1.1

      // 选一个英语语音
      const enVoice = voices.find(v => v.lang.startsWith('en')) || voices[0]
      if (enVoice) utterance.voice = enVoice

      utterance.onstart = () => { if (onStart) onStart(text) }
      utterance.onend = () => { if (onEnd) onEnd(text) }
      utterance.onerror = () => {
        // 出错降级到 AudioContext
        playFallback(text, onStart, onEnd)
      }

      window.speechSynthesis.speak(utterance)
      return
    }
  }

  // 降级：AudioContext 音调提示
  playFallback(text, onStart, onEnd)
}

/**
 * AudioContext 降级方案
 */
function playFallback(text, onStart, onEnd) {
  if (onStart) onStart(text)

  // 播放提示音表示"正在读"
  const words = text.split(/\s+/)
  words.forEach((_, i) => {
    setTimeout(() => {
      playTone(500 + Math.random() * 300, 0.1, 'sine')
    }, i * 200)
  })

  // 模拟朗读时长
  const duration = Math.max(600, words.length * 250)
  setTimeout(() => {
    if (onEnd) onEnd(text)
  }, duration)
}

/**
 * 朗读字母
 */
export function speakLetter(letter, onStart, onEnd) {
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
export function speakAndSpell(word, onStart, onEnd) {
  const text = `${word}. ${word.split('').join('-')}. ${word}.`
  speak(text, onStart, onEnd)
}

/**
 * 停止朗读
 */
export function stopSpeak() {
  window.speechSynthesis?.cancel()
}
