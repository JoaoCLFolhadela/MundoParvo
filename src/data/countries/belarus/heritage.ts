import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mir from './heritage/mir.jpg';
import nesvizh from './heritage/nesvizh.jpg';
import belovezha from './heritage/belovezha.jpg';
import struve from './heritage/struve.jpg';
import brest from './heritage/brest.jpg';
import polotsk from './heritage/polotsk.jpg';
import hrodna from './heritage/hrodna.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 4,
  note: 'Four sites are inscribed (three cultural, one natural, shared with Poland). The cards also show three famous sites that are not on the UNESCO list (marked "Not inscribed" or "Tentative list").',
  source: { name: 'UNESCO World Heritage Centre, Belarus', url: 'https://whc.unesco.org/en/statesparties/by' },
  sites: [
    {
      name: 'Mir Castle Complex',
      place: 'Mir, Hrodna Region',
      inscribed: '2000',
      image: mir,
      imageCredit: 'Вадзім Новикаў, CC BY-SA 3.0',
      imagePage: commons('Комплекс_Мирского_замка.JPG'),
      detail: 'A Gothic castle begun in the early 16th century by the Ilyinich family and later rebuilt in Renaissance and Baroque style by the Radziwiłłs, with five towers and a landscaped park. It stood in ruins after the Napoleonic wars and was restored in the 2000s.',
      wiki: 'https://en.wikipedia.org/wiki/Mir_Castle_Complex',
      visitors: { count: 405000, qualifier: 'about', year: '2024', confidence: 'estimate', source: { name: 'Hrodna.life, citing BelTA', url: 'https://ru.hrodna.life/2026/05/18/turysty-mirski-zamak/' } },
    },
    {
      name: 'Nesvizh Castle & Radziwiłł complex',
      place: 'Nyasvizh, Minsk Region',
      inscribed: '2005',
      image: nesvizh,
      imageCredit: 'Сяргей Кончар, CC BY-SA 3.0',
      imagePage: commons('Нясвіж_і_Нясвіжскі_замак_12.jpg'),
      detail: 'The seat of the powerful Radziwiłł princes from the 16th to the 20th century: a palace and castle ringed by ponds, a Corpus Christi church of 1593 (one of the first Baroque churches in the region) and a park.',
      wiki: 'https://en.wikipedia.org/wiki/Nesvizh_Castle',
      visitors: { count: 320000, qualifier: 'over', year: '2022', confidence: 'official', source: { name: 'Nesvizh museum-reserve, via Minskaya Prauda', url: 'https://mlyn.by/22032023/kogda-czifry-vnushayut-optimizm-kak-obstoyat-dela-s-poseshhaemostyu-muzeya-zapovednika-nesvizh/' } },
    },
    {
      name: 'Białowieża Forest',
      place: 'Brest Region, on the Polish border',
      inscribed: '1992',
      image: belovezha,
      imageCredit: 'Jacek Karczmarz, CC BY-SA 3.0',
      imagePage: commons('Bialowieza_National_Park_in_Poland0029.JPG'),
      detail: 'The largest surviving tract of primeval lowland forest in Europe, shared with Poland (the photo shows the Polish side). Home of the European bison and old-growth oak, spruce and pine; listed in 1979 for Poland, and the Belarusian part was added in 1992.',
      wiki: 'https://en.wikipedia.org/wiki/Bia%C5%82owie%C5%BCa_Forest',
      visitors: { count: 643000, qualifier: 'over', year: '2025', confidence: 'official', covers: 'national park', source: { name: 'Belovezhskaya Pushcha National Park, via Online Brest', url: 'https://onlinebrest.by/novosti/v-belovezhskoy-pusche-gotovyat-novinki-dlya-turistov-podrobnosti' } },
    },
    {
      name: 'Struve Geodetic Arc',
      place: 'Several points, e.g. Ivatsevichy',
      inscribed: '2005',
      image: struve,
      imageCredit: 'Viktar Palstsiuk, CC BY-SA 4.0',
      imagePage: commons('Struve_Geodetic_Arc,_Ivatsevichy.jpg'),
      detail: 'A chain of 34 survey triangulation points on the 2,820 km arc from Hammerfest in Norway to the Black Sea, measured in 1816–1855 to find the size and shape of the Earth. This is the point at Ivatsevichy.',
      wiki: 'https://en.wikipedia.org/wiki/Struve_Geodetic_Arc',
    },
    {
      name: 'Brest Fortress',
      place: 'Brest',
      inscribed: 'Not inscribed',
      image: brest,
      imageCredit: 'Alexxx1979, CC BY-SA 4.0',
      imagePage: commons('Brest_Brest_Fortress_Kholm_Gate_9209_2150.jpg'),
      detail: 'A 19th-century Russian fortress on the Polish border, the site of a famous Soviet defence against the German attack of 22 June 1941. It is now a memorial complex.',
      wiki: 'https://en.wikipedia.org/wiki/Brest_Fortress',
      visitors: { count: 723000, year: '2025', confidence: 'official', source: { name: 'Soyuz.by', url: 'https://soyuz.by/en/society/brest-fortress-draws-2-8m-visitors-in-five-years' } },
    },
    {
      name: 'St Sophia Cathedral, Polotsk',
      place: 'Polotsk, Vitebsk Region',
      inscribed: 'Tentative list',
      image: polotsk,
      imageCredit: 'Александр Липилин, CC BY-SA 3.0',
      imagePage: commons('Полацк._Сафійскі_сабор.jpg'),
      detail: 'An 11th-century cathedral of the Principality of Polotsk, rebuilt as a Baroque church in the 1700s. Polotsk is among the oldest towns in the country, and Euphrosyne of Polotsk, a 12th-century saint, is local.',
      wiki: 'https://en.wikipedia.org/wiki/Saint_Sophia_Cathedral,_Polotsk',
    },
    {
      name: 'Hrodna Old Castle',
      place: 'Hrodna',
      inscribed: 'Not inscribed',
      image: hrodna,
      imageCredit: 'Mike1979 Russia, CC BY-SA 3.0',
      imagePage: commons('Hrodna_Old_Castle_2023-06-25_5509.jpg'),
      detail: 'A hilltop castle on the Neman, once a residence of the Grand Dukes of Lithuania and Polish kings, rebuilt in the 20th century. Hrodna has the most intact historic centre in western Belarus.',
      wiki: 'https://en.wikipedia.org/wiki/Old_Grodno_Castle',
      visitors: { count: 196000, qualifier: 'about', year: '2024', confidence: 'official', covers: 'Old Castle', source: { name: 'Belarus Ministry of Culture', url: 'https://kultura.gov.by/en/news/nearly-200-000-people-visit-grodno-s-old-castle-in-2024/' } },
    },
  ],
};
