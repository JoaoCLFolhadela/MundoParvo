import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import montSaintMichel from './heritage/mont-saint-michel.jpg';
import versailles from './heritage/versailles.jpg';
import notreDame from './heritage/notre-dame.jpg';
import reims from './heritage/reims.jpg';
import pontDuGard from './heritage/pont-du-gard.jpg';
import carcassonne from './heritage/carcassonne.jpg';
import strasbourg from './heritage/strasbourg.jpg';
import chambord from './heritage/chambord.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 56,
  note: 'A selection of the best-known sites.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/fr' },
  sites: [
    {
      name: 'Palace and Park of Versailles',
      place: 'Versailles',
      inscribed: '1979',
      image: versailles,
      imageCredit: 'King of Hearts, CC BY-SA 4.0',
      imagePage: commons('Palace_of_Versailles_June_2010.jpg'),
      detail: 'Louis XIV’s palace and seat of the French court from 1682 to 1789, with the Hall of Mirrors and gardens by André Le Nôtre. The Treaty of Versailles was signed here in 1919.',
      wiki: 'https://en.wikipedia.org/wiki/Palace_of_Versailles',
      visitors: { count: 8400000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'palace and park', source: { name: 'Palace of Versailles, via News Tank Culture', url: 'https://culture.newstank.fr/article/view/425286/chateau-versailles-8-4-millions-visiteurs-2025-stable-81-visiteurs.html' } },
    },
    {
      name: 'Mont-Saint-Michel and its Bay',
      place: 'Normandy',
      inscribed: '1979',
      image: montSaintMichel,
      imageCredit: 'Lynx1211, CC BY-SA 4.0',
      imagePage: commons('Mont_St_Michel_at_sunrise.jpg'),
      detail: 'A Benedictine abbey on a tidal island, crowned by its spire. The bay has some of Europe’s highest tides; a footbridge replaced the old causeway in 2014 so that the sea can circle the rock again.',
      wiki: 'https://en.wikipedia.org/wiki/Mont-Saint-Michel',
      visitors: { count: 1627042, year: '2025', confidence: 'official', covers: 'abbey', source: { name: 'Centre des monuments nationaux', url: 'https://www.monuments-nationaux.fr/content/download/9922583/file_fr/CP%20fr%C3%A9quentation%202025.pdf' } },
    },
    {
      name: 'Paris, Banks of the Seine',
      place: 'Paris',
      inscribed: '1991',
      image: notreDame,
      imageCredit: 'Ali Sabbagh, CC0',
      imagePage: commons('Notre-Dame_de_Paris,_4_October_2017.jpg'),
      detail: 'The river from the Louvre and Notre-Dame to the Eiffel Tower, with the old islands, bridges and quays. Notre-Dame, begun in 1163, reopened in December 2024 after the 2019 fire.',
      wiki: 'https://en.wikipedia.org/wiki/Paris,_Banks_of_the_Seine',
      visitors: { count: 9000000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'Louvre', source: { name: 'Louvre, via L’Echo touristique', url: 'https://www.lechotouristique.com/article/le-louvre-atteint-9-millions-de-visiteurs-en-2025' } },
    },
    {
      name: 'Reims Cathedral, Palace of Tau and Saint-Remi',
      place: 'Reims',
      inscribed: '1991',
      image: reims,
      imageCredit: 'Odrade123, CC BY-SA 3.0',
      imagePage: commons('Cathédrale_Notre-Dame_de_Reims.jpg'),
      detail: 'The Gothic coronation church of French kings: Clovis was baptised here around 496 and 25 kings were crowned in the cathedral from 1027 to 1825.',
      wiki: 'https://en.wikipedia.org/wiki/Reims_Cathedral',
      visitors: { count: 1700000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'the cathedral', source: { name: 'Reims tourism report 2025, via Journal des Palaces', url: 'https://www.journaldespalaces.com/communique-78056-france-tourisme-reims-bilan-touristique-2025-une-destination-d-exception-qui-confirme-son-attractivite.html' } },
    },
    {
      name: 'Historic Fortified City of Carcassonne',
      place: 'Occitanie',
      inscribed: '1997',
      image: carcassonne,
      imageCredit: 'Jondu11, CC BY-SA 4.0',
      imagePage: commons('Cité_de_Carcassonne.jpg'),
      detail: 'A medieval walled town with 52 towers and two rings of ramparts, heavily restored by Viollet-le-Duc in the 19th century.',
      wiki: 'https://en.wikipedia.org/wiki/Carcassonne',
      visitors: { count: 1861815, year: '2025', confidence: 'estimate', covers: 'walled city', source: { name: 'Aude Tourism', url: 'https://pro.audetourisme.com/uploads/2026/06/2025-bilan-touristique-bd.pdf' } },
    },
    {
      name: 'Strasbourg, Grande-Île and Neustadt',
      place: 'Strasbourg',
      inscribed: '1988',
      image: strasbourg,
      imageCredit: 'Andreas Trepte, CC BY-SA 2.5',
      imagePage: commons('Cathédrale_Notre-Dame_de_Strasbourg.jpg'),
      detail: 'The old island city around the red sandstone cathedral, which was the tallest building in the world from 1647 to 1874, joined to the German-era Neustadt.',
      wiki: 'https://en.wikipedia.org/wiki/Strasbourg_Cathedral',
    },
    {
      name: 'Loire Valley',
      place: 'Centre-Val de Loire',
      inscribed: '2000',
      image: chambord,
      imageCredit: 'Benh LIEU SONG, CC BY-SA 3.0',
      imagePage: commons('Chambord_Castle_Northwest_facade.jpg'),
      detail: 'A cultural landscape of vineyards, towns and Renaissance châteaux between Sully-sur-Loire and Chalonnes; Chambord was begun in 1519 for François I.',
      wiki: 'https://en.wikipedia.org/wiki/Ch%C3%A2teau_de_Chambord',
      visitors: { count: 1220000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'Chambord', source: { name: 'Château de Chambord, via L’Echo touristique', url: 'https://www.lechotouristique.com/article/le-louvre-atteint-9-millions-de-visiteurs-en-2025' } },
    },
    {
      name: 'Pont du Gard',
      place: 'Occitanie',
      inscribed: '1985',
      image: pontDuGard,
      imageCredit: 'Benh LIEU SONG, CC BY-SA 3.0',
      imagePage: commons('Pont_du_Gard_BLS.jpg'),
      detail: 'A three-tier Roman aqueduct bridge, 49 m high, built in the first century AD to carry water to Nîmes.',
      wiki: 'https://en.wikipedia.org/wiki/Pont_du_Gard',
      visitors: { count: 923000, qualifier: 'about', year: '2024', confidence: 'official', source: { name: 'Gard Tourisme', url: 'https://www.protourismegard.com/uploads/2025/07/enquete-de-frequentation-sites-monuments-2024.pdf' } },
    },
  ],
};
