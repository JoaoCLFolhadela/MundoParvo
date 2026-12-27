import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import botanic from './heritage/botanic.jpg';
import thianhockkeng from './heritage/thianhockkeng.jpg';
import mariamman from './heritage/mariamman.jpg';
import sultan from './heritage/sultan.jpg';
import nationalgallery from './heritage/nationalgallery.jpg';
import gardensbay from './heritage/gardensbay.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Singapore has one World Heritage site, the Botanic Gardens. The other cards are well-known landmarks that are not inscribed.', source: { name: 'National Heritage Board', url: 'https://www.nhb.gov.sg/what-we-do/our-work/sector-development/unesco/singapore-botanic-gardens' }, sites: [
{ name: "Singapore Botanic Gardens", place: "Tanglin", inscribed: '2015', image: botanic, imageCredit: 'CREDIT_botanic', imagePage: 'PAGE_botanic', detail: "A tropical garden begun in 1859, where research helped start the rubber trade of Southeast Asia.", wiki: "https://en.wikipedia.org/wiki/Singapore_Botanic_Gardens" },
{ name: "Thian Hock Keng Temple", place: "Telok Ayer", inscribed: 'Not inscribed', image: thianhockkeng, imageCredit: 'CREDIT_thianhockkeng', imagePage: 'PAGE_thianhockkeng', detail: "A Hokkien temple to the sea goddess Mazu, built around 1840 by migrants giving thanks for a safe voyage.", wiki: "https://en.wikipedia.org/wiki/Thian_Hock_Keng" },
{ name: "Sri Mariamman Temple", place: "Chinatown", inscribed: 'Not inscribed', image: mariamman, imageCredit: 'CREDIT_mariamman', imagePage: 'PAGE_mariamman', detail: "The oldest Hindu temple in the country, founded in 1827, with a tall tower crowded with painted figures.", wiki: "https://en.wikipedia.org/wiki/Sri_Mariamman_Temple,_Singapore" },
{ name: "Sultan Mosque", place: "Kampong Glam", inscribed: 'Not inscribed', image: sultan, imageCredit: 'CREDIT_sultan', imagePage: 'PAGE_sultan', detail: "A golden-domed mosque completed in the early 1930s at the heart of the old Malay quarter.", wiki: "https://en.wikipedia.org/wiki/Masjid_Sultan" },
{ name: "National Gallery Singapore", place: "Civic District", inscribed: 'Not inscribed', image: nationalgallery, imageCredit: 'CREDIT_nationalgallery', imagePage: 'PAGE_nationalgallery', detail: "The former Supreme Court and City Hall, joined into a museum of Southeast Asian art.", wiki: "https://en.wikipedia.org/wiki/National_Gallery_Singapore" },
{ name: "Gardens by the Bay", place: "Marina Bay", inscribed: 'Not inscribed', image: gardensbay, imageCredit: 'CREDIT_gardensbay', imagePage: 'PAGE_gardensbay', detail: "Parkland on reclaimed land, with glass domes and towering planted “supertrees”.", wiki: "https://en.wikipedia.org/wiki/Gardens_by_the_Bay" },
] };
