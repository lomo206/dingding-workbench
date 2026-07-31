import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { taskCategories, getAllTaskIds, findTaskById } from '@/data/tasks'
import { usePetStore } from './pet'
import { isWeekday, getTodayStr, getWeekKey, getDateOfWeekday } from '@/composables/useDateCheck'
import { isDayAllCompleted } from '@/composables/useWeeklyUpgrade'

export const useCheckinStore = defineStore('checkin', () => {
  const records = ref({})
  const weeklyRecords = ref({})
  const toastMessage = ref('')
  const toastVisible = ref(false)

  // 自定义任务
  const customTasks = ref([])

  const systemTaskIds = getAllTaskIds()

  // 所有任务 ID（系统 + 自定义）
  const allTaskIds = computed(() => [...systemTaskIds, ...customTasks.value.map(t => t.id)])

  // 今日完成率
  const todayProgress = computed(() => {
    const ids = allTaskIds.value
    if (!isWeekday()) return { done: 0, total: ids.length }
    const today = getTodayStr()
    const dayRecords = records.value[today]
    if (!dayRecords) return { done: 0, total: ids.length }
    const doneCount = ids.filter(id => dayRecords[id]?.done).length
    return { done: doneCount, total: ids.length }
  })

  const todayPercent = computed(() => {
    if (todayProgress.value.total === 0) return 0
    return Math.round((todayProgress.value.done / todayProgress.value.total) * 100)
  })

  // 本周每天完成状态
  const weekDayStatus = computed(() => {
    const ids = allTaskIds.value
    return [0, 1, 2, 3, 4].map(i => {
      const dateStr = getDateOfWeekday(i)
      return {
        date: dateStr,
        dayName: ['一', '二', '三', '四', '五'][i],
        done: isDayAllCompleted(dateStr, records.value, ids),
        isToday: dateStr === getTodayStr()
      }
    })
  })

  function init(data) {
    if (data?.checkinRecords) {
      records.value = { ...data.checkinRecords }
    }
    if (data?.weeklyRecords) {
      weeklyRecords.value = { ...data.weeklyRecords }
    }
    if (data?.customTasks) {
      customTasks.value = data.customTasks
    }
  }

  // ===== 自定义任务管理 =====

  const customIconPool = ['📌', '🎯', '🎨', '🎵', '🧩', '🌟', '💡', '🔧', '📝', '🎮', '🏃', '🧹']

  function addCustomTask(name) {
    const trimmed = name.trim()
    if (!trimmed) return false
    if (customTasks.value.some(t => t.name === trimmed)) return false
    const icon = customIconPool[customTasks.value.length % customIconPool.length]
    customTasks.value.push({
      id: 'custom_' + Date.now(),
      name: trimmed,
      icon
    })
    return true
  }

  function removeCustomTask(id) {
    const idx = customTasks.value.findIndex(t => t.id === id)
    if (idx === -1) return false
    customTasks.value.splice(idx, 1)
    return true
  }

  function findCustomTask(taskId) {
    return customTasks.value.find(t => t.id === taskId) || null
  }

  // ===== 打卡逻辑 =====

  function doCheckin(taskId, value) {
    if (!isWeekday()) {
      return { success: false, message: '今天是周末，好好休息吧！🎉' }
    }

    const today = getTodayStr()
    if (!records.value[today]) {
      records.value[today] = {}
    }

    // 先查系统任务，再查自定义任务
    let task = findTaskById(taskId)
    let isCustom = false
    if (!task) {
      task = findCustomTask(taskId)
      isCustom = true
    }
    if (!task) return { success: false, message: '任务不存在' }

    records.value[today][taskId] = {
      done: true,
      value: value,
      completedAt: Date.now()
    }

    // 发放奖励
    const petStore = usePetStore()
    if (isCustom) {
      // 自定义任务：默认 apple + 10exp
      petStore.addFood('apple', 1)
      petStore.addExp(10)
      showToast('🎉 太棒了！自定义任务打卡成功！获得 🍎')
    } else {
      petStore.addFood(task.reward.food, 1)
      petStore.addExp(task.reward.exp)
      showToast(`🎉 太棒了！打卡成功！获得 ${getFoodEmoji(task.reward.food)}`)
    }
    petStore.updateMoodOnCheckin()

    updateWeeklyRecord()
    checkWeeklyUpgrade()
    persist()
    return { success: true, message: '打卡成功！', reward: isCustom ? { food: 'apple', exp: 10 } : task.reward }
  }

  function undoCheckin(taskId) {
    const today = getTodayStr()
    if (!records.value[today]?.[taskId]?.done) return false

    let task = findTaskById(taskId)
    let isCustom = false
    if (!task) {
      task = findCustomTask(taskId)
      isCustom = true
    }
    if (!task) return false

    records.value[today][taskId] = { done: false, value: null, completedAt: null }

    const petStore = usePetStore()
    if (isCustom) {
      petStore.removeFood('apple', 1)
      petStore.addExp(-10)
    } else {
      petStore.removeFood(task.reward.food, 1)
      petStore.addExp(-task.reward.exp)
    }

    updateWeeklyRecord()
    showToast('已撤销打卡')
    persist()
    return true
  }

  function isTaskDone(taskId) {
    const today = getTodayStr()
    return records.value[today]?.[taskId]?.done ?? false
  }

  function getTaskValue(taskId) {
    const today = getTodayStr()
    return records.value[today]?.[taskId]?.value ?? null
  }

  function updateWeeklyRecord() {
    const weekKey = getWeekKey()
    if (!weeklyRecords.value[weekKey]) {
      weeklyRecords.value[weekKey] = {
        weekStart: getDateOfWeekday(0),
        weekEnd: getDateOfWeekday(4),
        daysCompleted: [false, false, false, false, false],
        allCompleted: false,
        upgradeGranted: false
      }
    }
    const wr = weeklyRecords.value[weekKey]
    const ids = allTaskIds.value
    for (let i = 0; i < 5; i++) {
      const dateStr = getDateOfWeekday(i)
      wr.daysCompleted[i] = isDayAllCompleted(dateStr, records.value, ids)
    }
    wr.allCompleted = wr.daysCompleted.every(d => d)
  }

  function checkWeeklyUpgrade() {
    const weekKey = getWeekKey()
    const wr = weeklyRecords.value[weekKey]
    if (!wr) return
    if (!wr.allCompleted || wr.upgradeGranted) return

    wr.upgradeGranted = true
    const petStore = usePetStore()
    petStore.grantWeeklyUpgrade(weekKey)
    persist()
  }

  function showToast(msg) {
    toastMessage.value = msg
    toastVisible.value = true
    setTimeout(() => {
      toastVisible.value = false
    }, 2500)
  }

  function dismissToast() {
    toastVisible.value = false
  }

  function persist() {
    import('@/composables/useLocalStorage').then(({ saveAll }) => {
      const petStore = usePetStore()
      saveAll({
        version: 1,
        settings: {},
        pet: {
          stage: petStore.stage,
          exp: petStore.exp,
          hunger: petStore.hunger,
          mood: petStore.mood,
          lastUpdate: petStore.lastUpdate,
          weeklyUpgradeHistory: petStore.weeklyUpgradeHistory
        },
        inventory: { ...petStore.inventory },
        checkinRecords: { ...records.value },
        weeklyRecords: { ...weeklyRecords.value },
        customTasks: [...customTasks.value]
      })
    })
  }

  return {
    records, weeklyRecords, toastMessage, toastVisible, customTasks,
    todayProgress, todayPercent, weekDayStatus,
    init, doCheckin, undoCheckin, isTaskDone, getTaskValue,
    addCustomTask, removeCustomTask, findCustomTask,
    showToast, dismissToast
  }
})

function getFoodEmoji(foodType) {
  const map = { apple: '🍎', bone: '🍖', cake: '🎂' }
  return map[foodType] || '🎁'
}
