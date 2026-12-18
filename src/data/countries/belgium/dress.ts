import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gille from './dress/gille.jpg';
import blancMoussi from './dress/blanc-moussi.jpg';
import ommegang from './dress/ommegang.jpg';
import holyBlood from './dress/holy-blood.jpg';
import aalst from './dress/aalst.jpg';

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
    name: 'Ommegang costume',
    region: 'Brussels',
    image: ommegang,
    imageCredit: 'Christophe Degryse, CC BY-SA 4.0',
    imagePage: commons('Ommegang.jpg'),
    detail: 'Every summer on the Grand-Place the Ommegang recreates a 1549 procession for Emperor Charles V: guilds, nobles and giants in Renaissance velvet, brocade and armour. The costumes follow Burgundian and Habsburg court fashion.',
    wiki: 'https://en.wikipedia.org/wiki/Ommegang',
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
  {
    name: 'Aalst carnival',
    region: 'Aalst, East Flanders',
    image: aalst,
    imageCredit: 'Jari Asselman, CC BY-SA 4.0',
    imagePage: commons('Carnaval_11.02.2024_Zondagstoet_groep,_Dest_-_Goe_Schief.png'),
    detail: 'Aalst’s carnival turns on satire: groups build joke costumes and floats that mock politicians and fashions, and the Sunday parade draws huge crowds. It was on UNESCO’s intangible list until 2019, when the town withdrew it after a controversy over antisemitic imagery.',
    wiki: 'https://en.wikipedia.org/wiki/Aalst_Carnival',
  },
];
