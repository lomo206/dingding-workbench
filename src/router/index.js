import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/daily'
  },
  {
    path: '/daily',
    name: 'daily',
    component: () => import('@/views/DailyPlanView.vue'),
    meta: { title: '每日计划', icon: '📋' }
  },
  {
    path: '/chinese',
    name: 'chinese',
    component: () => import('@/views/ChineseView.vue'),
    meta: { title: '语文学习', icon: '🀄' }
  },
  {
    path: '/math',
    name: 'math',
    component: () => import('@/views/MathView.vue'),
    meta: { title: '数学学习', icon: '🔢' }
  },
  {
    path: '/english',
    name: 'english',
    component: () => import('@/views/EnglishView.vue'),
    meta: { title: '英语学习', icon: '🔤' }
  },
  {
    path: '/pet',
    name: 'pet',
    component: () => import('@/views/PetView.vue'),
    meta: { title: '恐龙乐园', icon: '🦖' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
