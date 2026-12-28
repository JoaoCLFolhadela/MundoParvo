/** What each stat can believably be: a figure outside its range is flagged, and never used to fill a gap. */
export const RANGE = {
  gdpGrowth: [-60, 100], inflation: [-30, 1000], unemployment: [0, 60], exports: [0.5, 250],
  lifeExpectancy: [30, 90], fertility: [0.5, 8], murder: [0, 120], military: [0, 40],
  education: [0.5, 16], health: [1, 30], debt: [0, 400], budgetBalance: [-60, 60],
  forest: [0, 100], farmland: [0, 90], protected: [0, 100], hdi: [0.2, 1], happiness: [1, 8.5],
  cleanGovernment: [0, 100], gap: [2, 40], co2: [0, 70], rain: [0, 5000], temperature: [-30, 35],
  obesity: [0, 80], tobacco: [0, 70], height: [150, 195], hours: [1000, 3500], tourists: [0, 2e8], tourismRevenue: [0, 5e11],
  democracy: [0, 1], womenParliament: [0, 70], meat: [1, 180],
  medianAge: [13, 60], over65: [0.5, 40], calories: [1200, 4500], renewableShare: [0, 100],
};
export const believable = (key, v) => !RANGE[key] || (v >= RANGE[key][0] && v <= RANGE[key][1]);

/** Stats that move slowly: a latest figure far from the years before it is more likely an error than news. */
export const STEADY = ['gdpPerCapita', 'population', 'area', 'lifeExpectancy', 'exports', 'military', 'education',
  'health', 'forest', 'farmland', 'protected', 'calories', 'fertility'];
