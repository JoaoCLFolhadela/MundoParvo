import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gille from './dress/gille.jpg';
import blancMoussi from './dress/blanc-moussi.jpg';
import holyBlood from './dress/holy-blood.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Gilles of Binche',
    region: 'Binche, Hainaut',
    image: gille,
    imageCredit: 'Marie-Claire, CC BY 3.0',
    imagePage: commons('Binche_-_Les_Gilles.jpg'),
    detail: 'On Shrove Tuesday hundreds of men in padded linen suits stamped with lions and crowns, bells at the belt and wooden clogs, dance through the town. In the afternoon they wear towering ostrich-feather hats and throw oranges to the crowd. The carnival is on UNESCO’s intangible heritage list.',
    wiki: 'https://en.wikipedia.org/wiki/Carnival_of_Binche',
  },
  {
    name: 'Blanc-Moussis',
    region: 'Stavelot, Liège',
    image: blancMoussi,
    imageCredit: 'David Edgar (assumed), CC BY-SA 3.0',
    imagePage: commons('BlancsMoussisProcession.jpg'),
    detail: 'White-robed, long-nosed figures in pointed hoods who run through Stavelot at the Laetare carnival in mid-Lent, striking spectators with pig bladders. The costume, a white cloak with red-trimmed hood and a long false nose, is said to mock the abbey’s monks.',
    wiki: 'https://en.wikipedia.org/wiki/Laetare_(Stavelot)',
  },
  {
    name: 'Procession of the Holy Blood',
    region: 'Bruges',
    image: holyBlood,
    imageCredit: 'Carolus, CC BY 3.0',
    imagePage: commons('SANGUIS_BRUGENSIS14_44.JPG'),
    detail: 'On Ascension Day some 1,500 volunteers in biblical and medieval dress carry the relic of the Holy Blood through Bruges in a procession that has run since the 13th century. It is part of Belgium’s intangible heritage recognised by UNESCO.',
    wiki: 'https://en.wikipedia.org/wiki/Procession_of_the_Holy_Blood',
  },
];
