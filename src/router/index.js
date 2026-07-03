import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import CalculatorPage from '../views/CalculatorPage.vue'
import ComparisonPage from '../views/ComparisonPage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/calculator', name: 'Calculator', component: CalculatorPage },
  { path: '/comparison', name: 'Comparison', component: ComparisonPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
