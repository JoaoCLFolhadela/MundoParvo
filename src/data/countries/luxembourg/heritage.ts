import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import oldquarters from './heritage/oldquarters.jpg';
import palace from './heritage/palace.jpg';
import cathedral from './heritage/cathedral.jpg';
import vianden from './heritage/vianden.jpg';
import echternach from './heritage/echternach.jpg';
import bourscheid from './heritage/bourscheid.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  note: 'Luxembourg has one World Heritage site. The other cards are the next best-known landmarks and one UNESCO intangible tradition; the old town’s palace and cathedral lie inside the inscribed area. No yearly visitor counts were found for any of them.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lu' },
  sites: [
    {
      name: 'Old Quarters and Fortifications of Luxembourg City',
      place: 'Luxembourg City',
      inscribed: '1994',
      image: oldquarters,
      imageCredit: '@@oldquarters@@',
      imagePage: commons('@@oldquarters_title@@'),
      detail: 'The old town perched over the Alzette and Pétrusse gorges, once among the strongest fortresses in Europe, the "Gibraltar of the North". Its casemates, tunnels cut into the Bock rock, are the best-known part. Most of the walls were dismantled after 1867.',
      wiki: 'https://en.wikipedia.org/wiki/City_of_Luxembourg:_its_Old_Quarters_and_Fortifications',
    },
    {
      name: 'Grand Ducal Palace',
      place: 'Luxembourg City',
      inscribed: 'Inside the 1994 zone',
      image: palace,
      imageCredit: '@@palace@@',
      imagePage: commons('@@palace_title@@'),
      detail: 'The official city residence of the Grand Duke, a Renaissance building from the 1570s with a Flemish-style façade, used for state functions and open to visitors in summer.',
      wiki: 'https://en.wikipedia.org/wiki/Grand_Ducal_Palace,_Luxembourg',
    },
    {
      name: 'Notre-Dame Cathedral',
      place: 'Luxembourg City',
      inscribed: 'Inside the 1994 zone',
      image: cathedral,
      imageCredit: '@@cathedral@@',
      imagePage: commons('@@cathedral_title@@'),
      detail: 'A late-Gothic Jesuit church of the early 1600s that became the cathedral in 1870. It holds the shrine of Our Lady, Comforter of the Afflicted, and the royal crypt of the grand ducal family.',
      wiki: 'https://en.wikipedia.org/wiki/Notre-Dame_Cathedral,_Luxembourg',
    },
    {
      name: 'Vianden Castle',
      place: 'Vianden',
      inscribed: 'Not inscribed',
      image: vianden,
      imageCredit: '@@vianden@@',
      imagePage: commons('@@vianden_title@@'),
      detail: 'One of the largest feudal castles west of the Rhine, built from the 11th to 14th centuries above the Our valley and restored in the 20th century. Victor Hugo lived in the town in exile.',
      wiki: 'https://en.wikipedia.org/wiki/Vianden_Castle',
    },
    {
      name: 'Echternach Abbey and the hopping procession',
      place: 'Echternach',
      inscribed: '2010 (intangible)',
      image: echternach,
      imageCredit: '@@echternach@@',
      imagePage: commons('@@echternach_title@@'),
      detail: 'Founded by Saint Willibrord around 698, Luxembourg’s oldest town centres on its abbey and basilica. Each Whit Tuesday thousands hop in procession to the saint’s tomb, a tradition on the UNESCO intangible heritage list since 2010.',
      wiki: 'https://en.wikipedia.org/wiki/Dancing_procession_of_Echternach',
    },
    {
      name: 'Bourscheid Castle',
      place: 'Bourscheid',
      inscribed: 'Not inscribed',
      image: bourscheid,
      imageCredit: '@@bourscheid@@',
      imagePage: commons('@@bourscheid_title@@'),
      detail: 'A ruined 10th-century hill fortress on a rock above the Sûre, one of the largest castles in the country, with a walkable curtain wall and towers.',
      wiki: 'https://en.wikipedia.org/wiki/Bourscheid_Castle',
    },
  ],
};
