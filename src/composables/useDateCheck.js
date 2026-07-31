// 日期判定工具函数

/**
 * 判断是否为工作日（周一至周五）
 */
export function isWeekday(date = new Date()) {
  const day = date.getDay()
  return day >= 1 && day <= 5
}

/**
 * 获取今天是周几的中文名
 */
export function getDayName(date = new Date()) {
  const names = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return names[date.getDay()]
}

/**
 * 格式化日期为 "YYYY-MM-DD"
 */
export function formatDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/**
 * 获取今日日期字符串
 */
export function getTodayStr() {
  return formatDate(new Date())
}

/**
 * 获取中文日期显示
 */
export function getDateDisplay(date = new Date()) {
  const y = date.getFullYear()
  const m = date.getMonth() + 1
  const d = date.getDate()
  const dayName = getDayName(date)
  return `${y}年${m}月${d}日 ${dayName}`
}

/**
 * 计算 ISO 周数
 */
function getISOWeek(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7))
  const week1 = new Date(d.getFullYear(), 0, 4)
  return 1 + Math.round(((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7)
}

/**
 * 获取当前周的 key，如 "2025-W30"
 */
export function getWeekKey(date = new Date()) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(d)
  monday.setDate(diff)
  const year = monday.getFullYear()
  const weekNum = getISOWeek(monday)
  return `${year}-W${String(weekNum).padStart(2, '0')}`
}

/**
 * 获取本周第 i 天（0=周一, 4=周五）的日期字符串
 */
export function getDateOfWeekday(weekdayIndex, baseDate = new Date()) {
  const d = new Date(baseDate)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) + weekdayIndex
  d.setDate(diff)
  return formatDate(d)
}

/**
 * 获取本周的日期范围（周一到周五）
 */
export function getWeekDateRange() {
  return {
    mon: getDateOfWeekday(0),
    tue: getDateOfWeekday(1),
    wed: getDateOfWeekday(2),
    thu: getDateOfWeekday(3),
    fri: getDateOfWeekday(4),
  }
}
