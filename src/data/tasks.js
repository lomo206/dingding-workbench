// 打卡任务定义
// inputType: 'boolean' | 'count' | 'time' | 'text' | 'wordcard'
// target: 目标值（null 表示无固定目标）

export const taskCategories = [
  {
    id: 'daily',
    name: '每日计划',
    icon: '🦕',
    route: '/daily',
    tasks: [
      { id: 'd_read_poem',  name: '阅读古诗',   icon: '📖', inputType: 'text',    target: null,   reward: { food: 'apple', exp: 10 }, unit: '',  hint: '输入古诗名称' },
      { id: 'd_jump_rope',  name: '跳绳打卡',   icon: '🪢', inputType: 'count',   target: 100,    reward: { food: 'bone',  exp: 15 }, unit: '次', hint: '今天跳了多少次？' },
      { id: 'd_exercise',   name: '运动打卡',   icon: '⚽', inputType: 'time',    target: 30,     reward: { food: 'apple', exp: 15 }, unit: '分钟', hint: '运动了多少分钟？' },
      { id: 'd_diary',      name: '写日记',     icon: '✏️', inputType: 'boolean',  target: null,   reward: { food: 'cake',  exp: 10 }, unit: '',  hint: '' },
    ]
  },
  {
    id: 'chinese',
    name: '语文学习',
    icon: '🦎',
    route: '/chinese',
    tasks: [
      { id: 'c_handwriting', name: '写字练习',   icon: '✍️', inputType: 'count',   target: 20,     reward: { food: 'apple', exp: 10 }, unit: '个字', hint: '写了多少个字？' },
      { id: 'c_literacy',    name: '每日识字',   icon: '🔤', inputType: 'count',   target: 3,      reward: { food: 'cake',  exp: 15 }, unit: '个字', hint: '今天学了几个字？' },
      { id: 'c_recite',      name: '背诵课文',   icon: '📚', inputType: 'text',    target: null,   reward: { food: 'cake',  exp: 15 }, unit: '',  hint: '输入课文名称' },
      { id: 'c_reading',     name: '课外阅读',   icon: '📖', inputType: 'time',    target: 20,     reward: { food: 'apple', exp: 10 }, unit: '分钟', hint: '阅读了多少分钟？' },
    ]
  },
  {
    id: 'math',
    name: '数学学习',
    icon: '🦴',
    route: '/math',
    tasks: [
      { id: 'm_mental_math', name: '口算练习',   icon: '🧮', inputType: 'count',   target: 50,     reward: { food: 'bone',  exp: 15 }, unit: '题', hint: '做了多少道口算题？' },
      { id: 'm_word_problem', name: '应用题',    icon: '📝', inputType: 'count',   target: 5,      reward: { food: 'cake',  exp: 15 }, unit: '道', hint: '做了几道应用题？' },
    ]
  },
  {
    id: 'english',
    name: '英语学习',
    icon: '🐊',
    route: '/english',
    tasks: [
      { id: 'e_basic_words', name: '基础单词',   icon: '📝', inputType: 'count',   target: 5,      reward: { food: 'apple', exp: 10 }, unit: '个', hint: '认识了几个单词？' },
      { id: 'e_phonics',     name: '自然拼读',   icon: '🗣️', inputType: 'count',   target: 3,      reward: { food: 'cake',  exp: 15 }, unit: '组', hint: '练习了几组发音？' },
      { id: 'e_vocabulary',  name: '单词背诵',   icon: '💭', inputType: 'count',   target: 20,     reward: { food: 'apple', exp: 10 }, unit: '个', hint: '背了几个单词？' },
      { id: 'e_listening',   name: '听力练习',   icon: '🎧', inputType: 'time',    target: 15,     reward: { food: 'bone',  exp: 10 }, unit: '分钟', hint: '练习了多少分钟？' },
      { id: 'e_reading',     name: '英语阅读',   icon: '📄', inputType: 'time',    target: 10,     reward: { food: 'cake',  exp: 15 }, unit: '分钟', hint: '阅读了多少分钟？' },
    ]
  }
]

