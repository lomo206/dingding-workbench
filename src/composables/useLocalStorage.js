// localStorage 读写封装

const STORAGE_KEY = 'kids-checkin-pet-data'

/**
 * 读取全部数据
 */
export function loadAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      return data
    }
  } catch (e) {
    console.error('读取数据失败:', e)
  }
  return null
}

/**
 * 保存全部数据
 */
export function saveAll(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.error('保存数据失败:', e)
  }
}

/**
 * 获取默认初始数据
 */
export function getDefaultData() {
  return {
    version: 1,
    settings: {
      childName: '',
      petName: '咕咕',
      petType: 'chicken'
    },
    pet: {
      stage: 'baby',
      exp: 0,
      hunger: 80,
      mood: 80,
      lastUpdate: Date.now(),
      weeklyUpgradeHistory: []
    },
    inventory: {
      apple: 2,
      bone: 1,
      cake: 0
    },
    checkinRecords: {},
    weeklyRecords: {}
  }
}

/**
 * 从各 Store 收集当前状态并保存
 */
export function collectAndSave(stores) {
  const { checkin, pet, settings } = stores
  const data = {
    version: 1,
    settings: {
      childName: settings.childName,
      petName: settings.petName,
      petType: 'chicken'
    },
    pet: {
      stage: pet.stage,
      exp: pet.exp,
      hunger: pet.hunger,
      mood: pet.mood,
      lastUpdate: pet.lastUpdate,
      weeklyUpgradeHistory: pet.weeklyUpgradeHistory || []
    },
    inventory: { ...pet.inventory },
    checkinRecords: { ...checkin.records },
    weeklyRecords: { ...checkin.weeklyRecords }
  }
  saveAll(data)
}
