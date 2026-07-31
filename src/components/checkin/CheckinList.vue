<template>
  <div class="checkin-list">
    <div class="checkin-list__grid">
      <CheckinCard v-for="task in tasks" :key="task.id" :task="task" />
    </div>
  </div>
</template>

<script setup>
import CheckinCard from './CheckinCard.vue'

defineProps({
  tasks: { type: Array, required: true }
})
</script>

<style scoped>
.checkin-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
</style>