// ===== 每日识字内容库（每天随机3个字） =====
export const literacyWords = [
  { char: '日', pinyin: 'rì', word: '日光', sentence: '太阳出来了，阳光照在大地上。' },
  { char: '月', pinyin: 'yuè', word: '月亮', sentence: '晚上，弯弯的月亮挂在天空。' },
  { char: '山', pinyin: 'shān', word: '高山', sentence: '远处有一座高高的山。' },
  { char: '水', pinyin: 'shuǐ', word: '河水', sentence: '小河里的水很清澈。' },
  { char: '火', pinyin: 'huǒ', word: '火焰', sentence: '火苗在风中跳动着。' },
  { char: '花', pinyin: 'huā', word: '花朵', sentence: '春天来了，花儿都开了。' },
  { char: '草', pinyin: 'cǎo', word: '小草', sentence: '草地上长满了绿色的小草。' },
  { char: '树', pinyin: 'shù', word: '大树', sentence: '森林里有很多高大的树木。' },
  { char: '鸟', pinyin: 'niǎo', word: '小鸟', sentence: '小鸟在枝头快乐地唱歌。' },
  { char: '鱼', pinyin: 'yú', word: '金鱼', sentence: '池塘里游着五颜六色的鱼。' },
  { char: '虫', pinyin: 'chóng', word: '虫子', sentence: '一只小虫子在叶子上爬。' },
  { char: '云', pinyin: 'yún', word: '白云', sentence: '蓝天上飘着朵朵白云。' },
  { char: '雨', pinyin: 'yǔ', word: '下雨', sentence: '窗外下起了大雨。' },
  { char: '风', pinyin: 'fēng', word: '大风', sentence: '一阵大风吹过，树叶沙沙响。' },
  { char: '天', pinyin: 'tiān', word: '天空', sentence: '天空蓝蓝的，非常美丽。' },
  { char: '地', pinyin: 'dì', word: '大地', sentence: '春天来了，大地变绿了。' },
  { char: '人', pinyin: 'rén', word: '人们', sentence: '公园里有很多人在散步。' },
  { char: '大', pinyin: 'dà', word: '大小', sentence: '大象是陆地上最大的动物。' },
  { char: '小', pinyin: 'xiǎo', word: '小孩', sentence: '小朋友们在操场上玩耍。' },
  { char: '上', pinyin: 'shàng', word: '上学', sentence: '早上，我背起书包去上学。' },
  { char: '下', pinyin: 'xià', word: '下面', sentence: '小猫躲在桌子下面。' },
  { char: '左', pinyin: 'zuǒ', word: '左边', sentence: '学校在家的左边。' },
  { char: '右', pinyin: 'yòu', word: '右边', sentence: '超市在路的右边。' },
  { char: '中', pinyin: 'zhōng', word: '中国', sentence: '我们的祖国是中国。' },
  { char: '一', pinyin: 'yī', word: '一个', sentence: '我有一个好朋友。' },
  { char: '二', pinyin: 'èr', word: '第二', sentence: '我是班里第二名。' },
  { char: '三', pinyin: 'sān', word: '三个', sentence: '桌上有三个苹果。' },
  { char: '四', pinyin: 'sì', word: '四季', sentence: '一年有四个季节。' },
  { char: '五', pinyin: 'wǔ', word: '五颜六色', sentence: '花园里有五颜六色的花。' },
  { char: '口', pinyin: 'kǒu', word: '口水', sentence: '看到好吃的，我流口水了。' },
  { char: '手', pinyin: 'shǒu', word: '小手', sentence: '吃饭前要洗干净手。' },
  { char: '足', pinyin: 'zú', word: '足球', sentence: '我最喜欢踢足球了。' },
  { char: '目', pinyin: 'mù', word: '目光', sentence: '老师的目光很温柔。' },
  { char: '耳', pinyin: 'ěr', word: '耳朵', sentence: '大象的耳朵像扇子。' },
  { char: '田', pinyin: 'tián', word: '田野', sentence: '田野里长满了庄稼。' },
  { char: '禾', pinyin: 'hé', word: '禾苗', sentence: '田里的禾苗绿油油的。' },
  { char: '石', pinyin: 'shí', word: '石头', sentence: '路边有一块大石头。' },
  { char: '竹', pinyin: 'zhú', word: '竹子', sentence: '熊猫最喜欢吃竹子。' },
  { char: '马', pinyin: 'mǎ', word: '小马', sentence: '草原上有一匹小马在奔跑。' },
  { char: '牛', pinyin: 'niú', word: '水牛', sentence: '老牛在田里耕地。' },
  { char: '羊', pinyin: 'yáng', word: '山羊', sentence: '山坡上有一群白色的羊。' },
  { char: '白', pinyin: 'bái', word: '白色', sentence: '雪花是白色的。' },
  { char: '黑', pinyin: 'hēi', word: '黑夜', sentence: '黑夜里有星星在闪烁。' },
  { char: '红', pinyin: 'hóng', word: '红色', sentence: '国旗是红色的。' },
  { char: '绿', pinyin: 'lǜ', word: '绿色', sentence: '春天到处都是绿色的。' },
  { char: '黄', pinyin: 'huáng', word: '黄色', sentence: '秋天树叶变黄了。' },
  { char: '春', pinyin: 'chūn', word: '春天', sentence: '春天是万物生长的季节。' },
  { char: '夏', pinyin: 'xià', word: '夏天', sentence: '夏天可以吃冰激凌。' },
  { char: '秋', pinyin: 'qiū', word: '秋天', sentence: '秋天是收获的季节。' },
  { char: '冬', pinyin: 'dōng', word: '冬天', sentence: '冬天下雪了，可以堆雪人。' },
]

