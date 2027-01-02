import type { Culture } from '../../types';
import photo0 from './heritage/kuk-early-agricultural-site.jpg';
import photo1 from './heritage/mount-wilhelm.jpg';
import photo2 from './heritage/kokoda-track.jpg';
import photo3 from './heritage/rabaul.jpg';
import photo4 from './heritage/sepik.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Papua New Guinea',
    url: 'https://whc.unesco.org/en/statesparties/pg',
  },
  sites: [
    {
      name: 'Kuk Early Agricultural Site',
      place: 'Western Highlands',
      inscribed: '2008',
      detail: 'Archaeological channels record a long history of cultivation in the highlands.',
      image: photo0,
      imageCredit: 'NASA: JPL, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kuk_New_Guinea_2002.jpg',
    },
    {
      name: 'Mount Wilhelm',
      place: 'Chimbu',
      inscribed: 'Not inscribed',
      detail: "The country's highest mountain rises above alpine lakes.",
      image: photo1,
      imageCredit: 'Nomadtales ( talk · contribs ), CC BY-SA 2.1 au',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Mount_Wilhelm.jpg',
    },
    {
      name: 'Kokoda Track',
      place: 'Central and Oro',
      inscribed: 'Not inscribed',
      detail: 'The trail crosses rugged rainforest and mountain ridges.',
      image: photo2,
      imageCredit: 'Luke Brindley, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kokoda_track_Papua_New_Guinea.JPG',
    },
    {
      name: 'Rabaul',
      place: 'East New Britain',
      inscribed: 'Not inscribed',
      detail: 'Volcanic peaks surround the harbour and the town damaged in 1994.',
      image: photo3,
      imageCredit: 'Stefan Krasowski from New York, NY, USA, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Rabaul_from_Vulcanology_Observatory.jpg',
    },
    {
      name: 'Milne Bay Province',
      place: 'Milne Bay',
      inscribed: 'Not inscribed',
      detail: 'Forest-covered islands and sheltered bays lie off the eastern tip.',
    },
    {
      name: 'Sepik',
      place: 'East Sepik',
      inscribed: 'Not inscribed',
      detail: 'The long river crosses wetlands and villages with carved ceremonial houses.',
      image: photo4,
      imageCredit: 'The original uploader was Aliasd at English Wikipedia ., Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sepik-sediment-new.png',
    },
  ],
};
