import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import fano from './dress/fano.jpg';
import studenterhue from './dress/studenterhue.jpg';
import faroese from './dress/faroese.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Fanø folk costume',
    region: 'Fanø and Sønderho, southwest Jutland',
    image: fano,
    imageCredit: 'Jakobine Poulsen, public domain',
    imagePage: commons('Princess_Marie_of_Orléans_in_Fanø_folk_costume_–_Jakobine_Poulsen.jpg'),
    detail: 'Fanø women kept their island costume longer than most Danes: a dark bodice, a long skirt, a silk shawl and a close-fitting cap. Sønderho’s version is the best known. The picture shows Princess Marie of Orléans, wife of Prince Valdemar, wearing it in an early photograph.',
    wiki: 'https://en.wikipedia.org/wiki/Fan%C3%B8',
  },
  {
    name: 'Studenterhue',
    region: 'All of Denmark',
    image: studenterhue,
    imageCredit: 'Glaux (da.wikipedia), public domain',
    imagePage: commons('Studenterhue_gymnasiet_2005.JPG'),
    detail: 'In late June, school-leavers (students) put on a white cap with a coloured band and ride on decorated lorries from house to house, drinking and singing, to celebrate the end of gymnasium. The white cap has been the badge of the Danish student since the 19th century and is worn all summer.',
    wiki: 'https://en.wikipedia.org/wiki/Student_cap',
  },
  {
    name: 'Faroese national costume',
    region: 'Faroe Islands (Kingdom of Denmark)',
    image: faroese,
    imageCredit: 'Erik Christensen, CC BY-SA 3.0',
    imagePage: commons('Faroese_folk_dance_club_from_vagar.jpg'),
    detail: 'Faroese women wear a striped wool skirt, a bodice and a shawl with silver clasps; men wear black knee-breeches with a red waistcoat and a red cap. They are worn on Ólavsøka, the national day on 29 July, and at weddings and folk dances. The Faroes are part of the Kingdom but not of the EU.',
    wiki: 'https://en.wikipedia.org/wiki/Culture_of_the_Faroe_Islands',
  },
];