// ===== 基础英语单词库 =====
export const englishBasicWords = [
  { word: 'apple', meaning: '苹果', phonics: '/ˈæp.əl/' },
  { word: 'cat', meaning: '猫', phonics: '/kæt/' },
  { word: 'dog', meaning: '狗', phonics: '/dɒɡ/' },
  { word: 'book', meaning: '书', phonics: '/bʊk/' },
  { word: 'pen', meaning: '笔', phonics: '/pen/' },
  { word: 'red', meaning: '红色', phonics: '/red/' },
  { word: 'blue', meaning: '蓝色', phonics: '/bluː/' },
  { word: 'sun', meaning: '太阳', phonics: '/sʌn/' },
  { word: 'moon', meaning: '月亮', phonics: '/muːn/' },
  { word: 'star', meaning: '星星', phonics: '/stɑːr/' },
  { word: 'fish', meaning: '鱼', phonics: '/fɪʃ/' },
  { word: 'bird', meaning: '鸟', phonics: '/bɜːrd/' },
  { word: 'tree', meaning: '树', phonics: '/triː/' },
  { word: 'flower', meaning: '花', phonics: '/ˈflaʊ.ər/' },
  { word: 'water', meaning: '水', phonics: '/ˈwɔː.tər/' },
  { word: 'milk', meaning: '牛奶', phonics: '/mɪlk/' },
  { word: 'egg', meaning: '鸡蛋', phonics: '/eɡ/' },
  { word: 'rice', meaning: '米饭', phonics: '/raɪs/' },
  { word: 'hand', meaning: '手', phonics: '/hænd/' },
  { word: 'eye', meaning: '眼睛', phonics: '/aɪ/' },
  { word: 'ear', meaning: '耳朵', phonics: '/ɪr/' },
  { word: 'nose', meaning: '鼻子', phonics: '/noʊz/' },
  { word: 'mouth', meaning: '嘴巴', phonics: '/maʊθ/' },
  { word: 'big', meaning: '大的', phonics: '/bɪɡ/' },
  { word: 'small', meaning: '小的', phonics: '/smɔːl/' },
  { word: 'hot', meaning: '热的', phonics: '/hɒt/' },
  { word: 'cold', meaning: '冷的', phonics: '/koʊld/' },
  { word: 'happy', meaning: '开心的', phonics: '/ˈhæp.i/' },
  { word: 'sad', meaning: '难过的', phonics: '/sæd/' },
  { word: 'run', meaning: '跑', phonics: '/rʌn/' },
]

// ===== 自然拼读组 =====
export const phonicsGroups = [
  { pattern: 'at', sound: '/æt/', words: ['cat', 'hat', 'bat', 'rat', 'mat'] },
  { pattern: 'an', sound: '/æn/', words: ['can', 'man', 'fan', 'pan', 'ran'] },
  { pattern: 'en', sound: '/en/', words: ['pen', 'hen', 'ten', 'men', 'den'] },
  { pattern: 'et', sound: '/et/', words: ['pet', 'net', 'wet', 'jet', 'set'] },
  { pattern: 'in', sound: '/ɪn/', words: ['pin', 'win', 'bin', 'tin', 'fin'] },
  { pattern: 'og', sound: '/ɒɡ/', words: ['dog', 'log', 'fog', 'jog', 'hog'] },
  { pattern: 'ug', sound: '/ʌɡ/', words: ['bug', 'rug', 'hug', 'mug', 'jug'] },
  { pattern: 'ake', sound: '/eɪk/', words: ['cake', 'make', 'lake', 'bake', 'take'] },
  { pattern: 'ight', sound: '/aɪt/', words: ['night', 'light', 'right', 'bright', 'fight'] },
  { pattern: 'ee', sound: '/iː/', words: ['see', 'tree', 'bee', 'free', 'green'] },
]

