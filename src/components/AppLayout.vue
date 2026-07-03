<template>
  <div class="layout">
    <nav class="navbar">
      <div class="container navbar-inner">
        <router-link to="/" class="logo">
          <span class="logo-icon">⚽🤖</span>
          <span class="logo-text">AI 世界杯计算器</span>
        </router-link>
        <button class="menu-toggle" @click="menuOpen = !menuOpen" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div class="nav-links" :class="{ open: menuOpen }">
          <router-link to="/" class="nav-link" @click="menuOpen = false">首页</router-link>
          <router-link to="/calculator" class="nav-link" @click="menuOpen = false">AI计算器</router-link>
          <router-link to="/comparison" class="nav-link" @click="menuOpen = false">球队对比</router-link>
          <router-link to="/predict" class="nav-link" @click="menuOpen = false">预测冠军</router-link>
        </div>
      </div>
    </nav>
    <main class="main-content">
      <slot />
    </main>
    <footer class="footer">
      <div class="container footer-inner">
        <p>&copy; 2026 World Cup AI Calculator. Powered by Vue 3 + Chart.js.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-nav-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border-bottom: 1px solid var(--color-card-border);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--color-text);
  font-weight: 700;
  font-size: 1.1rem;
}

.logo-icon {
  font-size: 1.5rem;
}

.logo-text {
  background: linear-gradient(135deg, var(--color-text), var(--color-accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  gap: var(--spacing-xs);
}

.nav-link {
  padding: 8px 16px;
  border-radius: var(--border-radius-sm);
  color: var(--color-text-muted);
  font-weight: 500;
  transition: all 0.2s;
}

.nav-link:hover,
.nav-link.router-link-exact-active {
  color: var(--color-text);
  background: var(--color-card-bg);
}

.nav-link.router-link-exact-active {
  color: var(--color-accent);
}

/* Menu toggle (mobile) */
.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.menu-toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  transition: all 0.3s;
}

/* Main content */
.main-content {
  flex: 1;
}

/* Footer */
.footer {
  border-top: 1px solid var(--color-card-border);
  padding: var(--spacing-lg) 0;
  margin-top: auto;
}

.footer-inner {
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .menu-toggle {
    display: flex;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--color-nav-bg);
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
    border-bottom: 1px solid var(--color-card-border);
    padding: var(--spacing-sm);
  }

  .nav-links.open {
    display: flex;
  }

  .nav-link {
    padding: 12px 16px;
  }
}
</style>
