import type { Culture } from '../../types';
import berat from './heritage/berat.jpg';
import gjirokaster from './heritage/gjirokaster.jpg';
import butrint from './heritage/butrint.jpg';
import ohrid from './heritage/ohrid.jpg';
import kruje from './heritage/kruje.jpg';
import rozafa from './heritage/rozafa.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 4,
  note: 'Four properties: Butrint, the Historic Centres of Berat and Gjirokastra (one property, shown as two cards), the Ohrid region (shared with North Macedonia) and the Ancient and Primeval Beech Forests (shared). Krujë and Rozafa are shown as well-known sites that are not inscribed.',
  source: { name: 'UNESCO World Heritage Centre: Albania', url: 'https://whc.unesco.org/en/statesparties/AL' },
  sites: [
    {
      name: 'Butrint',
      place: 'Sarandë',
      inscribed: '1992',
      image: butrint,
      imageCredit: 'Geoff Wong, CC BY 2.0',
      imagePage: commons('Amphitheatre_of_Butrint_2009.jpg'),
      detail: 'A Greek, Roman and Venetian city on a peninsula in a lagoon near Corfu, with a Roman theatre, a baptistery with mosaics and a Venetian castle. Extended in 1999.',
      wiki: 'https://en.wikipedia.org/wiki/Butrint',
      visitors: { count: 295152, year: '2025', confidence: 'official', source: { name: 'Albanian Ministry of Culture', url: 'https://mtks.gov.al/newsroom/mbi-1-5-milion-vizitore-vendas-dhe-te-huaj-ne-sitet-tona-kulturore-gjate-vitit-2025/' } },
    },
    {
      name: 'Historic Centre of Berat',
      place: 'Berat',
      inscribed: '2008',
      image: berat,
      imageCredit: 'Arianit, CC BY-SA 4.0',
      imagePage: commons('Berat_57.jpg'),
      detail: 'The "town of a thousand windows": Ottoman houses stacked up a hillside below a citadel, with Byzantine churches and mosques. Added in 2008 as an extension of the Gjirokastra listing of 2005.',
      wiki: 'https://en.wikipedia.org/wiki/Berat',
      visitors: { count: 1000000, qualifier: 'over', year: '2026', confidence: 'official', covers: 'whole city, to October', source: { name: 'Municipality of Berat, via Paparaci', url: 'https://paparaci.com/611682/mbi-nje-milion-turiste-ne-berat-per-dhjete-muaj-vjeshta-sjell-ture-degustimi-te-veres/' } },
    },
    {
      name: 'Historic Centre of Gjirokastra',
      place: 'Gjirokastër',
      inscribed: '2005',
      image: gjirokaster,
      imageCredit: 'Armin (Flickr octopuzz), CC BY-SA 2.0',
      imagePage: commons('Gjirokaster_2016-2017.jpg'),
      detail: 'The "stone city" of fortified tower houses and cobbled lanes below a huge castle, the birthplace of both the dictator Enver Hoxha and the writer Ismail Kadare.',
      wiki: 'https://en.wikipedia.org/wiki/Gjirokast%C3%ABr',
      visitors: { count: 307164, year: '2025', confidence: 'official', covers: 'castle', source: { name: 'Albanian Ministry of Culture', url: 'https://mtks.gov.al/newsroom/mbi-1-5-milion-vizitore-vendas-dhe-te-huaj-ne-sitet-tona-kulturore-gjate-vitit-2025/' } },
    },
    {
      name: 'Natural and Cultural Heritage of the Ohrid region',
      place: 'Lake Ohrid, Pogradec',
      inscribed: '2019',
      image: ohrid,
      imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
      imagePage: commons('Pogradec,_Lake_Ohrid_-_Albania.jpg'),
      detail: 'One of Europe\'s oldest and deepest lakes, home to species found nowhere else. The North Macedonian side was inscribed in 1979–80; the Albanian shore was added in 2019.',
      wiki: 'https://en.wikipedia.org/wiki/Lake_Ohrid', imagePage: 'https://commons.wikimedia.org/wiki/File:Point_above_Ohrid_Lake_(31521075588).jpg'
    },
    {
      name: 'Krujë and its castle',
      place: 'Krujë',
      inscribed: 'Not inscribed',
      image: kruje,
      imageCredit: 'Chris Walts, CC BY-SA 2.0',
      imagePage: commons('Kruj%C3%AB-KrujaAlbania_2016.jpg'),
      detail: 'The mountain fortress of the 15th-century hero Skanderbeg, who held out against the Ottomans. It holds the national Skanderbeg Museum and an old bazaar.',
      wiki: 'https://en.wikipedia.org/wiki/Kruj%C3%AB',
      visitors: { count: 182083, year: '2025', confidence: 'official', covers: 'castle museum', source: { name: 'Albanian Ministry of Culture', url: 'https://mtks.gov.al/newsroom/mbi-1-5-milion-vizitore-vendas-dhe-te-huaj-ne-sitet-tona-kulturore-gjate-vitit-2025/' } },
    },
    {
      name: 'Rozafa Castle',
      place: 'Shkodër',
      inscribed: 'Not inscribed',
      image: rozafa,
      imageCredit: 'Bdx, CC BY-SA 3.0',
      imagePage: commons('Rozafa_Castle_in_July_2013_(5).JPG'),
      detail: 'A hilltop fortress over the confluence of the Buna and Drin rivers, tied to the legend of a woman walled alive in its foundations. Shkodër is the main city of the north.',
      wiki: 'https://en.wikipedia.org/wiki/Rozafa_Castle',
      visitors: { count: 178942, year: '2025', confidence: 'official', source: { name: 'Albanian Ministry of Culture', url: 'https://mtks.gov.al/newsroom/mbi-1-5-milion-vizitore-vendas-dhe-te-huaj-ne-sitet-tona-kulturore-gjate-vitit-2025/' } },
    },
  ],
};
