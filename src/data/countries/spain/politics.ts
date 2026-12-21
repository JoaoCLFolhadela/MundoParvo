import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import felipePortrait from './portraits/felipe.jpg';
import sanchezPortrait from './portraits/sanchez.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2026 Spanish general election (seats in the Congress of Deputies, 29 November 2026)',
  url: 'https://en.wikipedia.org/wiki/2026_Spanish_general_election',
};

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'A hereditary king is head of state with mostly ceremonial powers; the Prime Minister (President of the Government) and the Council of Ministers answer to the elected Congress of Deputies. Power is shared with 17 autonomous communities and two autonomous cities, each with its own parliament and powers over health, education and more; Catalonia, the Basque Country and Navarre have extra tax and police powers.',
  headOfState: {
    title: 'King of Spain',
    name: 'Felipe VI',
    since: '19 June 2014',
    portrait: felipePortrait,
    portraitCredit: 'Saeima, CC BY-SA 2.0, via Wikimedia Commons',
    bio: 'Born in 1968 in Madrid, he became king when his father Juan Carlos I abdicated on 19 June 2014. He studied at the military academies and at Georgetown University and sailed for Spain at the 1992 Olympics. He married the journalist Letizia Ortiz in 2004; their elder daughter, Leonor, Princess of Asturias, is heir apparent.',
    wiki: 'https://en.wikipedia.org/wiki/Felipe_VI',
  },
  headOfGovernment: {
    title: 'Acting Prime Minister',
    name: 'Pedro Sánchez',
    party: 'PSOE (caretaker government)',
    since: '2 June 2018',
    portrait: sanchezPortrait,
    portraitCredit: 'Pool Moncloa / Carlos Spottorno de las Morenas, attribution licence, via Wikimedia Commons',
    bio: 'Economist from Madrid who led the Socialist Party (PSOE) from 2014 to 2016 and again from 2017 to November 2026. He became Prime Minister in 2018 by winning a no-confidence vote against Mariano Rajoy and was re-elected in 2019 and 2023. After the PP and Vox won a majority on 29 November 2026 he resigned as party leader and said he would leave politics; he stays on as acting Prime Minister until a successor is sworn in, most likely Alberto Núñez Feijóo of the People’s Party.',
    wiki: 'https://en.wikipedia.org/wiki/Pedro_S%C3%A1nchez',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and Council of Ministers',
        role: 'Run the country',
        detail: 'The Congress elects the Prime Minister on the King’s proposal; an absolute majority is needed on the first ballot, a simple majority 48 hours later. If no one wins within two months of the first ballot, parliament is dissolved and a new election held. The cabinet then stays on in a caretaker role.',
      },
      {
        name: 'Congress of Deputies',
        role: 'Makes the laws, controls the government',
        detail: 'The lower house, 350 seats elected for four years by proportional vote in provinces. It can topple a government only through a constructive vote of no confidence that names a replacement, which is how Sánchez took office in 2018.',
      },
      {
        name: 'Senate',
        role: 'Territorial chamber',
        detail: 'The upper house, 267 seats, mostly directly elected by province plus members named by the regions. It can delay laws and veto amendments, but the Congress can override most of its objections.',
      },
      {
        name: 'Autonomous communities',
        role: 'Much of daily government sits below the national level',
        detail: '17 regions run health, schools, social services and much of the policing in some cases (Catalonia, Basque Country, Navarre). Regional parties, above all in Catalonia and the Basque Country, often decide who governs in Madrid.',
      },
      {
        name: 'The King',
        role: 'Head of state, an arbiter',
        detail: 'Proposes the Prime Minister after consulting party leaders, signs laws and is commander of the armed forces. The monarchy is hereditary and acts only on the advice of ministers.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the 1978 Constitution',
        detail: 'Rules on whether laws and regional statutes comply with the Constitution, including disputes between Madrid and the regions such as the 2010 ruling on Catalonia’s statute.',
      },
    ],
    source: { name: 'The Spanish Constitution (English translation, Congress of Deputies)', url: 'https://www.congreso.es/docu/docum/ingles/constitucion_ingles.pdf' },
  },
  parliament: {
    name: 'Congress of Deputies',
    seats: 350,
    lastElection: '29 November 2026',
    nextElection: '2030',
    source: PARLIAMENT,
    parties: [
      { short: 'PP', spectrum: 1.6, name: 'People’s Party (with UPN)', seats: 134, color: '#1d84ce', ideology: 'Conservative, Christian-democratic, centre-right' },
      { short: 'PSOE', spectrum: -1.5, name: 'Spanish Socialist Workers’ Party', seats: 117, color: '#e30613', ideology: 'Social democratic', inGovernment: true },
      { short: 'Vox', spectrum: 3, name: 'Vox', seats: 52, color: '#63be21', ideology: 'Far-right, nationalist, anti-immigration' },
      { short: 'ERC', spectrum: -1.9, name: 'Republican Left of Catalonia', seats: 11, color: '#ffb232', ideology: 'Catalan independence, left-wing' },
      { short: 'FA', spectrum: -2.6, name: 'Broad Front (Frente Amplio)', seats: 10, color: '#b3175d', ideology: 'Left-wing alliance of Sumar’s parties, led by Ada Colau' },
      { short: 'EH Bildu', spectrum: -2.4, name: 'EH Bildu', seats: 7, color: '#a5c930', ideology: 'Basque independence, left-wing' },
      { short: 'Junts', spectrum: 0.8, name: 'Together for Catalonia', seats: 5, color: '#00c3b2', ideology: 'Catalan independence, centre-right' },
      { short: 'AA', spectrum: -2.1, name: 'Adelante Andalucía', seats: 4, color: '#2d8b3c', ideology: 'Andalusian nationalist, left-wing' },
      { short: 'PNV', spectrum: 0.3, name: 'Basque Nationalist Party', seats: 3, color: '#2e7d32', ideology: 'Basque nationalist, Christian-democratic' },
      { short: 'FV', spectrum: -1.5, name: 'Valencian Front', seats: 3, color: '#f08a24', ideology: 'Valencian nationalist, left-wing' },
      { short: 'BNG', spectrum: -2.2, name: 'Galician Nationalist Bloc', seats: 2, color: '#6fb8e5', ideology: 'Galician nationalist, left-wing' },
      { short: 'CC', spectrum: 0.4, name: 'Canarian Coalition', seats: 2, color: '#f2c200', ideology: 'Canarian regionalist, centrist' },
    ],
  },
  ideas: [
    {
      title: 'The snap election',
      text: 'Sánchez dissolved parliament after the PP, Vox and Junts defeated his housing plans in October 2026. In the 29 November vote the PP (with UPN) won 134 seats, the PSOE 117 and Vox 52, giving PP and Vox 186 of 350 seats and a majority in the Senate too. Turnout was the highest since 1982.',
    },
    {
      title: 'Vox at the cabinet table',
      text: 'Feijóo needs Vox to reach a majority, and talks are under way. A coalition would be the first with a far-right party in a national government since Franco’s death in 1975. Vox wants guarantees of visibility and its own ministries; immigration is the sticking point, and PNV and Junts floated a technical PSOE abstention that both big parties rejected.',
    },
    {
      title: 'A tense handover',
      text: 'Sánchez met Feijóo on 14 December 2026 to agree a transition team. The PP asked the caretaker cabinet for more than 90 commitments, such as no pardons or new appointments; Sánchez’s office called some of them illegal. He asked the EU to delay talks on the 2027 budget and Ukraine funding to mid-January.',
    },
    {
      title: 'Housing and the cost of living',
      text: 'Rents and house prices have outpaced pay, especially for young people, and sparked protests in 2026. The boom in jobs and tourism has not eased it, and the defeat of the government’s rent-relief plan triggered the election.',
    },
    {
      title: 'The regions decide again',
      text: 'EH Bildu was the most voted party in the Basque Country while the PNV fell to three seats, its worst general-election result. Seville province flipped to the PP for the first time. Catalan and Basque parties lost the swing role they held in 2023, when Junts demanded an amnesty for the 2017 independence events in return for its votes.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2005', summary: 'Law 13/2005 opened marriage and adoption to same-sex couples, making Spain the third country in the world to do so. The Constitutional Court upheld it in 2012.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '2010', summary: 'Allowed on request up to 14 weeks (Organic Law 2/2010); up to 22 weeks for serious risk to the woman or fetal anomalies, and later only in extreme cases. The 2023 reform ended the compulsory 3-day wait. The PP and Vox have pledged changes.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1978', summary: 'Article 14 of the 1978 Constitution guarantees equality before the law; the 2004 gender-violence law created special courts and the 2007 equality law set a 40% quota on electoral lists.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2023', summary: 'Law 4/2023 lets adults change legal sex by declaration at the civil registry, with no medical report. Minors of 16–17 may do so alone, 14–15 with parents, 12–13 with a judge.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'legal', since: '2021', summary: 'Organic Law 3/2021 allows euthanasia and assisted suicide for people with a serious, incurable illness or chronic, unbearable suffering, after two requests and review by a commission.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '2015', summary: 'Using or holding drugs in private is not a crime, but possession or use in public is an administrative offence with fines of €601 to €30,000 (Law 4/2015). Cannabis clubs for adults are tolerated in some regions.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', since: '2013', summary: 'There is no national ban on the burqa or niqab; the Supreme Court struck down a Lleida municipal ban in 2013. Vox has called for a ban and a PP-Vox government could revisit it.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '1889', summary: 'Naturalisation after 10 years of legal residence, 5 for refugees and 2 for nationals of Ibero-American countries, Andorra, the Philippines, Equatorial Guinea and Portugal, plus Sephardic Jews. Language and civics exams are required. Dual nationality is allowed with some countries.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2000', summary: 'Legal residents who have held a permit for a year can bring a spouse, children under 18 and dependent parents over 65 (after five years), with proof of income and housing under the Aliens Law.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1978', summary: 'Abolished in peacetime by the 1978 Constitution and for all crimes in 1995. The last executions were in September 1975, under Franco.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'The Spanish Constitution (English translation, Congress of Deputies)', url: 'https://www.congreso.es/docu/docum/ingles/constitucion_ingles.pdf' },
    { name: 'Wikipedia: 2026 Spanish general election', url: 'https://en.wikipedia.org/wiki/2026_Spanish_general_election' },
    { name: 'The Local Spain: Sánchez and Feijóo meet to discuss power handover (14 Dec 2026)', url: 'https://thelocal.es/20261214/sanchez-and-feijoo-meet-to-discuss-power-handover-in-spain' },
    { name: 'Al Jazeera: Spain’s Sánchez resigns as Socialist leader (30 Nov 2026)', url: 'https://aljazeera.com/news/2026/11/30/spains-pm-sanchez-resigns-as-socialist-leader-following-election-defeat' },
    { name: 'Wikipedia: Same-sex marriage in Spain', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_Spain' },
    { name: 'Wikipedia: Abortion in Spain', url: 'https://en.wikipedia.org/wiki/Abortion_in_Spain' },
    { name: 'Wikipedia: Euthanasia in Spain', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Spain' },
    { name: 'Wikipedia: Transgender rights in Spain', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Spain' },
    { name: 'Wikipedia: Spanish nationality law', url: 'https://en.wikipedia.org/wiki/Spanish_nationality_law' },
    { name: 'Wikipedia: Cannabis in Spain', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Spain' },
  ],
};
