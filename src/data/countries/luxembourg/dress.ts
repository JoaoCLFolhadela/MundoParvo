import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import countryDweller from './dress/country-dweller.jpg';
import echternach from './dress/echternach-procession.jpg';
import dancers from './dress/bellwald-dancers.jpg';
import clergy from './dress/bellwald-clergy.jpg';
import musicians from './dress/bellwald-musicians.jpg';
import scarf from './dress/pilgrim-scarf.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

// Luxembourg has no everyday national costume; these are the festive and ceremonial dress traditions that survive.
export const dress: Dress[] = [
  {
    name: 'Country-dweller costume',
    region: 'Countryside',
    image: countryDweller,
    imageCredit: 'Bdx, CC0',
    imagePage: commons('Manneken_Pis,_GardeRobe,_Luxembourg,_Country-dweller.jpg'),
    detail: 'The rural Sunday dress of the 19th century, with a dark waistcoat, wide-brimmed hat and neckerchief, as worn on the costume wardrobe of the Manneken Pis statue in Luxembourg. Today it appears only at folklore festivals and historical parades.',
  },
  {
    name: 'Echternach procession dress',
    region: 'Echternach',
    image: echternach,
    imageCredit: 'David Edgar, CC BY-SA 3.0',
    imagePage: commons('EchternachDancingProcession.jpg'),
    detail: 'Pilgrims, musicians and clergy in white and dark Sunday dress hop through the town every Whit Tuesday in honour of Saint Willibrord, a UNESCO-listed tradition that is the most visible survival of festive dress in the country.',
  },
  {
    name: 'Dancing pilgrims',
    region: 'Echternach',
    image: dancers,
    imageCredit: 'J.M. Bellwald, public domain',
    imagePage: commons('J.M._Bellwald,_Echternach,_Procession_dansante_-_Danseurs.jpg'),
    detail: 'Early 1900s photograph of dancers in their Sunday best, men in dark jackets and hats and women in long skirts and bonnets, hopping in rows linked by white handkerchiefs.',
  },
  {
    name: 'Clergy vestments of the procession',
    region: 'Echternach',
    image: clergy,
    imageCredit: 'J.M. Bellwald, public domain',
    imagePage: commons('J.M._Bellwald,_Echternach,_Procession_dansante_-_clergé.jpg'),
    detail: 'Priests in surplices and stoles lead the dancing procession, a historic photograph showing the liturgical dress that frames the pilgrims on Whit Tuesday.',
  },
  {
    name: 'Procession musicians',
    region: 'Echternach',
    image: musicians,
    imageCredit: 'J.M. Bellwald, public domain',
    imagePage: commons('J.M._Bellwald,_Echternach,_Procession_dansante_-_Les_violons-101..jpg'),
    detail: 'Fiddlers in dark town clothes play the polka-like Saint Willibrord tune that sets the pace of the dancers, in an early 20th-century photograph.',
  },
  {
    name: 'Pilgrim handkerchief',
    region: 'Echternach',
    image: scarf,
    imageCredit: 'GilPe, CC BY-SA 4.0',
    imagePage: commons('Luxembourg,_foulard_procession_dansante_(101).jpg'),
    detail: 'Dancers hold the ends of a white handkerchief or scarf as they hop through the streets, the one accessory common to every participant of the modern procession.',
  },
];
