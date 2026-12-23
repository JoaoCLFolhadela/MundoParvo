import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import cvijanovicPortrait from './portraits/cvijanovic.jpg';
import kristoPortrait from './portraits/kristo.jpg';

const PARLIAMENT: Source = {
  name: 'Parliamentary Assembly of Bosnia and Herzegovina; 2026 results from the Friedrich Naumann Foundation (preliminary top four)',
  url: 'https://www.freiheit.org/western-balkans/general-elections-2026-new-technology-familiar-outcomes',
};

export const politics: Politics = {
  system: 'Federal parliamentary republic, power-sharing under international supervision',
  systemDefinition:
    'A state made by the Dayton Agreement of 1995. It has two self-governing entities, the Federation of Bosnia and Herzegovina (mainly Bosniak and Croat, with ten cantons) and Republika Srpska (mainly Serb), plus the self-governing Brčko District. The state has a three-member Presidency, one Bosniak, one Croat and one Serb, that rotates its chair every eight months. Seats and offices are shared by ethnic group. The Office of the High Representative, an international appointee with the "Bonn powers" to impose laws and remove officials, oversees civilian peace implementation.',
  headOfState: {
    title: 'Chair of the Presidency',
    name: 'Željka Cvijanović',
    since: '16 November 2026',
    portrait: cvijanovicPortrait,
    portraitCredit: 'Jennifer Jacquemart / European Commission, CC BY 4.0, via Wikimedia Commons (File:Željka Cvijanović 2024 (cropped).jpg)',
    bio: 'Serb member of the three-person Presidency, from the Alliance of Independent Social Democrats (SNSD). She was Prime Minister of Republika Srpska from 2010 to 2018 and its President from 2018 to 2022, and re-elected to the Presidency in October 2026. The chair rotates among the three members every eight months; the Bosniak member Denis Bećirović and the Croat member Darijana Filipović, newly elected, complete the Presidency.',
    wiki: 'https://en.wikipedia.org/wiki/%C5%BDeljka_Cvijanovi%C4%87',
  },
  headOfGovernment: {
    title: 'Chair of the Council of Ministers',
    name: 'Borjana Krišto',
    party: 'HDZ BiH (Croatian Democratic Union)',
    since: '25 January 2023',
    portrait: kristoPortrait,
    portraitCredit: 'Austrian Federal Ministry for European and International Affairs, CC BY 2.0, via Wikimedia Commons (File:Borjana Krišto 2025 (cropped).jpg)',
    bio: 'Croat lawyer and politician, the first woman to chair the state-level Council of Ministers. Earlier she was Prime Minister of the Federation of Bosnia and Herzegovina. The Council is nominated by its chair and approved by the House of Representatives; as of December 2026 no new state government has been formed after the October elections, so she remains in office until one is confirmed.',
    wiki: 'https://en.wikipedia.org/wiki/Borjana_Kri%C5%A1to',
  },
  power: {
    holders: [
      {
        name: 'Presidency',
        role: 'Collective head of state',
        detail: 'Three members elected directly for four years: a Bosniak and a Croat from the Federation, a Serb from Republika Srpska. The chair rotates every eight months. It leads foreign policy and proposes the budget; decisions need consensus, and a member can invoke a "vital national interest" veto.',
      },
      {
        name: 'High Representative',
        role: 'International overseer of the Dayton peace',
        detail: 'Appointed by the Peace Implementation Council, a group of states and bodies. The office can impose laws and dismiss officials, and has done so since 1997. Christian Schmidt resigned in 2026; Louis Crishock took office as Acting High Representative on 1 July 2026 and no permanent successor had been agreed by late October. Republika Srpska\'s leaders reject the office, and the question of its future divides the international backers.',
      },
      {
        name: 'Entities and cantons',
        role: 'Hold most of daily government',
        detail: 'Republika Srpska is centralised with its own president, parliament and police. The Federation is split into ten cantons with their own governments. Health, education, police and much taxation sit at these levels, not with the state. The Brčko District in the north is run by its own assembly, outside both entities.',
      },
      {
        name: 'Parliamentary Assembly',
        role: 'State legislature',
        detail: 'Two chambers: a 42-seat House of Representatives (28 from the Federation, 14 from Republika Srpska) and a 15-member House of Peoples with five Bosniak, five Croat and five Serb delegates. Laws need a majority of both and can be blocked by an ethnic "vital interest" claim.',
      },
      {
        name: 'Constitutional Court',
        role: 'Constitutional review',
        detail: 'Nine judges: four chosen by the Federation, two by Republika Srpska and three foreigners picked by the president of the European Court of Human Rights.',
      },
    ],
    source: { name: 'Constitution of Bosnia and Herzegovina (Annex 4 of the Dayton Agreement)', url: 'https://www.ohr.int/' },
  },
  parliament: {
    name: 'House of Representatives (Parliamentary Assembly)',
    seats: 42,
    lastElection: '4 October 2026',
    nextElection: 'October 2030',
    source: PARLIAMENT,
    parties: [
      { short: 'SDA', spectrum: 1, name: 'Party of Democratic Action', seats: 9, color: '#2f6b5a', ideology: 'Bosniak conservative, Islamic-democratic' },
      { short: 'SNSD', spectrum: 1.5, name: 'Alliance of Independent Social Democrats', seats: 6, color: '#b03a3a', ideology: 'Serb nationalist, conservative' , inGovernment: true },
      { short: 'SDP', spectrum: -2, name: 'Social Democratic Party', seats: 5, color: '#d6334a', ideology: 'Social democratic, civic, centre-left', inGovernment: true },
      { short: 'HDZ', spectrum: 1.5, name: 'Croatian Democratic Union of Bosnia and Herzegovina', seats: 4, color: '#2e4a86', ideology: 'Croat nationalist, Christian-democratic', inGovernment: true },
      { short: 'Others', spectrum: 0, name: 'Smaller parties (about a dozen lists)', seats: 18, color: '#9a7f6a', ideology: 'Mixed: civic, liberal, Serb and Bosniak regional lists' },
    ],
  },
  ideas: [
    {
      title: 'Consociational power-sharing',
      text: 'Offices and seats are divided among Bosniaks, Serbs and Croats, with vetoes for each group. It keeps the peace but blocks decisions, and people who belong to none of the three ("Others") cannot stand for the Presidency, a rule the European Court of Human Rights found discriminatory in Sejdić-Finci (2009).',
    },
    {
      title: 'Entities versus the state',
      text: 'Republika Srpska\'s leaders want more autonomy and some want independence; Bosniak parties tend to favour a stronger central state and Croat parties a third, Croat-majority unit. The Constitutional Court and the High Representative have clashed with Republika Srpska over state-level laws.',
    },
    {
      title: 'The High Representative',
      text: 'The post can impose laws and dismiss officials. The US and the EU have disagreed on who should succeed Christian Schmidt, who stepped down in 2026, and on how long the office should last.',
    },
    {
      title: 'EU accession',
      text: 'Candidate status was granted in December 2022 and EU leaders agreed in March 2024 to open accession talks once conditions are met, but the reform conditions (justice, rule of law, electoral law) have moved slowly because of the deadlocked politics.',
    },
    {
      title: 'Emigration and economy',
      text: 'Many young people leave for the EU. Unemployment is 11% and the average net wage is about €870.',
    },
    {
      title: 'Coming to terms with the 1992–95 war',
      text: 'The war killed about 100,000 people. Srebrenica (1995) was ruled genocide by the ICTY and the International Court of Justice. Memory and naming of the war divide the entities, and genocide denial is a crime under a ban imposed by the High Representative in 2021.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '2009', summary: 'Marriage is defined as a union of a man and a woman; there are no civil unions. Homosexuality was decriminalised in the Federation (1998), Republika Srpska (2000) and Brčko (2003), and a 2009 anti-discrimination law covers sexual orientation.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'legal', since: '1977', summary: 'Available on request in the first 10 weeks; later only on medical grounds with a commission\'s approval. The rules come from the old Yugoslav law and each entity has its own version.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '2003', summary: 'Equality is in the constitution and the 2003 Law on Gender Equality; electoral law sets a 40% quota for candidates of each sex. Women got the vote in 1946, under Yugoslavia.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'There is no state law. Courts and registries in some cantons and entities allow legal change of sex after medical treatment, but practice differs and no clear procedure exists in Republika Srpska.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are criminal offences in both entities and Brčko.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', since: '2005', summary: 'Possession is a criminal offence at state level and in each entity, with lighter penalties for small amounts for personal use that vary between entities and cantons. Cannabis remains illegal.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban. Covering the face is not restricted in public, apart from case-by-case limits in some institutions such as courts.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '1997', summary: 'Citizenship follows descent: a child with a citizen parent is a citizen. Naturalisation needs residence of at least 8 years and knowledge of a language. Dual citizenship is allowed only where a treaty exists (for example with Croatia, Serbia and Sweden).', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '2015', summary: 'The Law on Foreigners lets spouses and minor children of foreign residents with a temporary or permanent permit join them, if housing and income are secured.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2001', summary: 'Abolished in the Federation in 1997 and in Republika Srpska in 2001; the state has ratified Protocols 6 and 13 of the European Convention on Human Rights.', confidence: 'estimate' },
  ],
  lawSources: [
    { name: 'CIA World Factbook, Bosnia and Herzegovina (executive branch)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bk.json' },
    { name: 'European Western Balkans: Presidency members take office (17 Nov 2026)', url: 'https://europeanwesternbalkans.com/2026/11/17/members-of-bihs-presidency-officially-take-office/' },
    { name: 'Wikipedia: Chairman of the Presidency of Bosnia and Herzegovina', url: 'https://en.wikipedia.org/wiki/Chairman_of_the_Presidency_of_Bosnia_and_Herzegovina' },
    { name: 'OHR: Acting High Representative Louis J. Crishock assumes office', url: 'https://www.ohr.int/acting-high-representative-louis-j-crishock-assumes-office/' },
    { name: 'ICDS: Interregnum in Bosnia and Herzegovina (26 Oct 2026)', url: 'https://icds.ee/en/interregnum-in-bosnia-and-herzegovina/' },
    { name: 'Wikipedia: LGBT rights in Bosnia and Herzegovina', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Bosnia_and_Herzegovina' },
    { name: 'Wikipedia: Abortion in Bosnia and Herzegovina', url: 'https://en.wikipedia.org/wiki/Abortion_in_Bosnia_and_Herzegovina' },
    { name: 'Wikipedia: Bosnia and Herzegovina nationality law', url: 'https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Bosnia and Herzegovina', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Bosnia_and_Herzegovina' },
  ],
};
