import type { Dress } from '../../types';
import photo0 from '../antigua-and-barbuda/dress/creole-festival-dress.jpg';
import photo1 from '../antigua-and-barbuda/dress/madras-cloth.jpg';
import photo2 from '../trinidad-and-tobago/dress/carnival-mas.jpg';

export const dress: Dress[] = [
  {
    name: 'Creole festival dress',
    region: 'Saint Vincent and the Grenadines',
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
    region: 'Saint Vincent and the Grenadines',
    detail: 'Street bands parade in elaborate costumes. This regional example shows Carnival in Trinidad.',
    image: photo2,
    imageCredit: 'Jean-Marc /Jo BeLo/Jhon-John from Caracas, Venezuela, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Orange_Carnival_Masqueraders_in_Trinidad.jpg',
  },
];
