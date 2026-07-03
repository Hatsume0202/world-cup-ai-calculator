<template>
  <div class="intensity-slider">
    <label class="slider-label">AI 分析强度: <strong>{{ currentLabel }}</strong></label>
    <div class="slider-options">
      <button
        v-for="level in intensityLevels"
        :key="level.label"
        class="slider-btn"
        :class="{ active: modelValue === level.value }"
        @click="$emit('update:modelValue', level.value)"
      >
        <span class="level-label">{{ level.label }}</span>
        <span class="level-desc">{{ level.description }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { intensityLevels } from '../data/teams.js'

const props = defineProps({
  modelValue: {
    type: Number,
    default: 50,
  },
})

defineEmits(['update:modelValue'])

const currentLabel = computed(() => {
  const level = intensityLevels.find((l) => l.value === props.modelValue)
  return level ? `${level.label} (${level.description})` : '未知'
})
</script>

<style scoped>
.intensity-slider {
  width: 100%;
}

.slider-label {
  display: block;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.slider-options {
  display: flex;
  gap: var(--spacing-sm);
}

.slider-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 8px;
  background: var(--color-card-bg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--border-radius-sm);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s;
  font-family: var(--font-stack);
}

.slider-btn:hover {
  border-color: var(--color-tertiary);
  color: var(--color-text);
}

.slider-btn.active {
  border-color: var(--color-accent);
  background: rgba(233, 69, 96, 0.15);
  color: var(--color-accent);
}

.level-label {
  font-size: 1.1rem;
  font-weight: 700;
}

.level-desc {
  font-size: 0.75rem;
  opacity: 0.7;
}

@media (max-width: 768px) {
  .slider-options {
    flex-direction: row;
  }
}
</style>
