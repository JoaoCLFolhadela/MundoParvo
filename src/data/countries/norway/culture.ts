import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import gravlaks from './dishes/gravlaks.jpg';
import farikal from './dishes/farikal.jpg';
import multekrem from './dishes/multekrem.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkCoffee from './drinks/coffee.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Norway', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/no.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Norwegian (Bokmål, Nynorsk)',
        note: 'Two written standards of Norwegian are official: Bokmål, used by most, and Nynorsk, built on rural dialects. Sámi languages are recognised in the north, and Finnish (Kven) is spoken by a small minority. Dialects are strong and widely used, even on television.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '17 May', note: 'Constitution Day, marking the signing of the Constitution at Eidsvoll in 1814. Children’s parades in national dress fill every town.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '8',
        year: '2026',
        note: '7 cultural and 1 natural (the Western Norwegian Fjords, Geirangerfjord and Nærøyfjord). They include Bryggen in Bergen, Urnes Stave Church, the Rock Art of Alta, Røros Mining Town, the Vega Archipelago, the Rjukan–Notodden industrial heritage and the Struve Geodetic Arc, shared with nine other countries.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/no' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Fish first: salmon, cod and herring, plus lamb, brown goat cheese, open sandwiches and food preserved for long winters.',
    ranking: {
      hidden: true,
      rank: 41,
      of: 41,
      score: 3.58,
      edition: '2023 (Europe)',
      source: { name: 'TasteAtlas, map of European cuisines with ratings (Jan 2023); the world ranking page could not be read for Norway', url: 'https://www.tasteatlas.com/map-of-european-cuisines-with-ratings' },
    },
    dishes: [
      { course: 'starter', name: 'Gravlaks', detail: 'Salmon cured for days in salt, sugar and dill, sliced thin and served with mustard sauce and bread; the name means "grave salmon" from the old way of burying fish to ferment', image: gravlaks, imageCredit: 'Tomas er, CC BY-SA 3.0' },
      { course: 'main', name: 'Fårikål', detail: 'The national dish: mutton and cabbage layered with whole black pepper and slowly simmered, eaten with boiled potatoes; its feast day is the last Thursday of September', image: farikal, imageCredit: 'Jarvin, CC BY 3.0' },
      { course: 'dessert', name: 'Multekrem', detail: 'Whipped cream folded with Arctic cloudberries, served at Christmas and on special occasions, often with krumkake', image: multekrem, imageCredit: '"color line" on Flickr, CC BY 2.0' },
    ],
    drinks: [
      { name: 'Linie aquavit', kind: 'Spirit', detail: 'Aquavit aged on ships that cross the equator and back' },
      { name: 'Coffee', kind: 'Hot drink', detail: 'Norwegians are among the biggest coffee drinkers in the world', image: drinkCoffee, imageCredit: 'Bex Walton, CC BY 2.0' },
      { name: 'Solo', kind: 'Soft drink', detail: 'Orange soda made since 1934' },
    ],
  },
  music: [
    { name: 'Folk music & the Hardanger fiddle', detail: 'The Hardanger fiddle, with sympathetic strings beneath the bow strings, drives dance tunes from the west; the Sámi joik is a separate, older vocal tradition.' },
    { name: 'Classical & Grieg', detail: 'Edvard Grieg turned folk tunes into Peer Gynt and the Piano Concerto; the Bergen Festival, founded in 1953, and the Oslo Opera House keep the tradition alive.' },
    { name: 'Black metal', detail: 'Bands such as Mayhem, Darkthrone and Emperor shaped extreme metal in the early 1990s, and the genre is now a recognised Norwegian export.' },
    { name: 'Jazz', detail: 'Jan Garbarek, working with ECM Records, and the Molde Jazz festival from 1961 helped build a distinct "Nordic" jazz sound.' },
    { name: 'Modern pop & electronic', detail: 'a-ha, Kygo, Alan Walker, Aurora and Sigrid are among the best-known Norwegian pop and dance acts abroad, and the Eurovision Song Contest remains a national event.' },
  ],
  history: [
    { year: 'c. 8000 BC', event: 'Hunters and fishers settle the ice-free coast; later carvings at Alta and Vingen record their world.' },
    { year: '793–1066', event: 'The Viking Age: Norse seafarers raid and trade from Britain to the Mediterranean and settle Iceland and Greenland.' },
    { year: 'c. 872', event: 'Tradition says Harald Fairhair unites Norway’s petty kingdoms after the battle of Hafrsfjord.' },
    { year: '1030', event: 'Olav II falls at Stiklestad and is later venerated as Saint Olav; Christianity becomes firmly established.' },
    { year: '1349', event: 'The Black Death kills perhaps half the population and weakens the kingdom.' },
    { year: '1397', event: 'The Kalmar Union joins Denmark, Norway and Sweden under one crown; Norway ends up a junior partner.' },
    { year: '1537', event: 'Denmark imposes the Lutheran Reformation; Norway is ruled from Copenhagen for the next three centuries.' },
    { year: '1814', event: 'Denmark cedes Norway to Sweden; Norwegians draw up a liberal constitution at Eidsvoll on 17 May, but accept a union with Sweden.' },
    { year: '1905', event: 'The union with Sweden dissolves peacefully; Prince Carl of Denmark becomes King Haakon VII.' },
    { year: '1913', event: 'Norwegian women win the right to vote in national elections.' },
    { year: '1940–1945', event: 'Germany invades on 9 April 1940 and occupies Norway for five years; King Haakon VII leads resistance from exile in London.' },
    { year: '1949', event: 'Norway is a founding member of NATO.' },
    { year: '1969', event: 'Oil is discovered at Ekofisk in the North Sea, starting an energy boom.' },
    { year: '1972', event: 'Voters reject joining the European Community in a referendum; they reject the EU again in 1994.' },
    { year: '1990', event: 'The government creates the oil fund, now the Government Pension Fund Global.' },
    { year: '2011', event: 'A far-right terrorist kills 77 people in Oslo and on Utøya on 22 July, Norway’s worst peacetime attack.' },
    { year: '2022', event: 'Russia’s invasion of Ukraine pushes Norway to boost gas supply to Europe and raise defence spending.' },
    { year: '2025', event: 'Labour wins the 8 September election and Støre continues as Prime Minister.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=norway' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 31, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and ministers are addressed by first name and bike to work; decisions are shared and consultation is expected.' },
      { id: 'individualism', name: 'Individualism', score: 69, low: 'Group & family first', high: 'Self first', example: 'Independence is prized, though a wide welfare state and strong unions give a safety net.' },
      { id: 'achievement', name: 'Achievement drive', score: 8, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Among the lowest scores in the world: work-life balance, equality and "janteloven" (do not think you are better than others) outweigh status.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 50, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Middling: people follow rules and plan, but also improvise outdoors and accept some risk.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 35, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Respect for tradition and stable norms, though the state saves oil income for future generations.' },
      { id: 'indulgence', name: 'Indulgence', score: 55, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure, cabin trips and outdoor life matter, alongside a restrained, tidy public manner.' },
      {
        id: 'trust',
        example: 'About seven in ten trust strangers: among the highest in the world, like its Nordic neighbours.',
        name: 'Trust in strangers',
        score: 72,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (72.1%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). It was 55% in 1984, 61% in 1993, 65% in 1998 and 73% in 2010.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Friluftsliv: life outdoors', text: 'Skiing, hiking and weekends at the family cabin (hytte) are part of daily life; the right to roam (allemannsretten) lets anyone walk, camp and pick berries on uncultivated land.' },
      { title: 'Janteloven and equality', text: 'A cultural code of modesty says no one should think they are better than others; income differences are among the smallest in the world (Gini 26.9).' },
      { title: 'Dugnad', text: 'Neighbours, clubs and schools meet for unpaid communal work days, a tradition of volunteering that still shapes housing co-ops and sports clubs.' },
      { title: 'Trust and the welfare state', text: 'High trust in strangers and in the state supports high taxes, generous parental leave, and a public service that residents expect to be fair and transparent.' },
      { title: 'Traditions: 17 May and Christmas', text: 'Constitution Day with parades, flags and bunad, and a long Christmas season with julebord parties and ginger biscuits, mark the year.' },
      { title: 'Quiet manners', text: 'Small talk with strangers is brief; a reserved politeness hides warmth, and punctuality and direct speech are valued.' },
    ],
  },
};
