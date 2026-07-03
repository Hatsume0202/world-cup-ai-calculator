<template>
  <div class="calculator-page">
    <div class="container">
      <h1 class="section-title">🧮 AI 算力计算器</h1>
      <p class="page-desc">选择球队和AI参数，计算各队能支撑多少场AI分析比赛</p>

      <div class="calculator-layout">
        <div class="controls-panel glass-card">
          <h2 class="panel-title">⚙️ 配置参数</h2>

          <div class="control-group">
            <TeamSelect v-model="selectedTeamName" label="选择球队" />
            <div class="selected-team-info" v-if="selectedTeam">
              <span
                class="team-badge"
                :style="{ background: selectedTeam.color + '22', color: selectedTeam.color, borderColor: selectedTeam.color }"
              >
                {{ selectedTeam.name }}
              </span>
              <span class="budget-info">
                预算: <strong>${{ formatNumber(selectedTeam.budget) }}</strong>
              </span>
            </div>
          </div>

          <div class="control-group">
            <IntensitySlider v-model="intensity" />
          </div>

          <div class="control-group">
            <GpuSelector v-model="gpuType" />
          </div>

          <button class="btn btn-primary btn-calculate" @click="calculate">
            ✨ 开始计算
          </button>
        </div>

        <div class="result-panel">
          <Transition name="fade" mode="out-in">
            <div v-if="!calculated" class="placeholder glass-card">
              <div class="placeholder-icon">📋</div>
              <p>选择球队和参数后点击"开始计算"</p>
            </div>

            <div v-else key="result" class="result-wrapper">
              <ResultCard
                :team="selectedTeam"
                :budget="selectedTeam.budget"
                :intensityLabel="intensityLabel"
                :gpuPrice="gpuPrice"
                :costPerMatch="result.costPerMatch"
                :matches="result.matches"
              />
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { teams, intensityLevels, gpuTypes, calculateMatches } from '../data/teams.js'
import TeamSelect from '../components/TeamSelect.vue'
import IntensitySlider from '../components/IntensitySlider.vue'
import GpuSelector from '../components/GpuSelector.vue'
import ResultCard from '../components/ResultCard.vue'

const selectedTeamName = ref('')
const intensity = ref(50)
const gpuType = ref('A100')
const result = ref(null)
const calculated = ref(false)

const selectedTeam = computed(() => {
  return teams.find((t) => t.englishName === selectedTeamName.value) || null
})

const intensityLabel = computed(() => {
  const level = intensityLevels.find((l) => l.value === intensity.value)
  return level ? `${level.label} (${level.description})` : '-'
})

const gpuPrice = computed(() => {
  const gpu = gpuTypes.find((g) => g.name === gpuType.value)
  return gpu ? gpu.price : 0
})

function formatNumber(num) {
  return num.toLocaleString('en-US')
}

function calculate() {
  if (!selectedTeam.value) return
  result.value = calculateMatches(selectedTeam.value.budget, intensity.value, gpuPrice.value)
  calculated.value = true
}
</script>

<style scoped>
.calculator-page {
  padding: var(--spacing-xl) 0;
}

.page-desc {
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-xl);
  font-size: 1.05rem;
}

.calculator-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
  align-items: start;
}

.controls-panel {
  padding: var(--spacing-xl);
}

.panel-title {
  font-size: 1.2rem;
  margin-bottom: var(--spacing-lg);
  color: var(--color-text);
}

.control-group {
  margin-bottom: var(--spacing-lg);
}

.selected-team-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
}

.team-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid;
}

.budget-info {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.budget-info strong {
  color: var(--color-text);
}

.btn-calculate {
  width: 100%;
  margin-top: var(--spacing-md);
  padding: 14px;
  font-size: 1.05rem;
}

.result-panel {
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder {
  width: 100%;
  max-width: 480px;
  text-align: center;
  padding: var(--spacing-3xl) var(--spacing-xl);
}

.placeholder-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.placeholder p {
  color: var(--color-text-muted);
  font-size: 1rem;
}

.result-wrapper {
  width: 100%;
}

@media (max-width: 768px) {
  .calculator-layout {
    grid-template-columns: 1fr;
  }

  .controls-panel {
    padding: var(--spacing-lg);
  }
}
</style>
