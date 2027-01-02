import type { Dress } from '../../types';
import photo0 from './dress/creole-festival-dress.jpg';
import photo1 from './dress/madras-cloth.jpg';
import photo2 from './dress/carnival-costume.jpg';

export const dress: Dress[] = [
  {
    name: 'Creole festival dress',
    region: 'Antigua and Barbuda',
    detail:
      'Creole festival clothing often pairs a full skirt with a head tie. This regional example comes from Martinique.',
    image: photo0,
    imageCredit: 'Frameme~commonswiki, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Martinique_Costumes.JPG',
  },
  {
    name: 'Madras cloth',
    region: 'Caribbean',
    detail: 'Checked cotton is cut into skirts, bodices or folded head ties. The picture shows a sample of the fabric.',
    image: photo1,
    imageCredit: 'MadrasFabricPreppy, CC BY-SA 4.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Patchwork_madras_fabric,_made_from_Indian_cotton_madras_plaid.jpg',
  },
  {
    name: 'Carnival costume',
    region: 'Antigua and Barbuda',
    detail: 'Costumed performers wear bright fabrics and feathered accessories.',
    image: photo2,
    imageCredit: 'Bluefizz32, CC BY 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Anucarnival1.JPG',
  },
];
