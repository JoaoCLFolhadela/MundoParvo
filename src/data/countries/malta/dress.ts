import type { Dress } from '../../types';
// Photos and paintings: Wikimedia Commons, credited on each card
import faldetta from './dress/faldetta.jpg';
import santaKatarina from './dress/santa-katarina.jpg';
import musicians from './dress/street-musicians.jpg';
import carnival from './dress/carnival.jpg';
import liotard from './dress/liotard.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Għonnella (faldetta)',
    region: 'Malta and Gozo',
    image: faldetta,
    imageCredit: 'Vincenzo Feneck (The Met), CC0',
    imagePage: commons('Ancient_Maltese_Costume,_A_Lady_in_a_Faldetta_MET_DP804194.jpg'),
    detail: 'A black, hooded cloak with a stiffened brim, once worn by Maltese women over their dress to church and in the street, and the island’s best-known traditional garment. It faded from daily use in the 20th century. This early 19th-century watercolour by Vincenzo Feneck shows a lady in the faldetta over a laced bodice, with gold earrings and a lace collar.',
    wiki: 'https://en.wikipedia.org/wiki/Gh%C3%B6nnella',
  },
  {
    name: 'Village musicians’ dress',
    region: 'Maltese countryside and Valletta',
    image: musicians,
    imageCredit: 'Girolamo Gianni, public domain',
    imagePage: commons('Girolamo_Gianni_-_Street_Musicians_in_Traditional_Maltese_Costume.jpg'),
    detail: 'A 19th-century painting of street musicians at a Valletta gate: a bagpiper playing the żaqq and a boy with a tambourine, in waistcoats, white shirts, red waist sashes and caps, barefoot or in sandals, as villagers dressed at festas.',
    wiki: 'https://en.wikipedia.org/wiki/Culture_of_Malta',
  },
  {
    name: 'Santa Katarina feast costume',
    region: 'Żurrieq',
    image: santaKatarina,
    imageCredit: 'Renata Apan, CC BY-SA 4.0',
    imagePage: commons('17th_century_Maltese_aristocracy_reenacted_today_-portrait_of_maltese_man_in_traditional_costume_during_Santa_Katarina_feast_in_Zurrieq.jpg'),
    detail: 'At the feast of Saint Catherine in Żurrieq, townspeople dress in costumes of the 17th-century Maltese nobility and the Knights’ era. The portrait shows the style: a red velvet cap with a black plume, a lace collar and a red doublet with gold braid.',
    wiki: 'https://en.wikipedia.org/wiki/%C5%BBurrieq',
  },
  {
    name: 'Maltese carnival costumes',
    region: 'Valletta and Nadur',
    image: carnival,
    imageCredit: 'Agustinagava, CC BY-SA 4.0',
    imagePage: commons('Maltese_Costumes_@_Carnival.jpg'),
    detail: 'Malta’s carnival has been held since the time of the Knights in 1535. Children and adults dress in elaborate costumes, and floats, dance troupes and masks parade in Valletta; Nadur on Gozo is known for a wilder, satirical and macabre version.',
    wiki: 'https://en.wikipedia.org/wiki/Maltese_Carnival',
  },
  {
    name: 'Lady’s silk costume',
    region: 'Valletta, 18th century',
    image: liotard,
    imageCredit: 'Jean-Étienne Liotard, CC0 (National Gallery of Art)',
    imagePage: commons('Jean-%C3%89tienne_Liotard,_An_Elegant_Young_Woman_in_Maltese_Costume,_c._1744,_NGA_125692.jpg'),
    detail: 'A pastel by the Swiss painter Liotard (c. 1744) of a young woman in Maltese dress of the time: a black silk veil and skirt, a brocade bodice with gilt buttons, a white lace-trimmed fichu and a blue velvet muff. The black silk veil is the forerunner of the faldetta.',
    wiki: 'https://en.wikipedia.org/wiki/Jean-%C3%89tienne_Liotard',
  },
];
