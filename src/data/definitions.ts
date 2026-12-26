import type { IndicatorKey } from './indicators';

/**
 * What a stat means, in one short line, shown from its name (components/Term.tsx). One text per stat,
 * the same in the ledger, the overview and Trends. Names that explain themselves have none.
 * Each line must match how the figure is measured by its source.
 */
export const DEFINITIONS: Record<string, string> = {
  // Economy
  GDP: 'Gross domestic product: the value of everything produced in the country in a year.',
  'GDP per capita': 'GDP divided by the number of people. It is not what a person earns.',
  'GDP growth': 'How much more the country produced than the year before, with price rises taken out.',
  Unemployment: 'The share of people working or looking for work who have no job.',
  Inflation: 'How much consumer prices rose in a year.',
  Exports: 'Goods and services sold abroad, compared with GDP.',
  'Public debt': 'All the government owes, compared with one year of GDP.',
  'Budget balance': 'What all levels of government collect minus what they spend in a year. A minus is a deficit.',
  'Credit rating': 'A rating agency’s grade of how surely the government will repay its debts. AAA is the best.',
  'Military spending': 'What the government spends on its armed forces in a year, compared with GDP.',
  'Education spending': 'What the government spends on schools and universities in a year, compared with GDP.',
  'Health spending': 'All spending on health care, public and private, compared with GDP.',
  'Power produced': 'All the electricity generated in a year.',
  'Power per capita': 'Electricity generated in a year, divided by the number of people.',
  'Renewable electricity': 'The share of electricity from water, wind, sun, plants and the Earth’s heat.',
  'Energy use per capita': 'All energy used (power, heating, transport, industry), divided by the number of people.',
  'CO2 per capita': 'Carbon dioxide from fossil fuels and industry in a year, divided by the number of people.',
  'Top power source': 'What generates the most electricity, and its share.',
  'Nuclear reactors': 'Reactors that split atoms to make electricity.',
  'Highest point': 'The highest ground in the country, measured from sea level.',
  'Longest river': 'The longest river that flows through or along the country, measured from its source to its mouth.',
  'Power imports': 'Electricity bought from abroad minus electricity sold, compared with what is used.',
  'Top 5 firms': 'The yearly sales of the five biggest companies, compared with GDP.',
  'Large firms': 'The share of the value businesses add that comes from the biggest ones, usually 250 or more people.',
  'Hours worked a year': 'The hours the average worker puts in over a year.',
  'Tourists a year': 'Visits from abroad with at least one night’s stay. One person can count more than once.',
  // Society
  Obesity: 'The share of adults with a body mass index of 30 or more.',
  'Tobacco use': 'The share of people aged 15 and over who smoke or chew tobacco. Vaping is not counted.',
  'Men’s height': 'The average height of grown men born in 1996.',
  Democracy: 'A score from 0 to 1 for free and fair elections and the freedom to speak and organise. 1 is the most democratic.',
  'Women in parliament': 'The share of seats held by women, in the lower house where there are two.',
  'Meat eaten': 'The meat available to eat over a year, including what is thrown away.',
  'Births minus deaths': 'How much the population grew or shrank in a year without anyone moving.',
  'Net migration': 'People who moved in minus people who moved out, in a year.',
  'Median age': 'Half the people are younger than this, half are older.',
  'Human Development Index': 'A United Nations score from 0 to 1 that combines health, schooling and income.',
  'Life expectancy': 'How long a baby born now would live if death rates stayed as they are.',
  'Minimum wage': 'The least an employer may legally pay, per month, before tax.',
  'Monthly pay': 'The average full-time wage per month, before tax. Most people earn less than the average.',
  'At risk of poverty': 'The share of people living on less than 60% of the middle income.',
  'Murder rate': 'Intentional killings in a year for every 100,000 people.',
  'Rich–poor gap': 'How many times more income the richest fifth gets than the poorest fifth.',
  'House price rise': 'How much dearer homes have become. Other price rises are not taken out.',
  Corruption: 'How honest the public sector is seen to be, from 0 to 100. Higher means less corrupt.',
  Happiness: 'How people rate their own life, on average, from 0 to 10.',
  'Foreign residents': 'People living here who are citizens of another country.',
  'Born abroad': 'People living here who were born in another country, whatever their passport now.',
  // Land
  Area: 'Land and inland water together.',
  Realm: 'Land, overseas territories and sea zone together.',
  'Land border': 'The total length of the borders shared with other countries.',
  Coastline: 'The length of the sea shore. It depends on how finely it is measured.',
  'Sea zone': 'The sea up to 200 nautical miles off the coast, where the country alone may fish, drill and mine.',
  Type: 'The kind of climate found over most of the country, the most widespread first.',
  'Mean temperature': 'The average over the whole country, day and night, all year.',
  Rainfall: 'Rain and snow in an average year, as the depth of water.',
  'Mean elevation': 'The average height of the land above sea level.',
  'Forest cover': 'The share of the land covered by forest.',
  'Agricultural land': 'The share of the land used for crops and grazing.',
  'Protected land': 'The share of the land set aside to protect nature.',
  // Culture
  'UNESCO World Heritage sites': 'Places the United Nations lists as worth protecting for all humanity.',
  Cuisine: 'TasteAtlas score of the national food, from ratings of its dishes and ingredients.',
  // Charted in Trends only
  'Calories per capita a day': 'The food energy available to each person per day, including what is thrown away.',
  'Births per woman': 'How many children a woman would have if today’s birth rates held all her life.',
};

/** Series whose name in the app differs from the ledger row it stands for. */
const BY_KEY: Partial<Record<IndicatorKey, string>> = { area: 'Area', hdi: 'Human Development Index', fertility: 'Births per woman', minimumWage: 'Minimum wage', powerImports: 'Power imports', river: 'Longest river', peak: 'Highest point' };

/** The definition for a charted series, found by its key or else its name. */
export const definitionOf = (key: IndicatorKey | string, label: string): string | undefined =>
  DEFINITIONS[BY_KEY[key as IndicatorKey] ?? label];
