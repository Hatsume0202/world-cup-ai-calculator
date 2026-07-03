<template>
  <div class="comparison-chart glass-card">
    <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
    <div v-else class="chart-empty">
      <p>请选择 GPU 类型和 AI 强度以加载图表</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
})

const chartData = computed(() => {
  if (!props.data || props.data.length === 0) return null

  return {
    labels: props.data.map((d) => d.name),
    datasets: [
      {
        label: '可支撑场次数',
        data: props.data.map((d) => d.matches),
        backgroundColor: props.data.map((d) => d.color + 'CC'),
        borderColor: props.data.map((d) => d.color),
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  }
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      labels: {
        color: '#eaeaea',
        font: { size: 13 },
      },
    },
    tooltip: {
      backgroundColor: 'rgba(26, 26, 46, 0.95)',
      titleColor: '#eaeaea',
      bodyColor: '#eaeaea',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      padding: 12,
      callbacks: {
        label: (ctx) => `${ctx.raw.toLocaleString()} 场`,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: '#a0a0b8',
        font: { size: 11 },
        maxRotation: 45,
      },
      grid: {
        display: false,
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: '#a0a0b8',
        font: { size: 12 },
        callback: (val) => val.toLocaleString(),
      },
      grid: {
        color: 'rgba(255,255,255,0.05)',
      },
    },
  },
}))
</script>

<style scoped>
.comparison-chart {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-empty {
  color: var(--color-text-muted);
  text-align: center;
  padding: var(--spacing-2xl);
}

@media (max-width: 768px) {
  .comparison-chart {
    min-height: 300px;
  }
}
</style>
