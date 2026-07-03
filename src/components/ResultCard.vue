<template>
  <div class="result-card glass-card">
    <div class="result-header">
      <span v-if="team" class="result-team" :style="{ color: team.color }">
        {{ team.emoji }} {{ team.name }}
      </span>
      <span v-else class="result-team muted">未选择球队</span>
    </div>
    <div class="result-body">
      <div class="result-item">
        <span class="result-label">年赞助预算</span>
        <span class="result-value">${{ formatNumber(budget) }}</span>
      </div>
      <div class="result-divider" />
      <div class="result-item">
        <span class="result-label">AI 强度</span>
        <span class="result-value">{{ intensityLabel }}</span>
      </div>
      <div class="result-item">
        <span class="result-label">GPU 单价</span>
        <span class="result-value">${{ gpuPrice }}/小时</span>
      </div>
      <div class="result-divider" />
      <div class="result-item highlight">
        <span class="result-label">每场算力成本</span>
        <span class="result-value accent">${{ formatNumber(costPerMatch) }}</span>
      </div>
      <div class="result-item highlight">
        <span class="result-label">可支撑场次数</span>
        <span class="result-value accent">{{ formatNumber(matches) }} 场</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  team: {
    type: Object,
    default: null,
  },
  budget: {
    type: Number,
    default: 0,
  },
  intensityLabel: {
    type: String,
    default: '-',
  },
  gpuPrice: {
    type: Number,
    default: 0,
  },
  costPerMatch: {
    type: Number,
    default: 0,
  },
  matches: {
    type: Number,
    default: 0,
  },
})

function formatNumber(num) {
  return num.toLocaleString('en-US')
}
</script>

<style scoped>
.result-card {
  max-width: 480px;
  margin: 0 auto;
}

.result-header {
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-card-border);
}

.result-team {
  font-size: 1.3rem;
  font-weight: 700;
}

.result-team.muted {
  color: var(--color-text-muted);
}

.result-body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.result-label {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.result-value {
  font-weight: 600;
  font-size: 1rem;
}

.result-divider {
  height: 1px;
  background: var(--color-card-border);
}

.result-item.highlight {
  padding: var(--spacing-sm) 0;
}

.result-item .accent {
  color: var(--color-accent);
  font-size: 1.15rem;
}
</style>
