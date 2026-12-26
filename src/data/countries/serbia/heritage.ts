import type { Culture } from '../../types';
import studenica from './heritage/studenica.jpg';
import sopocani from './heritage/sopocani.jpg';
import gamzigrad from './heritage/gamzigrad.jpg';
import decani from './heritage/decani.jpg';
import lepenskiVir from './heritage/lepenski-vir.jpg';
import petrovaradin from './heritage/petrovaradin.jpg';
import manasija from './heritage/manasija.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 5,
  note: 'Five sites are inscribed, all cultural. The Stećci graveyards (2016) are shared with Bosnia and Herzegovina, Croatia and Montenegro and are not pictured. The Medieval Monuments in Kosovo are inscribed under Serbia\u2019s name by UNESCO, while Kosovo is administered separately and Serbia does not recognise its independence. Three famous sites fill the rest of the cards: Manasija is on the tentative list (2010) and Lepenski Vir lies inside the tentative Đerdap National Park, while Petrovaradin is on no list.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/rs' },
  sites: [
    { name: 'Studenica Monastery', place: 'near Kraljevo', inscribed: '1986', image: studenica, imageCredit: 'DjordjeMarkovic, CC BY-SA 4.0', imagePage: commons('Manastir_Studenica,_Bogorodi\u010dina_crkva_sa_ulaznim_portalom.jpg'), detail: 'Founded in the late 12th century by Stefan Nemanja, founder of the Serbian medieval state, it holds the white marble Church of the Virgin and the King\u2019s Church, with Byzantine frescoes that influenced later Serbian art. Nemanja is buried here.', wiki: 'https://en.wikipedia.org/wiki/Studenica_monastery' },
    { name: 'Stari Ras and Sopoćani', place: 'near Novi Pazar', inscribed: '1979', image: sopocani, imageCredit: 'MarkoDekic, CC BY-SA 4.0', imagePage: commons('\u0421\u043e\u043f\u043e\u045b\u0430\u043d\u0438,_\u043f\u043e\u043d\u043e\u0441_\u041d\u0435\u043c\u0430\u045a\u0438\u045b\u0430.jpg'), detail: 'Ras was the first capital of the Nemanjić dynasty. Nearby Sopoćani, built about 1260 by King Uroš I, has 13th-century frescoes counted among the finest of the Byzantine world.', wiki: 'https://en.wikipedia.org/wiki/Sopo%C4%87ani' },
    { name: 'Gamzigrad-Romuliana, Palace of Galerius', place: 'near Zaječar', inscribed: '2007', image: gamzigrad, imageCredit: 'Unknown author, CC BY-SA 3.0, via Wikimedia Commons', imagePage: commons('Romuliana,_from_air.jpg'), detail: 'A fortified palace built at the end of the 3rd century by the Roman emperor Galerius, named after his mother Romula. Galerius was born here and was buried in a mausoleum on the hill above.', wiki: 'https://en.wikipedia.org/wiki/Felix_Romuliana' },
    { name: 'Medieval Monuments in Kosovo (Visoki Dečani)', place: 'Dečani, Kosovo', inscribed: '2004', image: decani, imageCredit: 'Pudelek (Marcin Szala), CC BY-SA 3.0', imagePage: commons('Manastir_Visoki_De\u010dani_(\u041c\u0430\u043d\u0430\u0441\u0442\u0438\u0440_\u0412\u0438\u0441\u043e\u043a\u0438_\u0414\u0435\u0447\u0430\u043d\u0438)_-_by_Pudelek..jpg'), detail: 'A Serbian Orthodox monastery of the 14th century with Romanesque-Gothic architecture and over 1,000 frescoes, guarded by NATO-led peacekeepers. The UNESCO property (2004, extended 2006) also includes Gračanica, the Patriarchate of Peć and Our Lady of Ljeviš.', wiki: 'https://en.wikipedia.org/wiki/Visoki_De%C4%8Dani' },
    { name: 'Lepenski Vir', place: 'Djerdap Gorge', inscribed: 'Not inscribed', image: lepenskiVir, imageCredit: 'Myself (uploader), CC BY 3.0, via Wikimedia Commons', imagePage: commons('Lepenski_Vir_(2).JPG'), detail: 'A Mesolithic and Neolithic settlement on the Danube from about 9,500 years ago, with trapezoid house floors and carved boulder sculptures of fish-faced figures: one of the oldest planned villages in Europe.', wiki: 'https://en.wikipedia.org/wiki/Lepenski_Vir' },
    { name: 'Petrovaradin Fortress', place: 'Novi Sad', inscribed: 'Not inscribed', image: petrovaradin, imageCredit: 'Pudelek (Marcin Szala), CC BY-SA 3.0, via Wikimedia Commons', imagePage: commons('Petrovaradin_Fortress_(P\u00e9terv\u00e1radi_v\u00e1r,_Peterwardein).JPG'), detail: 'The Habsburg \u201cGibraltar on the Danube\u201d, built from 1692 to 1780 with 16 km of tunnels. Its clock tower, with swapped hands, overlooks Novi Sad, and the EXIT festival has been held here.', wiki: 'https://en.wikipedia.org/wiki/Petrovaradin_Fortress' },
    { name: 'Manasija Monastery', place: 'Despotovac', inscribed: 'Tentative list', image: manasija, imageCredit: 'Ivanbuki, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('DJI_0259-12.jpg'), detail: 'A fortified monastery built 1406\u20131418 by Despot Stefan Lazarević, with 11 defensive towers and Morava-school frescoes; it was a centre of learning before the Ottoman conquest.', wiki: 'https://en.wikipedia.org/wiki/Manasija_(monastery)' },
  ],
};
