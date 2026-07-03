<template>
  <div class="predict-page">
    <div class="container">
      <h1 class="section-title">🏆 AI 预测冠军</h1>
      <p class="page-desc">
        基于球队基础实力与AI算力预算的综合夺冠概率预测
      </p>

      <div class="predict-actions">
        <button class="btn btn-primary btn-lg" @click="runAIPredict">
          🤖 算力预测
        </button>
        <button class="btn btn-outline btn-lg" @click="runRandomPredict">
          🔮 {{ randomLabel }}
        </button>
      </div>

      <div v-if="results.length > 0" class="results-section">
        <div class="chart-section" :class="{ 'chart-empty': results.length === 0 }">
          <ComparisonChart
            :data="chartData"
            data-key="probability"
            label="夺冠概率 (%)"
            :format-value="chartTooltip"
          />
        </div>

        <div class="rank-section">
          <h2 class="section-title">
            {{ isRandom ? '🔮 玄学排名' : '📊 夺冠概率排名' }}
          </h2>
          <div class="rank-list">
            <div
              v-for="(item, index) in results"
              :key="item.englishName"
              class="rank-card glass-card"
            >
              <div class="rank-header">
                <div class="rank-position">
                  <span v-if="index === 0" class="rank-medal">🥇</span>
                  <span v-else-if="index === 1" class="rank-medal">🥈</span>
                  <span v-else-if="index === 2" class="rank-medal">🥉</span>
                  <span v-else class="rank-num">#{{ index + 1 }}</span>
                </div>
                <div class="rank-team-info">
                  <span class="rank-name">{{ item.name }}</span>
                  <span class="rank-english">{{ item.englishName }}</span>
                </div>
                <div class="rank-probability">
                  {{ formatProbability(item.probability) }}
                </div>
              </div>

              <div class="rank-bar-wrapper">
                <div
                  class="rank-bar"
                  :style="{
                    width: item.probability + '%',
                    background: item.color,
                  }"
                />
              </div>

              <div v-if="!isRandom" class="rank-detail">
                <span class="detail-item">
                  基础实力: <strong>{{ item.baseStrength }}</strong>
                </span>
                <span class="detail-sep">|</span>
                <span class="detail-item">
                  AI算力加成: <strong>{{ item.aiBonus.toFixed(1) }}</strong>
                </span>
              </div>
              <div v-else class="rank-detail">
                <span class="detail-item">玄学评分</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state glass-card">
        <div class="empty-icon">🤖</div>
        <p class="empty-text">
          点击上方按钮，开始预测冠军！
        </p>
        <p class="empty-hint">
          「算力预测」基于球队实力和AI预算进行科学计算<br />
          「随机玄学预测」看运气——点击试试！
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { teams, predictChampion, randomPredict } from '../data/teams.js'
import ComparisonChart from '../components/ComparisonChart.vue'

const results = ref([])
const isRandom = ref(false)
const randomLabel = ref('随机玄学预测')

const chartData = computed(() => results.value)

function chartTooltip(ctx) {
  return `${ctx.raw.toFixed(1)}%`
}

function formatProbability(val) {
  return val.toFixed(1) + '%'
}

function runAIPredict() {
  results.value = predictChampion(teams)
  isRandom.value = false
  randomLabel.value = '随机玄学预测'
}

function runRandomPredict() {
  results.value = randomPredict(teams)
  isRandom.value = true
  randomLabel.value = '再摇一次'
}
</script>

<style scoped>
.predict-page {
  padding: var(--spacing-xl) 0;
}

.page-desc {
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-xl);
  font-size: 1.05rem;
}

/* Action buttons */
.predict-actions {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-2xl);
  flex-wrap: wrap;
}

/* Chart section */
.chart-section {
  min-height: 500px;
  margin-bottom: var(--spacing-2xl);
}

/* Rank section */
.rank-section {
  padding-bottom: var(--spacing-2xl);
}

.rank-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.rank-card {
  padding: var(--spacing-md) var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.rank-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.rank-position {
  width: 40px;
  flex-shrink: 0;
  text-align: center;
}

.rank-medal {
  font-size: 1.5rem;
}

.rank-num {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-muted);
}

.rank-team-info {
  flex: 1;
  min-width: 0;
}

.rank-name {
  font-weight: 700;
  font-size: 1.05rem;
  margin-right: var(--spacing-sm);
}

.rank-english {
  font-weight: 400;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.rank-probability {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-accent);
  flex-shrink: 0;
}

/* Progress bar */
.rank-bar-wrapper {
  height: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow: hidden;
}

.rank-bar {
  height: 100%;
  border-radius: 4px;
  transition: width 0.6s ease;
  min-width: 2px;
}

/* Detail row */
.rank-detail {
  display: flex;
  gap: var(--spacing-sm);
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.detail-item strong {
  color: var(--color-text);
}

.detail-sep {
  color: rgba(255, 255, 255, 0.15);
}

/* Empty state */
.empty-state {
  text-align: center;
  padding: var(--spacing-3xl) var(--spacing-xl);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-lg);
}

.empty-text {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: var(--spacing-md);
}

.empty-hint {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.8;
}

@media (max-width: 768px) {
  .predict-actions {
    flex-direction: column;
  }

  .rank-header {
    flex-wrap: wrap;
  }

  .rank-probability {
    margin-left: calc(40px + var(--spacing-md));
  }

  .chart-section {
    min-height: 350px;
  }
}
</style>
