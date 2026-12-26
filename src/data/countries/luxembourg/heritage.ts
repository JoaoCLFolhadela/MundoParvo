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
  note: 'Luxembourg has one World Heritage site. The other cards are the next best-known landmarks and one UNESCO intangible tradition; the old town’s palace and cathedral lie inside the inscribed area.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lu' },
  sites: [
    {
      name: 'Old Quarters and Fortifications of Luxembourg City',
      place: 'Luxembourg City',
      inscribed: '1994',
      image: oldquarters,
      imageCredit: "Wolfgang Staudt, CC BY 2.0, via Wikimedia Commons",
      imagePage: commons("Alzette_River_winding_through_Grund,_Luxembourg.jpg"),
      detail: 'The old town perched over the Alzette and Pétrusse gorges, once among the strongest fortresses in Europe, the "Gibraltar of the North". Its casemates, tunnels cut into the Bock rock, are the best-known part. Most of the walls were dismantled after 1867.',
      wiki: 'https://en.wikipedia.org/wiki/City_of_Luxembourg:_its_Old_Quarters_and_Fortifications',
      visitors: { count: 257555, year: '2025', confidence: 'official', covers: 'the casemates', source: { name: 'Luxembourg City Tourist Office', url: 'https://www.luxembourg-city.com/media/b678793d-41da-4cfb-96e0-00b687501d47/lcto-facts-and-figures-2025.pdf' } },
    },
    {
      name: 'Grand Ducal Palace',
      place: 'Luxembourg City',
      inscribed: 'Inside the 1994 zone',
      image: palace,
      imageCredit: "Berthold Werner, CC BY-SA 4.0, via Wikimedia Commons",
      imagePage: commons("Luxemburg_BW_2016-09-15_11-46-49_stitch.jpg"),
      detail: 'The official city residence of the Grand Duke, a Renaissance building from the 1570s with a Flemish-style façade, used for state functions and open to visitors in summer.',
      wiki: 'https://en.wikipedia.org/wiki/Grand_Ducal_Palace,_Luxembourg',
      visitors: { count: 9655, year: '2025', confidence: 'official', source: { name: 'Luxembourg City Tourist Office', url: 'https://www.luxembourg-city.com/media/b678793d-41da-4cfb-96e0-00b687501d47/lcto-facts-and-figures-2025.pdf' } },
    },
    {
      name: 'Notre-Dame Cathedral',
      place: 'Luxembourg City',
      inscribed: 'Inside the 1994 zone',
      image: cathedral,
      imageCredit: "Michał Jaroszczyk, CC BY 3.0, via Wikimedia Commons",
      imagePage: commons("Luxembourg_City_Eurotrip_(133169443).jpeg"),
      detail: 'A late-Gothic Jesuit church of the early 1600s that became the cathedral in 1870. It holds the shrine of Our Lady, Comforter of the Afflicted, and the royal crypt of the grand ducal family.',
      wiki: 'https://en.wikipedia.org/wiki/Notre-Dame_Cathedral,_Luxembourg',
    },
    {
      name: 'Vianden Castle',
      place: 'Vianden',
      inscribed: 'Not inscribed',
      image: vianden,
      imageCredit: "Jeff Croisé, CC BY-SA 4.0, via Wikimedia Commons",
      imagePage: commons("Burg_Vianden,_Luxemburg.jpg"),
      detail: 'One of the largest feudal castles west of the Rhine, built from the 11th to 14th centuries above the Our valley and restored in the 20th century. Victor Hugo lived in the town in exile.',
      wiki: 'https://en.wikipedia.org/wiki/Vianden_Castle',
      visitors: { count: 200226, qualifier: 'over', year: '2025', confidence: 'official', source: { name: 'Government of Luxembourg', url: 'https://gouvernement.lu/dam-assets/images-documents/actualites/2025/09/25-thill-saison-touristique/doc/factsheet-bilan-touristique-2025.pdf' } },
    },
    {
      name: 'Echternach Abbey and the hopping procession',
      place: 'Echternach',
      inscribed: '2010 (intangible)',
      image: echternach,
      imageCredit: "David Edgar, CC BY-SA 3.0, via Wikimedia Commons",
      imagePage: commons("EchternachDancingProcession.jpg"),
      detail: 'Founded by Saint Willibrord around 698, Luxembourg’s oldest town centres on its abbey and basilica. Each Whit Tuesday thousands hop in procession to the saint’s tomb, a tradition on the UNESCO intangible heritage list since 2010.',
      wiki: 'https://en.wikipedia.org/wiki/Dancing_procession_of_Echternach',
    },
    {
      name: 'Bourscheid Castle',
      place: 'Bourscheid',
      inscribed: 'Not inscribed',
      image: bourscheid,
      imageCredit: "GilPe, CC BY-SA 4.0, via Wikimedia Commons",
      imagePage: commons("Bourscheid,_château_(104).jpg"),
      detail: 'A ruined 10th-century hill fortress on a rock above the Sûre, one of the largest castles in the country, with a walkable curtain wall and towers.',
      wiki: 'https://en.wikipedia.org/wiki/Bourscheid_Castle',
    },
  ],
};
