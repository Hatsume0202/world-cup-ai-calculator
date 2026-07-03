export const teams = [
  { name: '巴西', englishName: 'Brazil', budget: 120000000, color: '#009739', baseStrength: 95 },
  { name: '阿根廷', englishName: 'Argentina', budget: 110000000, color: '#75AADB', baseStrength: 92 },
  { name: '法国', englishName: 'France', budget: 130000000, color: '#002395', baseStrength: 93 },
  { name: '德国', englishName: 'Germany', budget: 115000000, color: '#000000', baseStrength: 90 },
  { name: '英格兰', englishName: 'England', budget: 140000000, color: '#C8102E', baseStrength: 88 },
  { name: '西班牙', englishName: 'Spain', budget: 100000000, color: '#C60B1E', baseStrength: 87 },
  { name: '荷兰', englishName: 'Netherlands', budget: 85000000, color: '#FF6600', baseStrength: 85 },
  { name: '葡萄牙', englishName: 'Portugal', budget: 95000000, color: '#006600', baseStrength: 84 },
  { name: '意大利', englishName: 'Italy', budget: 90000000, color: '#009246', baseStrength: 83 },
  { name: '比利时', englishName: 'Belgium', budget: 70000000, color: '#E22726', baseStrength: 82 },
  { name: '乌拉圭', englishName: 'Uruguay', budget: 45000000, color: '#0018A8', baseStrength: 80 },
  { name: '克罗地亚', englishName: 'Croatia', budget: 50000000, color: '#ED1C24', baseStrength: 78 },
  { name: '美国', englishName: 'USA', budget: 150000000, color: '#3C3B6E', baseStrength: 75 },
  { name: '墨西哥', englishName: 'Mexico', budget: 60000000, color: '#006847', baseStrength: 73 },
  { name: '日本', englishName: 'Japan', budget: 80000000, color: '#BC002D', baseStrength: 76 },
  { name: '韩国', englishName: 'South Korea', budget: 75000000, color: '#003478', baseStrength: 74 },
]

export const intensityLevels = [
  { label: '低', value: 50, description: '50 GPU小时/场' },
  { label: '中', value: 200, description: '200 GPU小时/场' },
  { label: '高', value: 500, description: '500 GPU小时/场' },
]

export const gpuTypes = [
  { name: 'A100', price: 3, description: '$3/小时' },
  { name: 'H100', price: 8, description: '$8/小时' },
]

export function calculateMatches(budget, intensityHours, gpuPrice) {
  const costPerMatch = intensityHours * gpuPrice
  const matches = Math.floor(budget / costPerMatch)
  return { costPerMatch, matches }
}

/**
 * AI-powered champion prediction based on team strength and budget.
 * formula: finalScore = baseStrength * 0.6 + aiBonus * 0.4
 * where aiBonus = (budget / maxBudget) * 100
 */
export function predictChampion(teamList) {
  const maxBudget = Math.max(...teamList.map((t) => t.budget))

  const scored = teamList.map((team) => {
    const aiBonus = (team.budget / maxBudget) * 100
    const finalScore = team.baseStrength * 0.6 + aiBonus * 0.4
    return { ...team, aiBonus, finalScore }
  })

  const totalScore = scored.reduce((sum, t) => sum + t.finalScore, 0)

  return scored
    .map((t) => ({
      ...t,
      probability: (t.finalScore / totalScore) * 100,
    }))
    .sort((a, b) => b.probability - a.probability)
}

/**
 * Random prediction — assigns each team a random 0-100 score,
 * normalizes to percentages, sorted by probability descending.
 */
export function randomPredict(teamList) {
  const randomScores = teamList.map((team) => ({
    ...team,
    randomScore: Math.random() * 100,
  }))

  const totalRandom = randomScores.reduce((sum, t) => sum + t.randomScore, 0)

  return randomScores
    .map((t) => ({
      ...t,
      aiBonus: 0,
      finalScore: t.randomScore,
      probability: (t.randomScore / totalRandom) * 100,
    }))
    .sort((a, b) => b.probability - a.probability)
}
