<template>
  <div class="settings-panel">
    <h4 class="settings-panel__title">⚙️ 设置</h4>

    <div class="settings-panel__field">
      <label class="settings-panel__label">👦 你的名字</label>
      <div class="settings-panel__input-row">
        <input
          v-model="editName"
          class="settings-panel__input"
          placeholder="输入名字"
          maxlength="10"
        />
        <button
          class="settings-panel__save-btn"
          :disabled="!editName.trim() || editName === settingsStore.childName"
          @click="saveName"
        >
          保存
        </button>
      </div>
    </div>

    <div class="settings-panel__field">
      <label class="settings-panel__label">🦖 恐龙名字</label>
      <div class="settings-panel__input-row">
        <input
          v-model="editPetName"
          class="settings-panel__input"
          placeholder="给恐龙取个名字"
          maxlength="10"
        />
        <button
          class="settings-panel__save-btn"
          :disabled="!editPetName.trim() || editPetName === settingsStore.petName"
          @click="savePetName"
        >
          保存
        </button>
      </div>
    </div>

    <div class="settings-panel__danger">
      <button class="settings-panel__reset-btn" @click="confirmReset">
        🗑️ 重置所有数据
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { getDefaultData, saveAll } from '@/composables/useLocalStorage'

const settingsStore = useSettingsStore()

const editName = ref(settingsStore.childName)
const editPetName = ref(settingsStore.petName)

watch(() => settingsStore.childName, (v) => { editName.value = v })
watch(() => settingsStore.petName, (v) => { editPetName.value = v })

function saveName() {
  if (editName.value.trim()) {
    settingsStore.setProfile(editName.value.trim(), settingsStore.petName)
  }
}

function savePetName() {
  if (editPetName.value.trim()) {
    settingsStore.setProfile(settingsStore.childName, editPetName.value.trim())
  }
}

function confirmReset() {
  if (window.confirm('确定要重置所有数据吗？这将清除所有打卡记录和恐龙进度！')) {
    const data = getDefaultData()
    saveAll(data)
    window.location.reload()
  }
}
</script>

<style scoped>
.settings-panel {
  background: white;
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-card);
}

.settings-panel__title {
  font-size: 15px;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 14px;
}

.settings-panel__field {
  margin-bottom: 14px;
}

.settings-panel__label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.settings-panel__input-row {
  display: flex;
  gap: 8px;
}

.settings-panel__input {
  flex: 1;
  padding: 10px 14px;
  font-size: 15px;
  border: 2px solid #E8E8E8;
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
}

.settings-panel__input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(255, 140, 66, 0.15);
}

.settings-panel__save-btn {
  padding: 10px 18px;
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  min-height: var(--touch-min);
}

.settings-panel__save-btn:disabled {
  opacity: 0.4;
}

.settings-panel__danger {
  padding-top: 12px;
  border-top: 1px solid #F0EDE0;
  margin-top: 4px;
}

.settings-panel__reset-btn {
  width: 100%;
  padding: 12px;
  background: rgba(255, 107, 107, 0.1);
  color: var(--color-danger);
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 700;
  min-height: var(--touch-min);
}
</style>