// 获取所有任务的 ID 列表
export function getAllTaskIds() {
  return taskCategories.flatMap(cat => cat.tasks.map(t => t.id))
}

// 根据 ID 查找任务
export function findTaskById(taskId) {
  for (const cat of taskCategories) {
    const task = cat.tasks.find(t => t.id === taskId)
    if (task) return task
  }
  return null
}

// 根据日期种子获取今日识字内容（3个字）
export function getTodayLiteracy() {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  const indices = []
  const len = literacyWords.length
  for (let i = 0; i < 3; i++) {
    const idx = (seed * (i + 7) + i * 13) % len
    indices.push(idx)
  }
  return indices.map(i => literacyWords[i])
}

// 根据日期种子获取今日英语单词（5个）
export function getTodayWords() {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  const indices = []
  const len = englishBasicWords.length
  for (let i = 0; i < 5; i++) {
    const idx = (seed * (i + 3) + i * 17) % len
    indices.push(idx)
  }
  return indices.map(i => englishBasicWords[i])
}

// 根据日期种子获取今日自然拼读组（3组）
export function getTodayPhonics() {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  const indices = []
  const len = phonicsGroups.length
  for (let i = 0; i < 3; i++) {
    const idx = (seed * (i + 5) + i * 11) % len
    indices.push(idx)
  }
  return indices.map(i => phonicsGroups[i])
}

// ===== 字母表数据（A-Z，含大写/小写/示例词/emoji） =====
export const alphabet = [
  { letter: 'A', lower: 'a', word: 'apple',  meaning: '苹果',   emoji: '🍎' },
  { letter: 'B', lower: 'b', word: 'ball',   meaning: '球',     emoji: '⚽' },
  { letter: 'C', lower: 'c', word: 'cat',    meaning: '猫',     emoji: '🐱' },
  { letter: 'D', lower: 'd', word: 'dog',    meaning: '狗',     emoji: '🐶' },
  { letter: 'E', lower: 'e', word: 'egg',    meaning: '鸡蛋',   emoji: '🥚' },
  { letter: 'F', lower: 'f', word: 'fish',   meaning: '鱼',     emoji: '🐟' },
  { letter: 'G', lower: 'g', word: 'girl',   meaning: '女孩',   emoji: '👧' },
  { letter: 'H', lower: 'h', word: 'hat',    meaning: '帽子',   emoji: '🎩' },
  { letter: 'I', lower: 'i', word: 'ice',    meaning: '冰',     emoji: '🧊' },
  { letter: 'J', lower: 'j', word: 'juice',  meaning: '果汁',   emoji: '🧃' },
  { letter: 'K', lower: 'k', word: 'kite',   meaning: '风筝',   emoji: '🪁' },
  { letter: 'L', lower: 'l', word: 'lion',   meaning: '狮子',   emoji: '🦁' },
  { letter: 'M', lower: 'm', word: 'moon',   meaning: '月亮',   emoji: '🌙' },
  { letter: 'N', lower: 'n', word: 'nose',   meaning: '鼻子',   emoji: '👃' },
  { letter: 'O', lower: 'o', word: 'orange', meaning: '橙子',   emoji: '🍊' },
  { letter: 'P', lower: 'p', word: 'pig',    meaning: '猪',     emoji: '🐷' },
  { letter: 'Q', lower: 'q', word: 'queen',  meaning: '女王',   emoji: '👸' },
  { letter: 'R', lower: 'r', word: 'rain',   meaning: '雨',     emoji: '🌧️' },
  { letter: 'S', lower: 's', word: 'sun',    meaning: '太阳',   emoji: '☀️' },
  { letter: 'T', lower: 't', word: 'tree',   meaning: '树',     emoji: '🌳' },
  { letter: 'U', lower: 'u', word: 'umbrella', meaning: '雨伞', emoji: '☂️' },
  { letter: 'V', lower: 'v', word: 'van',    meaning: '货车',   emoji: '🚐' },
  { letter: 'W', lower: 'w', word: 'water',  meaning: '水',     emoji: '💧' },
  { letter: 'X', lower: 'x', word: 'box',    meaning: '盒子',   emoji: '📦' },
  { letter: 'Y', lower: 'y', word: 'yellow', meaning: '黄色',   emoji: '💛' },
  { letter: 'Z', lower: 'z', word: 'zoo',    meaning: '动物园', emoji: '🦁' },
]
