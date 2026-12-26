import type { Culture } from '../../types';
import istanbul from './heritage/istanbul.jpg';
import goreme from './heritage/goreme.jpg';
import nemrut from './heritage/nemrut.jpg';
import pamukkale from './heritage/pamukkale.jpg';
import safranbolu from './heritage/safranbolu.jpg';
import troy from './heritage/troy.jpg';
import ephesus from './heritage/ephesus.jpg';
import gobekli from './heritage/gobekli.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 22, source: { name: 'Wikipedia: List of World Heritage Sites in Turkey', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Turkey' }, sites: [
{ name: 'Historic Areas of Istanbul', place: 'Istanbul', inscribed: '1985', image: istanbul, imageCredit: 'Adli Wahid, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hagia_Sophia_(228968325).jpeg', detail: 'Hagia Sophia, the Blue Mosque, Topkapı Palace and the old city walls.', wiki: 'https://en.wikipedia.org/wiki/Hagia_Sophia', visitors: { count: 4700000, qualifier: 'about', year: '2025', confidence: 'estimate', covers: 'Topkapı Palace', source: { name: 'Turizm Gazetesi', url: 'https://www.turizmgazetesi.com/haber/dunyanin-en-cok-ziyaret-edilen-20-muzesi-2025-te-161-4-milyon-ziyaretci-agirladi/95503' } } },
{ name: 'Göreme and the Rock Sites of Cappadocia', place: 'Nevşehir', inscribed: '1985', image: goreme, imageCredit: 'Emrahuygun, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Autumn_in_G%C3%B6reme_Valley.jpg', detail: 'Churches and homes carved into soft volcanic rock.', wiki: 'https://en.wikipedia.org/wiki/G%C3%B6reme_National_Park' },
{ name: 'Nemrut Dağ', place: 'Adıyaman', inscribed: '1987', image: nemrut, imageCredit: 'Klearchos Kapoutsis from Santorini, Greece, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mount_Nemrut_-_East_Terrace_(4961323529).jpg', detail: 'Giant stone heads around a royal tomb on a mountain top.', wiki: 'https://en.wikipedia.org/wiki/Mount_Nemrut' },
{ name: 'Hierapolis-Pamukkale', place: 'Denizli', inscribed: '1988', image: pamukkale, imageCredit: 'Biologg, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Pamukkale,_Denizli_2026_68.jpg', detail: 'White mineral terraces below an ancient spa town.', wiki: 'https://en.wikipedia.org/wiki/Pamukkale' },
{ name: 'City of Safranbolu', place: 'Karabük', inscribed: '1994', image: safranbolu, imageCredit: 'Ray Swi-hymn, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:20180107_Safranbolu_1945_(39101010504).jpg', detail: 'A trading town of well-kept Ottoman timber houses.', wiki: 'https://en.wikipedia.org/wiki/Safranbolu' },
{ name: 'Archaeological Site of Troy', place: 'Çanakkale', inscribed: '1998', image: troy, imageCredit: 'CherryX, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Walls_of_Troy_(2).jpg', detail: 'The layered city tied to the legend of the Trojan War.', wiki: 'https://en.wikipedia.org/wiki/Troy' },
{ name: 'Ephesus', place: 'İzmir', inscribed: '2015', image: ephesus, imageCredit: 'Benh LIEU SONG, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ephesus_Celsus_Library_Fa%C3%A7ade.jpg', detail: 'A great ancient city with the Library of Celsus and a vast theatre.', wiki: 'https://en.wikipedia.org/wiki/Ephesus', visitors: { count: 2500000, qualifier: 'about', year: '2025', confidence: 'estimate', source: { name: 'Hürriyet Daily News', url: 'https://www.hurriyetdailynews.com/turkiyes-museums-heritage-sites-draw-over-33-mln-visitors-last-year-217448' } } },
{ name: 'Göbekli Tepe', place: 'Şanlıurfa', inscribed: '2018', image: gobekli, imageCredit: 'Teomancimit, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:G%C3%B6bekli_Tepe,_Urfa.jpg', detail: 'Carved stone pillars raised more than 11,000 years ago.', wiki: 'https://en.wikipedia.org/wiki/G%C3%B6bekli_Tepe' }
] };
