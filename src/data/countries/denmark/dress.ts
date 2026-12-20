import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import fano from './dress/fano.jpg';
import livgarden from './dress/livgarden.jpg';
import studenterhue from './dress/studenterhue.jpg';
import fastelavn from './dress/fastelavn.jpg';
import karneval from './dress/aalborg-karneval.jpg';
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
    name: 'Royal Life Guards',
    region: 'Copenhagen',
    image: livgarden,
    imageCredit: 'Elgaard, CC BY-SA 4.0',
    imagePage: commons('Livgarden_rosenborg.jpg'),
    detail: 'The Royal Life Guards (Den Kongelige Livgarde), founded in 1658, wear a blue tunic, white belt and a tall black bearskin hat. They guard Amalienborg and Rosenborg Castle, and march from Rosenborg to Amalienborg every day for the changing of the guard at noon.',
    wiki: 'https://en.wikipedia.org/wiki/Royal_Life_Guards_(Denmark)',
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
    name: 'Fastelavn costumes',
    region: 'All of Denmark',
    image: fastelavn,
    imageCredit: 'Unknown author, public domain (Royal Danish Library)',
    imagePage: commons('Boern_og_fastelavnstoende_1937_kgl_bib_billedsamling.jpg'),
    detail: 'In February or March, before Lent, children dress up as cowboys, princesses and cats and “beat the cat out of the barrel”: a barrel is smashed with sticks until the last piece falls, and the child who does so is crowned cat king or queen. Sweet fastelavnsboller are eaten. The photograph is from 1937.',
    wiki: 'https://en.wikipedia.org/wiki/Fastelavn',
  },
  {
    name: 'Aalborg Carnival',
    region: 'Aalborg, North Jutland',
    image: karneval,
    imageCredit: 'Fulhamzimmer, CC BY-SA 4.0',
    imagePage: commons('Aalborg_Karneval.jpg'),
    detail: 'Northern Europe’s biggest carnival, held every May since 1983: tens of thousands of people in homemade costumes parade through the city in a rolling street party.',
    wiki: 'https://en.wikipedia.org/wiki/Aalborg_Carnival',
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
