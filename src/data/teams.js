export const teams = [
  { name: '巴西', englishName: 'Brazil', budget: 120000000, color: '#009739' },
  { name: '阿根廷', englishName: 'Argentina', budget: 110000000, color: '#75AADB' },
  { name: '法国', englishName: 'France', budget: 130000000, color: '#002395' },
  { name: '德国', englishName: 'Germany', budget: 115000000, color: '#000000' },
  { name: '英格兰', englishName: 'England', budget: 140000000, color: '#C8102E' },
  { name: '西班牙', englishName: 'Spain', budget: 100000000, color: '#C60B1E' },
  { name: '荷兰', englishName: 'Netherlands', budget: 85000000, color: '#FF6600' },
  { name: '葡萄牙', englishName: 'Portugal', budget: 95000000, color: '#006600' },
  { name: '意大利', englishName: 'Italy', budget: 90000000, color: '#009246' },
  { name: '克罗地亚', englishName: 'Croatia', budget: 50000000, color: '#ED1C24' },
  { name: '比利时', englishName: 'Belgium', budget: 70000000, color: '#E22726' },
  { name: '乌拉圭', englishName: 'Uruguay', budget: 45000000, color: '#0018A8' },
  { name: '日本', englishName: 'Japan', budget: 80000000, color: '#BC002D' },
  { name: '韩国', englishName: 'South Korea', budget: 75000000, color: '#003478' },
  { name: '美国', englishName: 'USA', budget: 150000000, color: '#3C3B6E' },
  { name: '墨西哥', englishName: 'Mexico', budget: 60000000, color: '#006847' },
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
