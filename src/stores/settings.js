import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  const childName = ref('')
  const petName = ref('咕咕')
  const showWelcome = ref(false)

  function init(data) {
    if (data?.settings) {
      childName.value = data.settings.childName || ''
      petName.value = data.settings.petName || '咕咕'
    }
    // 首次使用检测
    if (!childName.value) {
      showWelcome.value = true
    }
  }

  function setProfile(name, pet) {
    childName.value = name
    if (pet) petName.value = pet
    showWelcome.value = false
  }

  function setPetName(name) {
    if (name && name.trim()) {
      petName.value = name.trim()
    }
  }

  return { childName, petName, showWelcome, init, setProfile, setPetName }
})
