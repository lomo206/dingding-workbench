import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { petStages, foodTypes } from '@/data/petStages'

export const usePetStore = defineStore('pet', () => {
  // --- State ---
  const stage = ref('baby')
  const exp = ref(0)
  const hunger = ref(80)
  const mood = ref(80)
  const lastUpdate = ref(Date.now())
  const inventory = ref({ apple: 0, bone: 0, cake: 0 })
  const weeklyUpgradeHistory = ref([])
  const showLevelUp = ref(false)
  const levelUpInfo = ref(null)

  // --- Computed ---
  const currentStageInfo = computed(() =>
    petStages.find(s => s.id === stage.value) ?? petStages[0]
  )

  const nextStage = computed(() => {
    const idx = petStages.findIndex(s => s.id === stage.value)
    return idx < petStages.length - 1 ? petStages[idx + 1] : null
  })

  const expToNextLevel = computed(() =>
    nextStage.value ? nextStage.value.minExp - exp.value : 0
  )

  const stageProgress = computed(() => {
    if (!nextStage.value) return 100
    const currentMin = currentStageInfo.value.minExp
    const nextMin = nextStage.value.minExp
    return Math.min(100, ((exp.value - currentMin) / (nextMin - currentMin)) * 100)
  })

  const moodEmoji = computed(() => {
    if (mood.value >= 80) return '😊'
    if (mood.value >= 50) return '🙂'
    if (mood.value >= 20) return '😐'
    return '😢'
  })

  const hungerEmoji = computed(() => {
    if (hunger.value >= 80) return '😋'
    if (hunger.value >= 50) return '🙂'
    if (hunger.value >= 20) return '😟'
    if (hunger.value > 0) return '😫'
    return '😵'
  })

  // --- Actions ---

  function init(data) {
    if (data?.pet) {
      stage.value = data.pet.stage || 'baby'
      exp.value = data.pet.exp || 0
      hunger.value = data.pet.hunger ?? 80
      mood.value = data.pet.mood ?? 80
      lastUpdate.value = data.pet.lastUpdate || Date.now()
      weeklyUpgradeHistory.value = data.pet.weeklyUpgradeHistory || []
    }
    if (data?.inventory) {
      inventory.value = { apple: 0, bone: 0, cake: 0, ...data.inventory }
    }
    // 计算离线衰减
    applyDecay()
  }

  function addFood(type, count = 1) {
    if (inventory.value[type] !== undefined) {
      inventory.value[type] += count
    }
  }

  function removeFood(type, count = 1) {
    if (inventory.value[type] !== undefined) {
      inventory.value[type] = Math.max(0, inventory.value[type] - count)
    }
  }

  function addExp(amount) {
    const oldStage = stage.value
    exp.value = Math.max(0, exp.value + amount)
    const result = checkStageUpgrade()
    if (result.upgraded) {
      showLevelUp.value = true
      levelUpInfo.value = result.newStage
    }
  }

  function updateMoodOnCheckin() {
    mood.value = Math.min(100, mood.value + 2)
  }

  function feed(foodType) {
    if (!inventory.value[foodType] || inventory.value[foodType] <= 0) {
      return { success: false, message: '没有这种食物了！快去打卡获取吧~' }
    }
    const food = foodTypes[foodType]
    if (!food) return { success: false, message: '未知的食物类型' }
    inventory.value[foodType]--
    hunger.value = Math.min(100, hunger.value + food.hungerRestore)
    mood.value = Math.min(100, mood.value + food.moodBoost)
    return { success: true, message: `${food.emoji} 宠物吃了${food.name}，好开心！` }
  }

  function applyDecay() {
    const now = Date.now()
    const elapsedHours = (now - lastUpdate.value) / (1000 * 60 * 60)
    const decayCycles = Math.floor(elapsedHours / 3)
    if (decayCycles > 0) {
      hunger.value = Math.max(0, hunger.value - decayCycles * 5)
      mood.value = Math.max(0, mood.value - decayCycles * 3)
      // 饥饿为 0 时额外降心情
      if (hunger.value <= 0) {
        mood.value = Math.max(0, mood.value - 10)
      }
    }
    lastUpdate.value = now
  }

  function checkStageUpgrade() {
    for (let i = petStages.length - 1; i >= 0; i--) {
      if (exp.value >= petStages[i].minExp) {
        if (stage.value !== petStages[i].id) {
          const oldStage = stage.value
          stage.value = petStages[i].id
          return { upgraded: true, newStage: petStages[i], oldStage }
        }
        break
      }
    }
    return { upgraded: false }
  }

  function grantWeeklyUpgrade(weekKey) {
    if (weeklyUpgradeHistory.value.includes(weekKey)) return
    weeklyUpgradeHistory.value.push(weekKey)
    const oldStage = stage.value
    addExp(50)
    // 如果经验升级触发了阶段变化，在 checkStageUpgrade 中已设置 showLevelUp
    // 如果没触发阶段变化，也弹一个庆祝弹窗
    if (stage.value === oldStage) {
      showLevelUp.value = true
      levelUpInfo.value = { ...currentStageInfo.value, weeklyBonus: true }
    }
  }

  function dismissLevelUp() {
    showLevelUp.value = false
    levelUpInfo.value = null
  }

  return {
    stage, exp, hunger, mood, lastUpdate, inventory,
    weeklyUpgradeHistory, showLevelUp, levelUpInfo,
    currentStageInfo, nextStage, expToNextLevel,
    stageProgress, moodEmoji, hungerEmoji,
    init, addFood, removeFood, addExp,
    updateMoodOnCheckin, feed, applyDecay,
    grantWeeklyUpgrade, dismissLevelUp
  }
})
