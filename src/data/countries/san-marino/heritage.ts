import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import centre from './heritage/centre.jpg';
import guaita from './heritage/guaita.jpg';
import cesta from './heritage/cesta.jpg';
import montale from './heritage/montale.jpg';
import basilica from './heritage/basilica.jpg';
import palazzo from './heritage/palazzo.jpg';
import borgo from './heritage/borgo.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const inside = 'Inside the 2008 zone';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  note: 'San Marino has one World Heritage site. The other cards show its best-known parts.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1245' },
  sites: [
    { name: 'Historic Centre and Mount Titano', place: 'City of San Marino', inscribed: '2008', image: centre, imageCredit: 'Commonists, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('View_of_Mount_Titano_-_San_Marino.jpg'), detail: 'The mountain, its walls, gates and towers and the old town, listed as a witness to a free republic that has lasted since the Middle Ages.', wiki: 'https://en.wikipedia.org/wiki/Monte_Titano', visitors: { count: 2110000, qualifier: 'over', year: '2025', confidence: 'official', covers: 'whole country', source: { name: 'San Marino Tourism Office, via San Marino RTV', url: 'https://www.sanmarinortv.sm/news/economia-c5/turismo-da-record-oltre-2-milioni-e-110mila-visitatori-nel-2025-mai-cosi-dal-2008-a286033' } } },
    { name: 'Guaita, the first tower', place: 'Monte Titano', inscribed: inside, image: guaita, imageCredit: 'Max_Ryazanov, CC BY-SA 3.0, via Wikimedia Commons', imagePage: commons('Fortress_of_Guaita_2013-09-19.jpg'), detail: 'The oldest and largest of the three towers, a fortress on a sheer rock that once also served as a prison.', wiki: 'https://en.wikipedia.org/wiki/Guaita' },
    { name: 'Cesta, the second tower', place: 'Monte Titano', inscribed: inside, image: cesta, imageCredit: 'Commonists, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('Panorama_of_the_Cesta_Tower_in_San_Marino.jpg'), detail: 'Stands on the highest summit and houses a museum of old arms and armour.', wiki: 'https://en.wikipedia.org/wiki/Cesta' },
    { name: 'Montale, the third tower', place: 'Monte Titano', inscribed: inside, image: montale, imageCredit: 'Commonists, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('Montale_Tower.jpg'), detail: 'A slender watchtower on the southernmost summit. It is the only one of the three that cannot be entered.', wiki: 'https://en.wikipedia.org/wiki/Three_Towers_of_San_Marino' },
    { name: 'Basilica of San Marino', place: 'City of San Marino', inscribed: inside, image: basilica, imageCredit: 'Newbio623, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('Cathedral_San_Marino_-_Exterior.jpg'), detail: 'A neoclassical church of the 19th century that keeps relics of Saint Marinus, the founder.', wiki: 'https://en.wikipedia.org/wiki/Basilica_di_San_Marino' },
    { name: 'Palazzo Pubblico', place: 'City of San Marino', inscribed: inside, image: palazzo, imageCredit: 'Fiat 500e, CC BY 4.0, via Wikimedia Commons', imagePage: commons('Palazzo_Pubblico_-_esterno.jpg'), detail: 'The town hall and seat of government, rebuilt in the late 19th century, where the Great and General Council sits.', wiki: 'https://en.wikipedia.org/wiki/Palazzo_Pubblico_(San_Marino)' },
    { name: 'Borgo Maggiore', place: 'Borgo Maggiore', inscribed: inside, image: borgo, imageCredit: 'Mx. Granger, CC0, via Wikimedia Commons', imagePage: commons('Borgo_Maggiore_seen_from_San_Marino_-_June_2016.jpg'), detail: 'The old market town under the cliffs, whose historic centre belongs to the listed area.', wiki: 'https://en.wikipedia.org/wiki/Borgo_Maggiore' },
  ],
};
