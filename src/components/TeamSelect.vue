<template>
  <div class="team-select">
    <label class="select-label" :for="selectId">{{ label }}</label>
    <select
      :id="selectId"
      class="select-input"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option value="" disabled>请选择球队</option>
      <option
        v-for="team in teams"
        :key="team.englishName"
        :value="team.englishName"
      >
        {{ team.name }} ({{ team.englishName }})
      </option>
    </select>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { teams } from '../data/teams.js'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '选择球队',
  },
})

defineEmits(['update:modelValue'])

const selectId = computed(() => 'team-select-' + Math.random().toString(36).slice(2, 8))
</script>

<style scoped>
.team-select {
  width: 100%;
}

.select-label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: 600;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}
</style>
