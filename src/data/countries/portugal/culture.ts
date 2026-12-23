import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip (bacalhau.jpg: AI generated, not from Commons)
import nata from './dishes/nata.jpg';
import bacalhau from './dishes/bacalhau.jpg';
import ameijoas from './dishes/ameijoas.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkPort from './drinks/port.jpg';
import drinkGinjinha from './drinks/ginjinha.jpg';

export const culture: Culture = {
    customs: {
      title: 'Customs',
      stats: [
        { label: 'Languages', value: 'Portuguese, Mirandese', note: 'Mirandese: regional language, recognised 1999.', confidence: 'official' },
        { label: 'National day', value: '10 June, Day of Portugal', confidence: 'official' },
        {
          label: 'UNESCO World Heritage sites',
          value: '17',
          year: '2026',
          confidence: 'official',
          source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/pt' },
        },
      ],
    },
    heritage,
    dress,
    gastronomy: {
      about: 'Sea and garden cooking: salt cod, grilled sardines, pork and clams, rich rice dishes and egg-yolk sweets from the convents.',
      ranking: {
        rank: 3,
        of: 100,
        score: 4.54,
        edition: '2026/27',
        source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
      },
      dishes: [
        { course: 'starter', name: 'Amêijoas à Bulhão Pato', detail: 'Clams in garlic, olive oil and coriander; No. 91 in TasteAtlas\'s 100 Best Dishes', image: ameijoas, imageCredit: 'ricardo (Flickr), CC BY-SA 2.0' },
        { course: 'main', name: 'Bacalhau', detail: 'Salted cod, said to have a recipe for every day of the year; pictured, loins baked under a golden gratin with piped mash and olives', image: bacalhau, imageCredit: 'AI-generated image' },
        { course: 'dessert', name: 'Pastel de nata', detail: 'Custard tart from the Belém monastery; No. 1 in TasteAtlas\'s 100 Best Pastries', image: nata, imageCredit: 'Mon Œil, CC BY 2.0' },
      ],
      drinks: [
        { name: 'Port wine', kind: 'Wine', detail: 'Fortified wine of the Douro valley, aged in Porto\'s cellars', image: drinkPort, imageCredit: 'Jon Sullivan, Public domain' },
        { name: 'Vinho Verde', kind: 'Wine', detail: 'Light, young wine from the green northwest' },
        { name: 'Ginjinha', kind: 'Liqueur', detail: 'Sour cherry liqueur sold by the shot in Lisbon and Óbidos', image: drinkGinjinha, imageCredit: 'MiguelAlanCS, CC BY-SA 4.0' },
      ],
    },
    music: [
      { name: 'Fado', detail: 'Melancholic song of saudade, UNESCO intangible heritage since 2011. Icons: Amália Rodrigues, Mariza, Carlos do Carmo.' },
      { name: 'Cante Alentejano', detail: 'Unaccompanied group singing from the Alentejo, UNESCO intangible heritage since 2014.' },
      { name: 'Canção de intervenção', detail: 'Protest song of the dictatorship years. Zeca Afonso\'s "Grândola, Vila Morena" was the radio signal confirming the start of the 1974 revolution.' },
      { name: 'Música popular & pimba', detail: 'Festive folk-pop of summer village festivals (arraiais).' },
      { name: 'Modern scene', detail: 'Portuguese hip-hop and Afro-Lusophone sounds (kizomba, kuduro, funaná). Salvador Sobral won Eurovision in 2017.' },
    ],
    history: [
      { year: '1143', event: 'Treaty of Zamora: Portugal recognised as a kingdom under Afonso Henriques.' },
      { year: '1249', event: 'Conquest of the Algarve completes the Portuguese Reconquista.' },
      { year: '1297', event: 'Treaty of Alcañices with Castile fixes borders that are among the oldest in Europe.' },
      { year: '1373', event: 'Alliance with England, confirmed by the Treaty of Windsor (1386); the oldest still in force.' },
      { year: '1415', event: 'Capture of Ceuta opens the Age of Discoveries.' },
      { year: '1498', event: 'Vasco da Gama reaches India by sea.' },
      { year: '1500', event: 'Pedro Álvares Cabral reaches Brazil.' },
      { year: '1580–1640', event: 'Iberian Union under the Spanish crown, ended by the Restoration of Independence.' },
      { year: '1755', event: 'Great Lisbon earthquake and tsunami; the city is rebuilt by the Marquis of Pombal.' },
      { year: '1807–1822', event: 'The royal court flees Napoleon to Rio de Janeiro; Brazil declares independence in 1822.' },
      { year: '1910', event: 'Monarchy overthrown; the First Republic is proclaimed.' },
      { year: '1933–1974', event: 'Estado Novo dictatorship under Salazar, then Caetano; colonial wars in Africa from 1961.' },
      { year: '1974', event: 'Carnation Revolution (25 April) restores democracy almost without bloodshed.' },
      { year: '1986', event: 'Joins the European Economic Community (now the EU).' },
      { year: '1999', event: 'Adopts the euro; hands Macau to China, ending the empire.' },
    ],
    behaviour: {
      source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=portugal' },
      dimensions: [
        { id: 'powerDistance', name: 'Power distance', score: 63, low: 'Flat, equal', high: 'Hierarchical', example: 'Titles like "Senhor Doutor" are used daily and decisions at work usually wait for the boss.' },
        { id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', example: 'Family ties run deep: many adults live near their parents and jobs often come through a "cunha" (a contact).' },
        { id: 'achievement', name: 'Achievement drive', score: 31, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Modesty is valued over boasting, and long family meals matter more than climbing the ladder.' },
        { id: 'uncertainty', name: 'Uncertainty avoidance', score: 99, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Among the highest scores in the world: a strong taste for stable jobs, contracts and paperwork, with a lot of bureaucracy.' },
        { id: 'longTerm', name: 'Long-term orientation', score: 28, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and the past carry weight, and household saving has long been low by European standards.' },
        { id: 'indulgence', name: 'Indulgence', score: 33, low: 'Restrained', high: 'Enjoys life freely', example: 'A more restrained, somewhat fatalistic outlook, echoed in saudade and fado.' },
        {
          id: 'trust',
          example: 'Fewer than one in five trust strangers, one of the lowest levels in Western Europe; trust is built face to face.',
          name: 'Trust in strangers',
          score: 17,
          low: 'Careful with strangers',
          high: 'Most people can be trusted',
          year: '2022',
          note: 'Share of people (16.9%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). For comparison: Denmark 74%, Germany 42%, Spain 41%, France 26%.',
          source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
        },
      ],
      traits: [
        { title: 'Family and relationships first', text: 'Personal networks matter in work and life; trust is built face to face.' },
        { title: 'Formal but warm', text: 'Titles such as "Doutor" and "Engenheiro" are still used; hierarchy is respected at work.' },
        { title: 'Long hours', text: 'Workers put in about 1,764 hours a year (OECD, 2025), above the OECD average of 1,736 and far more than Germany\'s 1,332.' },
        { title: 'Long lunches, late dinners', text: 'Meals are social; coffee (a "bica" or "café") is a constant ritual.' },
        { title: 'Saudade', text: 'A widely cited national feeling of longing and nostalgia, central to fado.' },
      ],
    },
  };
