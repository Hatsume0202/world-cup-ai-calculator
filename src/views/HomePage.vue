<template>
  <div class="home-page">
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="hero-icon">⚽🤖</span>
            World Cup AI 计算器
          </h1>
          <p class="hero-subtitle">
            基于球队赞助预算，计算各队能用 AI 分析多少场世界杯比赛
          </p>
          <div class="hero-actions">
            <router-link to="/calculator" class="btn btn-primary btn-lg">
              开始计算 &rarr;
            </router-link>
            <router-link to="/comparison" class="btn btn-outline btn-lg">
              查看球队对比
            </router-link>
            <router-link to="/predict" class="btn btn-outline btn-lg">
              🏆 预测冠军
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="hot-topics">
      <div class="container">
        <h2 class="section-title">🔥 热点追踪</h2>
        <div class="hot-grid">
          <div class="hot-card glass-card">
            <div class="hot-icon">🤖</div>
            <h3 class="hot-title">科技 · AI算力需求爆发</h3>
            <p class="hot-desc">
              谷歌与SpaceX签署300亿美元GPU租用协议，全球AI算力需求呈指数级增长。
              科技巨头抢购H100芯片，GPU租赁价格持续走高。
            </p>
          </div>
          <div class="hot-card glass-card">
            <div class="hot-icon">⚽</div>
            <h3 class="hot-title">体育 · 世界杯AI革命</h3>
            <p class="hot-desc">
              2026世界杯正在北美举办，各球队纷纷引入AI分析比赛。
              从战术分析到球员表现评估，AI正在改变足球运动的面貌。
            </p>
          </div>
          <div class="hot-card glass-card">
            <div class="hot-icon">📊</div>
            <h3 class="hot-title">财经 · AI泡沫与真实需求</h3>
            <p class="hot-desc">
              资金从AI概念股轮动到实体资产，市场开始理性评估AI的真实价值。
              如何在泡沫与机遇之间找到平衡点成为关键问题。
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="container">
        <div class="features-grid">
          <div class="feature-item glass-card">
            <div class="feature-num">01</div>
            <h3>选择球队</h3>
            <p>从16支世界杯参赛队伍中选择一支</p>
          </div>
          <div class="feature-item glass-card">
            <div class="feature-num">02</div>
            <h3>配置AI参数</h3>
            <p>选择AI分析强度和GPU类型</p>
          </div>
          <div class="feature-item glass-card">
            <div class="feature-num">03</div>
            <h3>获取结果</h3>
            <p>计算每场算力成本和可支撑的场次数</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
/* Hero */
.hero {
  padding: var(--spacing-3xl) 0 var(--spacing-2xl);
  text-align: center;
}

.hero-content {
  max-width: 700px;
  margin: 0 auto;
}

.hero-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: var(--spacing-lg);
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: var(--spacing-md);
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.15rem;
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-xl);
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  flex-wrap: wrap;
}

.btn-lg {
  padding: 14px 32px;
  font-size: 1.05rem;
}

/* Hot topics */
.hot-topics {
  padding: var(--spacing-2xl) 0;
}

.hot-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-lg);
}

.hot-card {
  text-align: center;
  padding: var(--spacing-xl);
}

.hot-icon {
  font-size: 2.5rem;
  margin-bottom: var(--spacing-md);
}

.hot-title {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: var(--spacing-sm);
}

.hot-desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

/* Features */
.features {
  padding: var(--spacing-2xl) 0 var(--spacing-3xl);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-lg);
}

.feature-item {
  text-align: center;
}

.feature-num {
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-accent);
  opacity: 0.5;
  margin-bottom: var(--spacing-sm);
}

.feature-item h3 {
  font-size: 1.1rem;
  margin-bottom: var(--spacing-sm);
}

.feature-item p {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 1.75rem;
  }

  .hero {
    padding: var(--spacing-2xl) 0 var(--spacing-lg);
  }

  .hot-grid,
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
