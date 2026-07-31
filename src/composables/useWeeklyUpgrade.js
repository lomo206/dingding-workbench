// 每周升级判定逻辑
import { getWeekKey } from './useDateCheck'

/**
 * 检查本周是否所有工作日都已完成全部打卡
 * @param {Object} weeklyRecords - Pinia 中的 weeklyRecords
 * @param {Object} checkinRecords - Pinia 中的 checkinRecords
 * @param {Array} allTaskIds - 所有任务 ID 列表
 * @returns {{ shouldUpgrade: boolean, weekKey: string, weekRecord: object|null }}
 */
export function checkWeeklyUpgrade(weeklyRecords, checkinRecords, allTaskIds) {
  const weekKey = getWeekKey()
  const weekRecord = weeklyRecords[weekKey]

  if (!weekRecord) return { shouldUpgrade: false, weekKey, weekRecord: null }
  if (weekRecord.upgradeGranted) return { shouldUpgrade: false, weekKey, weekRecord }
  if (!weekRecord.allCompleted) return { shouldUpgrade: false, weekKey, weekRecord }

  return { shouldUpgrade: true, weekKey, weekRecord }
}

/**
 * 检查某一天是否所有任务都已完成
 */
export function isDayAllCompleted(dateStr, checkinRecords, allTaskIds) {
  const dayRecords = checkinRecords[dateStr]
  if (!dayRecords) return false
  return allTaskIds.every(taskId => dayRecords[taskId]?.done)
}
