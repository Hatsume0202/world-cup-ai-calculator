<template>
  <div class="comparison-page">
    <div class="container">
      <h1 class="section-title">📊 球队性价比对比</h1>
      <p class="page-desc">
        基于AI算力预算，对比16支世界杯参赛球队可支撑的比赛分析场次数
      </p>

      <div class="filter-bar glass-card">
        <div class="filter-group">
          <label class="filter-label">AI 强度</label>
          <div class="filter-options">
            <button
              v-for="level in intensityLevels"
              :key="level.label"
              class="filter-btn"
              :class="{ active: selectedIntensity === level.value }"
              @click="selectedIntensity = level.value"
            >
              {{ level.label }}
            </button>
          </div>
        </div>
        <div class="filter-group">
          <label class="filter-label">GPU 类型</label>
          <div class="filter-options">
            <button
              v-for="gpu in gpuTypes"
              :key="gpu.name"
              class="filter-btn"
              :class="{ active: selectedGpu === gpu.name }"
              @click="selectedGpu = gpu.name"
            >
              {{ gpu.name }} (${{ gpu.price }})
            </button>
          </div>
        </div>
      </div>

      <div class="chart-section">
        <ComparisonChart :data="chartData" />
      </div>

      <div class="top3-section">
        <h2 class="section-title">🏆 TOP 3 排名</h2>
        <div class="top3-list" v-if="top3.length > 0">
          <div
            v-for="(item, index) in top3"
            :key="item.englishName"
            class="top3-card glass-card"
            :class="'rank-' + (index + 1)"
          >
            <div class="rank-badge" :style="{ background: item.color }">
              {{ index + 1 }}
            </div>
            <div class="rank-info">
              <h3 class="rank-team">
                {{ item.name }}
                <span class="rank-english">{{ item.englishName }}</span>
              </h3>
              <p class="rank-budget">
                预算: <strong>${{ formatNumber(item.budget) }}</strong>
              </p>
              <p class="rank-matches">
                可支撑: <strong>{{ formatNumber(item.matches) }} 场</strong>
              </p>
            </div>
            <div class="rank-bar-wrapper">
              <div
                class="rank-bar"
                :style="{
                  width: (item.matches / top3[0].matches) * 100 + '%',
                  background: item.color,
                }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { teams, intensityLevels, gpuTypes, calculateMatches } from '../data/teams.js'
import ComparisonChart from '../components/ComparisonChart.vue'

const selectedIntensity = ref(200)
const selectedGpu = ref('A100')

function formatNumber(num) {
  return num.toLocaleString('en-US')
}

const chartData = computed(() => {
  const gpu = gpuTypes.find((g) => g.name === selectedGpu.value)
  if (!gpu) return []

  return teams.map((team) => {
    const { matches } = calculateMatches(team.budget, selectedIntensity.value, gpu.price)
    return { ...team, matches }
  })
})

const top3 = computed(() => {
  return [...chartData.value]
    .sort((a, b) => b.matches - a.matches)
    .slice(0, 3)
})
</script>

<style scoped>
.comparison-page {
  padding: var(--spacing-xl) 0;
}

.page-desc {
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-xl);
  font-size: 1.05rem;
}

/* Filter bar */
.filter-bar {
  display: flex;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
  flex-wrap: wrap;
}

.filter-group {
  flex: 1;
  min-width: 200px;
}

.filter-label {
  display: block;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-muted);
  font-size: 0.9rem;
  font-weight: 600;
}

.filter-options {
  display: flex;
  gap: var(--spacing-sm);
}

.filter-btn {
  padding: 8px 20px;
  background: var(--color-card-bg);
  border: 1px solid var(--color-card-border);
  border-radius: var(--border-radius-sm);
  color: var(--color-text-muted);
  cursor: pointer;
  font-family: var(--font-stack);
  font-size: 0.9rem;
  transition: all 0.2s;
}

.filter-btn:hover {
  border-color: var(--color-tertiary);
  color: var(--color-text);
}

.filter-btn.active {
  border-color: var(--color-accent);
  background: rgba(233, 69, 96, 0.15);
  color: var(--color-accent);
}

/* Chart */
.chart-section {
  margin-bottom: var(--spacing-2xl);
}

/* TOP 3 */
.top3-section {
  padding-bottom: var(--spacing-2xl);
}

.top3-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.top3-card {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  gap: var(--spacing-md);
  align-items: center;
  overflow: hidden;
}

.rank-badge {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 800;
  color: #fff;
  grid-row: 1 / -1;
}

.rank-info {
  grid-column: 2;
}

.rank-team {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.rank-english {
  font-weight: 400;
  font-size: 0.85rem;
  color: var(--color-text-muted);
  margin-left: var(--spacing-sm);
}

.rank-budget,
.rank-matches {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.rank-budget strong,
.rank-matches strong {
  color: var(--color-text);
}

.rank-bar-wrapper {
  grid-column: 1 / -1;
  height: 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
  overflow: hidden;
}

.rank-bar {
  height: 100%;
  border-radius: 3px;
  transition: width 0.5s ease;
}

.rank-1 {
  border-color: rgba(255, 215, 0, 0.3);
}

.rank-2 {
  border-color: rgba(192, 192, 192, 0.3);
}

.rank-3 {
  border-color: rgba(205, 127, 50, 0.3);
}

@media (max-width: 768px) {
  .filter-bar {
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .filter-group {
    min-width: unset;
  }
}
</style>
