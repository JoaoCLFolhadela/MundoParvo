import type { Culture } from '../../types';
import spis from './heritage/spis-castle.jpg';
import levoca from './heritage/levoca.jpg';
import banska from './heritage/banska-stiavnica.jpg';
import vlkolinec from './heritage/vlkolinec.jpg';
import bardejov from './heritage/bardejov.jpg';
import ladomirova from './heritage/ladomirova.jpg';
import beech from './heritage/beech.jpg';
import karst from './heritage/dobsina.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 8,
  note: 'Eight sites in all; the Danube Limes (Roman frontier, 2021) has no photo here. Levoča is the 2009 extension of the Spiš listing.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/sk' },
  sites: [
    { name: 'Spiš Castle and associated monuments', place: 'Spišské Podhradie', inscribed: '1993', image: spis, imageCredit: 'Ximonic (Simo Räsänen), CC BY-SA 4.0', imagePage: commons('Spiš_Castle_from_the_south_in_Spiš,_Slovakia,_2016_June.jpg'), detail: 'One of the largest castle complexes in Central Europe, rising from a travertine hill; begun in the 12th century, it was abandoned after a fire in 1780. The listing also covers the nearby chapter of Spišská Kapitula and the village of Žehra.', wiki: 'https://en.wikipedia.org/wiki/Spi%C5%A1_Castle', visitors: { count: 120000, qualifier: 'about', year: '2024', confidence: 'official', covers: 'the castle', source: { name: 'Spiš Museum, via TASR', url: 'https://www.tasr.sk/tasr-clanok/TASR:2025051000000107' } } },
    { name: 'Levoča', place: 'Levoča', inscribed: '2009', image: levoca, imageCredit: 'Pudelek, CC BY-SA 3.0', imagePage: commons('Leutschau_-_Rathaus_und_Dom.jpg'), detail: 'A walled medieval Spiš town with a Renaissance town hall and the Gothic Church of St James, which holds the tallest wooden Gothic altar in the world, carved by Master Paul in the early 16th century.', wiki: 'https://en.wikipedia.org/wiki/Levo%C4%8Da' },
    { name: 'Historic Town of Banská Štiavnica', place: 'Banská Štiavnica', inscribed: '1993', image: banska, imageCredit: 'Richard Managr, public domain', imagePage: commons('SK_BS_Trinity_Square.PNG'), detail: 'A silver- and gold-mining town on the slopes of an old volcano, with Renaissance and baroque houses, two castles and the Mining Academy of 1762, one of the world’s oldest technical colleges. Its mining lakes (tajchy) fed the mine pumps.', wiki: 'https://en.wikipedia.org/wiki/Bansk%C3%A1_%C5%A0tiavnica' },
    { name: 'Vlkolínec', place: 'near Ružomberok', inscribed: '1993', image: vlkolinec, imageCredit: 'Pilar from Catalunya, CC BY-SA 2.0', imagePage: commons('Vlkolinecslovakia001.jpg'), detail: 'A mountain village of about 45 log houses along one street, built in the 14th century and little changed since; it is the best-preserved example of traditional Central European log-house settlement and is still lived in.', wiki: 'https://en.wikipedia.org/wiki/Vlkol%C3%ADnec' },
    { name: 'Bardejov Town Conservation Reserve', place: 'Bardejov', inscribed: '2000', image: bardejov, imageCredit: 'Michał Rawlik, CC BY-SA 4.0', imagePage: commons('Market_Square_of_Bardejov.jpg'), detail: 'A well-preserved medieval trading town with a large market square, a Gothic church of St Giles and a walled old town. It also has a Jewish quarter with a synagogue and a ritual bath.', wiki: 'https://en.wikipedia.org/wiki/Bardejov' },
    { name: 'Wooden Churches of the Slovak Carpathians', place: 'Ladomirová and seven other villages', inscribed: '2008', image: ladomirova, imageCredit: 'Sebastian Mierzwa, CC BY-SA 4.0', imagePage: commons('Ladomirová_(9).jpg'), detail: 'Nine timber churches in the north-east, Catholic, Lutheran and Orthodox, built between the 16th and 18th centuries. The Orthodox church at Ladomirová, in the Rusyn tradition, is the one pictured.', wiki: 'https://en.wikipedia.org/wiki/Wooden_Churches_of_the_Slovak_part_of_the_Carpathian_Mountain_Area' },
    { name: 'Primeval Beech Forests of the Carpathians', place: 'Poloniny and Vihorlat', inscribed: '2007', image: beech, imageCredit: 'Lichinga, CC BY-SA 4.0', imagePage: commons('Poloniny_-_Beech_forest_virgin_area_01.JPG'), detail: 'Untouched beech woods on the Ukrainian border, the first part of a large shared listing that now covers 18 countries. They show how beech spread across Europe after the last Ice Age.', wiki: 'https://en.wikipedia.org/wiki/Primeval_Beech_Forests_of_the_Carpathians_and_Other_Regions_of_Europe' },
    { name: 'Caves of Aggtelek Karst and Slovak Karst', place: 'Slovak Karst and Dobšiná', inscribed: '1995', image: karst, imageCredit: 'Juloml, CC BY-SA 3.0', imagePage: commons('Dobsinska_ladova_cave.jpg'), detail: 'A cross-border karst system with some 700 caves across the two countries. The Dobšiná Ice Cave is among the first caves in Europe lit by electricity, in 1887.', wiki: 'https://en.wikipedia.org/wiki/Caves_of_Aggtelek_Karst_and_Slovak_Karst', visitors: { count: 123104, year: '2025', confidence: 'computed', covers: 'five Slovak show caves', source: { name: 'Slovak Caves Administration', url: 'https://www.ssj.sk/sk/navstevnost-jaskyn' } } },
  ],
};
