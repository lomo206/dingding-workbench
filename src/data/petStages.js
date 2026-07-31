// 宠物成长阶段定义 —— 🦖 霸王龙进化链

export const petStages = [
  {
    id: 'baby',
    name: '幼龙',
    emoji: '🥚',
    minExp: 0,
    description: '一只恐龙蛋！快去打卡孵化它吧！',
    color: '#FFD93D'
  },
  {
    id: 'child',
    name: '小龙',
    emoji: '🦎',
    minExp: 100,
    description: '小恐龙破壳而出，好可爱！',
    color: '#4ECDC4'
  },
  {
    id: 'adult',
    name: '少年龙',
    emoji: '🦕',
    minExp: 250,
    description: '你的恐龙越长越大了，非常威风！',
    color: '#FF8C42'
  },
  {
    id: 'master',
    name: '霸王龙',
    emoji: '🦖',
    minExp: 500,
    description: '进化成了传说中的霸王龙！吼~~',
    color: '#FF6B6B'
  }
]

// 食物定义
export const foodTypes = {
  apple:  { emoji: '🍎', name: '苹果',  hungerRestore: 30, moodBoost: 10 },
  bone:   { emoji: '🍖', name: '肉肉',  hungerRestore: 25, moodBoost: 15 },
  cake:   { emoji: '🎂', name: '蛋糕',  hungerRestore: 20, moodBoost: 25 },
}

// 根据饥饿度/心情值获取表情
export function getPetExpression(hunger, mood) {
  if (hunger <= 0) return { face: '😵', text: '好饿...快喂我！' }
  if (hunger < 30) return { face: '😟', text: '我饿了...' }
  if (mood < 20) return { face: '😢', text: '好伤心...' }
  if (mood < 50) return { face: '😐', text: '有点不开心' }
  if (mood >= 80) return { face: '😆', text: '吼吼！好开心！' }
  return { face: '🙂', text: '还不错哦' }
}

// 获取阶段进度百分比（用于进度条）
export function getStageProgress(exp) {
  for (let i = petStages.length - 1; i >= 0; i--) {
    if (exp >= petStages[i].minExp) {
      if (i === petStages.length - 1) return 100
      const currentMin = petStages[i].minExp
      const nextMin = petStages[i + 1].minExp
      return ((exp - currentMin) / (nextMin - currentMin)) * 100
    }
  }
  return 0
}
