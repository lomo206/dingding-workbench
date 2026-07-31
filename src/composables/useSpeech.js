// 英语点读 - 语音朗读 composable
// 使用本地预生成 MP3 音频（无 CORS 问题，离线可用）
// 降级：Web Speech API → AudioContext 提示音

// 音频 base 路径（Vite 构建时自动处理）
const AUDIO_BASE = import.meta.env.BASE_URL + 'audio/'

// 音频缓存，避免重复加载
const audioCache = {}

// 正在播放的音频元素（用于停止）
let currentAudio = null

/**
 * 从 manifest 获取音频文件名
 */
function getAudioFile(key) {
  // key 格式: "word_cat", "letter_a", "spell_cat", "pattern_at"
  const ext = '.mp3'
  return key + ext
}

/**
 * 播放本地音频文件
 * @returns {Promise<boolean>} 是否成功
 */
function playLocalAudio(filename, onStart, onEnd) {
  return new Promise((resolve) => {
    try {
      const url = AUDIO_BASE + filename

      // 停止之前的播放
      if (currentAudio) {
        currentAudio.pause()
        currentAudio = null
      }

      // 复用缓存的 Audio 元素
      let audio = audioCache[url]
      if (!audio) {
        audio = new Audio()
        audio.preload = 'auto'
        audio.src = url
        audioCache[url] = audio
      } else {
        audio.currentTime = 0
      }

      currentAudio = audio

      audio.onplay = () => { if (onStart) onStart() }
      audio.onended = () => {
        currentAudio = null
        if (onEnd) onEnd()
        resolve(true)
      }
      audio.onerror = (e) => {
        currentAudio = null
        console.warn('Local audio failed:', filename, e)
        resolve(false)
      }

      audio.play().catch((e) => {
        currentAudio = null
        console.warn('Audio play rejected:', filename, e)
        resolve(false)
      })
    } catch (e) {
      console.warn('Audio play error:', e)
      resolve(false)
    }
  })
}

/**
 * Web Speech API 降级方案
 */
function webSpeechTTS(text, lang, onStart, onEnd) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      resolve(false)
      return
    }

    // 等待 voices 加载
    const trySpeak = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices.length === 0) {
        // Voices 可能还没加载完，等一下再试
        setTimeout(() => {
          const retryVoices = window.speechSynthesis.getVoices()
          if (retryVoices.length === 0) {
            resolve(false)
            return
          }
          doSpeak(retryVoices)
        }, 200)
        return
      }
      doSpeak(voices)
    }

    const doSpeak = (voices) => {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = 0.8
      utterance.pitch = 1.1

      const voice = voices.find(v => v.lang.startsWith(lang.split('-')[0])) || voices[0]
      if (voice) utterance.voice = voice

      utterance.onstart = () => { if (onStart) onStart() }
      utterance.onend = () => { if (onEnd) onEnd(); resolve(true) }
      utterance.onerror = () => { resolve(false) }

      window.speechSynthesis.speak(utterance)
    }

    trySpeak()
  })
}

/**
 * 朗读英文单词
 * 优先本地 MP3 → Web Speech API → AudioContext 降级
 */
export async function speak(text, onStart, onEnd) {
  // 只对纯单词尝试本地 MP3（不含空格/标点）
  const isSingleWord = /^[a-zA-Z]+$/.test(text.trim())
  if (isSingleWord) {
    const word = text.trim().toLowerCase()
    const filename = getAudioFile(`word_${word}`)
    const ok = await playLocalAudio(filename, onStart, onEnd)
    if (ok) return
  }

  // 降级 Web Speech API
  const speechOk = await webSpeechTTS(text, 'en-US', onStart, onEnd)
  if (speechOk) return

  // 最终降级：AudioContext 提示音
  playFallback(text, onStart, onEnd)
}

/**
 * 朗读字母（A-Z）
 */
export async function speakLetter(letter, onStart, onEnd) {
  const l = letter.trim().toLowerCase().replace(/[^a-z]/g, '')
  if (!l) return

  // 1. 尝试本地 MP3
  const filename = getAudioFile(`letter_${l}`)
  const ok = await playLocalAudio(filename, onStart, onEnd)
  if (ok) return

  // 2. 降级
  const speechOk = await webSpeechTTS(letter, 'en-US', onStart, onEnd)
  if (speechOk) return

  playFallback(letter, onStart, onEnd)
}

/**
 * 朗读单词+拼读（如 cat → "cat. c-a-t. cat."）
 */
export async function speakAndSpell(word, onStart, onEnd) {
  const w = word.trim().toLowerCase().replace(/[^a-z]/g, '')
  if (!w) return

  // 1. 尝试本地 MP3（预生成的拼读音频）
  const filename = getAudioFile(`spell_${w}`)
  const ok = await playLocalAudio(filename, onStart, onEnd)
  if (ok) return

  // 2. 降级：用 Web Speech 读拼读
  const text = `${word}. ${word.split('').join('-')}. ${word}.`
  const speechOk = await webSpeechTTS(text, 'en-US', onStart, onEnd)
  if (speechOk) return

  playFallback(text, onStart, onEnd)
}

/**
 * 朗读发音规律（如 "at sound"）
 */
export async function speakPattern(pattern, onStart, onEnd) {
  const p = pattern.trim().toLowerCase().replace(/[^a-z]/g, '')
  if (!p) return

  // 1. 尝试本地 MP3
  const filename = getAudioFile(`pattern_${p}`)
  const ok = await playLocalAudio(filename, onStart, onEnd)
  if (ok) return

  // 2. 降级
  const text = `${pattern} sound`
  const speechOk = await webSpeechTTS(text, 'en-US', onStart, onEnd)
  if (speechOk) return

  playFallback(text, onStart, onEnd)
}

/**
 * 停止朗读
 */
export function stopSpeak() {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.currentTime = 0
    currentAudio = null
  }
  window.speechSynthesis?.cancel()
}

// ===== 降级方案 =====

function playFallback(text, onStart, onEnd) {
  if (onStart) onStart()
  const words = text.split(/\s+/)
  words.forEach((_, i) => {
    setTimeout(() => { playTone(500 + Math.random() * 300, 0.1, 'sine') }, i * 200)
  })
  const duration = Math.max(600, words.length * 250)
  setTimeout(() => { if (onEnd) onEnd() }, duration)
}

let audioCtx = null
function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  if (audioCtx.state === 'suspended') audioCtx.resume()
  return audioCtx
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
