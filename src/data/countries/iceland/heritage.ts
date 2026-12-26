import type { Culture } from '../../types';
import thingvellir from './heritage/thingvellir.jpg';
import surtsey from './heritage/surtsey.jpg';
import vatnajokull from './heritage/vatnajokull.jpg';
import gullfoss from './heritage/gullfoss.jpg';
import jokulsarlon from './heritage/jokulsarlon.jpg';
import hallgrimskirkja from './heritage/hallgrimskirkja.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 3,
  note: 'Iceland has three World Heritage sites. The other three cards are its best-known landmarks, which are not on the list.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/is' },
  sites: [
    { name: 'Þingvellir National Park', place: 'South-west Iceland', inscribed: '2004', image: thingvellir, imageCredit: 'Ivan Sabljak, CC BY-SA 3.0', imagePage: commons('Þingvellir_from_the_information_centre.JPG'), detail: 'The rift valley where the Althing, the world’s oldest surviving parliament, first met in 930 and held its sessions until 1798. Cultural landscape on the boundary of two tectonic plates.', wiki: 'https://en.wikipedia.org/wiki/%C3%9Eingvellir', visitors: { count: 675558, year: '2024', confidence: 'official', covers: 'Kárastaðastígur path', source: { name: 'Icelandic Tourist Board, via Go Car Rental', url: 'https://www.gocarrental.is/itinerary/places-to-visit/most-visited-places-iceland-2024/' } } },
    { name: 'Surtsey', place: 'Off the south coast', inscribed: '2008', image: surtsey, imageCredit: 'Howell Williams, NOAA, public domain', imagePage: commons('Surtsey_eruption_1963.jpg'), detail: 'An island that rose from the sea in an eruption that began in November 1963 and lasted until 1967. It is closed to visitors so scientists can watch plants, birds and insects colonise new land.', wiki: 'https://en.wikipedia.org/wiki/Surtsey' },
    { name: 'Vatnajökull National Park', place: 'South-east Iceland', inscribed: '2019', image: vatnajokull, imageCredit: 'Gummao, CC BY-SA 3.0', imagePage: commons('Hvannadalshnjukur-Vatnajokull_National_Park.JPG'), detail: 'Europe’s largest ice cap and the volcanoes under and around it, where glaciers and geothermal heat shape the land; the park includes Hvannadalshnúkur, Iceland’s highest peak at 2,110 m.', wiki: 'https://en.wikipedia.org/wiki/Vatnaj%C3%B6kull_National_Park', visitors: { count: 190100, year: '2024', confidence: 'official', covers: 'Skaftafell', source: { name: 'Icelandic Tourist Board, via Go Car Rental', url: 'https://www.gocarrental.is/itinerary/places-to-visit/most-visited-places-iceland-2024/' } } },
    { name: 'Gullfoss', place: 'Golden Circle, Hvítá river', inscribed: 'Not listed', image: gullfoss, imageCredit: 'Nickspix, CC BY-SA 4.0', imagePage: commons('Gullfoss_from_the_Air_(cropped).jpg'), detail: 'A two-tier waterfall in a canyon of the Hvítá. In the 1920s a farmer’s daughter, Sigríður Tómasdóttir, fought a plan to dam it, and it became one of Iceland’s first protected sites.', wiki: 'https://en.wikipedia.org/wiki/Gullfoss', visitors: { count: 1575152, year: '2024', confidence: 'official', source: { name: 'Icelandic Tourist Board, via Go Car Rental', url: 'https://www.gocarrental.is/itinerary/places-to-visit/most-visited-places-iceland-2024/' } } },
    { name: 'Jökulsárlón', place: 'Breiðamerkurjökull, south-east', inscribed: 'Not listed', image: jokulsarlon, imageCredit: 'Molechaser, CC BY-SA 2.0', imagePage: commons('Jökulsárlón_lagoon_in_southeastern_Iceland.jpg'), detail: 'A glacier lagoon that grew as the ice retreated, now about 200 m deep, where icebergs float out to sea through a short channel. It lies inside Vatnajökull National Park.', wiki: 'https://en.wikipedia.org/wiki/J%C3%B6kuls%C3%A1rl%C3%B3n', visitors: { count: 871000, qualifier: 'about', year: '2022', confidence: 'official', source: { name: 'Government of Iceland, Jökulsárlón report', url: 'https://www.stjornarradid.is/library/02-Rit-skyrslur-og-skrar/URN/24-02-14%20Jokulsarlon.pdf' } } },
    { name: 'Hallgrímskirkja', place: 'Reykjavík', inscribed: 'Not listed', image: hallgrimskirkja, imageCredit: 'Steinninn, CC BY 4.0', imagePage: commons('Hallgrimskirkja_mai_2026.jpg'), detail: 'The 74.5 m Lutheran church whose concrete steps echo basalt columns, designed by Guðjón Samúelsson and built between 1945 and 1986. Its tower is the main landmark of the capital.', wiki: 'https://en.wikipedia.org/wiki/Hallgr%C3%ADmskirkja' },
  ],
};
