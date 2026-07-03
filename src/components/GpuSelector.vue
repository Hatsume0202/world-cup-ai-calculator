<template>
  <div class="gpu-selector">
    <label class="selector-label">GPU 类型</label>
    <div class="selector-options">
      <button
        v-for="gpu in gpuTypes"
        :key="gpu.name"
        class="selector-btn"
        :class="{ active: modelValue === gpu.name }"
        @click="$emit('update:modelValue', gpu.name)"
      >
        <span class="gpu-name">{{ gpu.name }}</span>
        <span class="gpu-price">{{ gpu.description }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { gpuTypes } from '../data/teams.js'

defineProps({
  modelValue: {
    type: String,
    default: 'A100',
  },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.gpu-selector {
  width: 100%;
}

.selector-label {
  display: block;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-muted);
  font-size: 0.9rem;
  font-weight: 600;
}

.selector-options {
  display: flex;
  gap: var(--spacing-sm);
}

.selector-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 8px;
  background: var(--color-card-bg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--border-radius-sm);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s;
  font-family: var(--font-stack);
}

.selector-btn:hover {
  border-color: var(--color-tertiary);
  color: var(--color-text);
}

.selector-btn.active {
  border-color: var(--color-accent);
  background: rgba(233, 69, 96, 0.15);
  color: var(--color-accent);
}

.gpu-name {
  font-size: 1.2rem;
  font-weight: 700;
}

.gpu-price {
  font-size: 0.85rem;
  opacity: 0.8;
}
</style>
