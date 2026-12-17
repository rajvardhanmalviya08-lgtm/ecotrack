const ACTIVITY_CATEGORIES = {
  'Tree Plantation': { basePoints: 20, defaultUnit: 'trees', maxQuantity: 50 },
  'Save Water': { basePoints: 10, defaultUnit: 'liters', maxQuantity: 500 },
  'Save Electricity': { basePoints: 10, defaultUnit: 'kWh', maxQuantity: 100 },
  Cycling: { basePoints: 15, defaultUnit: 'km', maxQuantity: 150 },
  Walking: { basePoints: 10, defaultUnit: 'km', maxQuantity: 50 },
  Recycling: { basePoints: 10, defaultUnit: 'kg', maxQuantity: 100 },
  'Reduce Plastic Usage': { basePoints: 5, defaultUnit: 'items', maxQuantity: 100 },
};

const DAILY_POINT_LIMIT = 200;

const BADGES = [
  {
    id: 'first_green_step',
    name: 'First Green Step',
    description: 'Logged your very first eco-friendly activity.',
    condition: (stats) => stats.totalActivities >= 1,
  },
  {
    id: 'water_saver',
    name: 'Water Saver',
    description: 'Completed 3 or more Save Water activities.',
    condition: (stats) => (stats.categoryCounts['Save Water'] || 0) >= 3,
  },
  {
    id: 'energy_saver',
    name: 'Energy Saver',
    description: 'Completed 3 or more Save Electricity activities.',
    condition: (stats) => (stats.categoryCounts['Save Electricity'] || 0) >= 3,
  },
  {
    id: 'nature_protector',
    name: 'Nature Protector',
    description: 'Planted trees or recycled 5+ times.',
    condition: (stats) =>
      (stats.categoryCounts['Tree Plantation'] || 0) >= 1 &&
      stats.totalActivities >= 5,
  },
  {
    id: 'green_champion',
    name: 'Green Champion',
    description: 'Earned 250 or more total Green Points.',
    condition: (stats) => stats.totalPoints >= 250,
  },
];

const getLevelFromPoints = (points) => {
  if (points >= 1000) return 'Climate Hero';
  if (points >= 500) return 'Eco Guardian';
  if (points >= 250) return 'Green Champion';
  if (points >= 100) return 'Eco Explorer';
  if (points >= 25) return 'Green Sprout';
  return 'Seedling';
};

module.exports = {
  ACTIVITY_CATEGORIES,
  DAILY_POINT_LIMIT,
  BADGES,
  getLevelFromPoints,
};
