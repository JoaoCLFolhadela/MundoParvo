import type { Culture } from '../../types';
import sophia from './heritage/sophia.jpg';
import lviv from './heritage/lviv.jpg';
import odesa from './heritage/odesa.jpg';
import chernivtsi from './heritage/chernivtsi.jpg';
import tserkva from './heritage/tserkva.jpg';
import chersonese from './heritage/chersonese.jpg';
import struve from './heritage/struve.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 8,
  note: 'The war has cut tourism. The Carpathian Beech Forests, the eighth site, is a transnational natural site with no photo here.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ua' },
  sites: [
    { name: 'Kyiv: Saint-Sophia Cathedral and Kyiv-Pechersk Lavra', place: 'Kyiv', inscribed: '1990', image: sophia, imageCredit: 'Rbrechko, CC BY-SA 4.0', imagePage: commons("80-391-0151_Kyiv_St.Sophia's_Cathedral_RB_18.jpg"), detail: 'The cathedral, begun in 1037 under Yaroslav the Wise, keeps 11th-century mosaics and frescoes; the Lavra monastery, founded in 1051, has gilded domes and catacombs. Both sit on UNESCO’s danger list because of the war.', wiki: 'https://en.wikipedia.org/wiki/Saint_Sophia_Cathedral,_Kyiv' },
    { name: 'L’viv: Ensemble of the Historic Centre', place: 'Lviv', inscribed: '1998', image: lviv, imageCredit: 'Romankravchuk, CC BY-SA 4.0', imagePage: commons('Lvivrynok2018.jpg'), detail: 'A well-preserved city founded in the 13th century with Gothic, Renaissance and baroque houses around Rynok Square, merchant churches of several faiths and a coffee-house culture. On the danger list since 2023.', wiki: 'https://en.wikipedia.org/wiki/Lviv', visitors: { count: 1700000, qualifier: 'about', year: '2024', confidence: 'official', covers: 'whole city', source: { name: 'City of Lviv, via Dyvys.info', url: 'https://dyvys.info/2026/04/23/lviv-pryjnyav-17-mln-turystiv/' } } },
    { name: 'Historic Centre of Odesa', place: 'Odesa', inscribed: '2023', image: odesa, imageCredit: 'Posterrr, CC BY-SA 4.0', imagePage: commons('Odesa_Opera_and_Ballet_Theatre_P1250965.jpg'), detail: 'A 19th-century port city planned on a grid, with the neoclassical and baroque Opera and Ballet Theatre, the Potemkin Stairs and the Black Sea waterfront. Inscribed in January 2023 and put on the danger list at once, after repeated Russian missile strikes.', wiki: 'https://en.wikipedia.org/wiki/Odesa_Opera_and_Ballet_Theater' },
    { name: 'Residence of Bukovinian and Dalmatian Metropolitans', place: 'Chernivtsi', inscribed: '2011', image: chernivtsi, imageCredit: 'Artem Vynohradov, CC BY-SA 4.0', imagePage: commons('Chernivtsi_University_main_building.jpg'), detail: 'A red-brick, Byzantine-Moorish complex built in 1864–82 by the Czech architect Josef Hlávka, now the main building of Chernivtsi University.', wiki: 'https://en.wikipedia.org/wiki/Chernivtsi_University', visitors: { count: 63000, qualifier: 'over', year: '2024', confidence: 'official', source: { name: 'Chernivtsi Region, via Suspilne', url: 'https://suspilne.media/chernivtsi/894603-aki-misca-bukovini-vidviduut-najbilse-turistiv/' } } },
    { name: 'Wooden Tserkvas of the Carpathian Region', place: 'Carpathians (Poland and Ukraine)', inscribed: '2013', image: tserkva, imageCredit: 'Haidamac, CC BY-SA 4.0', imagePage: commons('46-255-0017_Matkiv_DSC_3600.jpg'), detail: 'Sixteen log churches in Ukraine and Poland, built from the 16th to the 19th centuries by Boyko, Lemko and Hutsul carpenters, with tiered roofs and onion domes; the church of Matkiv is shown.', wiki: 'https://en.wikipedia.org/wiki/Wooden_Tserkvas_of_the_Carpathian_Region_in_Poland_and_Ukraine' },
    { name: 'Ancient City of Tauric Chersonese and its Chora', place: 'Sevastopol, Crimea', inscribed: '2013', image: chersonese, imageCredit: 'Dmitry A. Mottl, CC BY-SA 3.0', imagePage: commons('Chersonesos_ruins.jpg'), detail: 'A Greek colony founded in the 5th century BC on the Black Sea, later Roman and Byzantine; its ruins and the cathedral of St Volodymyr lie in Crimea, which Russia has occupied since 2014. UNESCO added it to the danger list in July 2026.', wiki: 'https://en.wikipedia.org/wiki/Chersonesos_Taurica' },
    { name: 'Struve Geodetic Arc', place: 'Felshtyn, Khmelnytskyi Oblast (with nine other countries)', inscribed: '2005', image: struve, imageCredit: 'Volodymyr D-k, CC BY-SA 3.0', imagePage: commons('Struve_Geodetic_Arc_in_Felshtyn.jpg'), detail: 'A chain of 34 survey points built in 1816–55 by the astronomer Friedrich Struve from Norway to the Black Sea to measure the shape of the Earth; Ukraine has four of them, including the one at Felshtyn.', wiki: 'https://en.wikipedia.org/wiki/Struve_Geodetic_Arc' },
  ],
};
