import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import siljanovskaPortrait from './portraits/siljanovska-davkova.jpg';
import mickoskiPortrait from './portraits/mickoski.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2024 North Macedonian parliamentary election (seats in the Assembly, 8 May 2024)',
  url: 'https://en.wikipedia.org/wiki/2024_North_Macedonian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Unitary parliamentary republic',
  systemDefinition:
    'A directly elected President is head of state with mostly ceremonial powers (command of the armed forces, signing laws, proposing the mandate-holder); the Prime Minister and Council of Ministers answer to the unicameral Assembly (Sobranie). Elections use closed-list proportional representation in six districts. Under the 2001 Ohrid Framework Agreement, laws touching the rights of minorities such as the Albanians need a "Badinter" double majority, including most of the minority\'s MPs, and Albanian is a second official language.',
  headOfState: {
    title: 'President',
    name: 'Gordana Siljanovska-Davkova',
    since: '12 May 2024',
    portrait: siljanovskaPortrait,
    portraitCredit: '© European Union 2025, reuse with attribution, via Wikimedia Commons',
    bio: 'A professor of constitutional law at Ss. Cyril and Methodius University in Skopje, she was the VMRO-DPMNE-backed candidate and won the 2024 presidential run-off by a landslide. She is the first woman to be president of North Macedonia. She has held the post since 12 May 2024 for a five-year term.',
    wiki: 'https://en.wikipedia.org/wiki/Gordana_Siljanovska-Davkova',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Hristijan Mickoski',
    party: 'VMRO-DPMNE',
    since: '23 June 2024',
    portrait: mickoskiPortrait,
    portraitCredit: 'Government of North Macedonia, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'A mechanical engineer and university professor who led the state power company ELEM from 2016 and has led the national-conservative VMRO-DPMNE since 2017. He became Prime Minister in June 2024 after the party won 58 of 120 elected seats, ruling with the Albanian VLEN coalition and ZNAM. He opposes changing the constitution to name Bulgarians as a people before EU talks move on.',
    wiki: 'https://en.wikipedia.org/wiki/Hristijan_Mickoski',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and Council of Ministers',
        role: 'Run the country',
        detail: 'Elected by the Assembly by a simple majority. The Prime Minister controls most policy, the budget and appointments; since 2002 governments have always included at least one Albanian party.',
      },
      {
        name: 'Assembly of the Republic (Sobranie)',
        role: 'Makes the laws, controls the government',
        detail: 'Unicameral, 123 seats (120 elected in six constituencies, three for the diaspora) for four years. Laws on culture, language, education and local self-government require a majority of MPs belonging to minorities as well.',
      },
      {
        name: 'The President',
        role: 'Head of state and commander-in-chief',
        detail: 'Directly elected for five years (two terms at most). Signs laws, may return them once, names the mandate-holder after elections and chairs the Security Council.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Nine judges, six chosen by the Assembly and three by the Judicial Council. Can annul laws and decide disputes between state bodies.',
      },
      {
        name: 'The EU question',
        role: 'Sets the pace of reform',
        detail: 'Candidate since 2005 and in accession talks since 2022 on paper, but Bulgaria blocks the next step until the constitution names Bulgarians as a constituent people. This links foreign and domestic politics.',
      },
    ],
    source: { name: 'Wikipedia: Constitution of North Macedonia', url: 'https://en.wikipedia.org/wiki/Constitution_of_North_Macedonia' },
  },
  parliament: {
    name: 'Assembly of the Republic',
    seats: 120,
    lastElection: '8 May 2024',
    nextElection: '2028',
    source: PARLIAMENT,
    parties: [
      { short: 'VMRO-DPMNE', spectrum: 2.0, name: 'Your Macedonia (VMRO-DPMNE coalition)', seats: 58, color: '#c8102e', ideology: 'National-conservative, Christian-democratic', inGovernment: true },
      { short: 'DUI', spectrum: -0.3, name: 'European Front (Democratic Union for Integration)', seats: 18, color: '#1d5fa8', ideology: 'Albanian, centrist; in every government 2002–2024' },
      { short: 'SDSM', spectrum: -1.2, name: 'For a European Future (Social Democratic Union)', seats: 18, color: '#d9434b', ideology: 'Social democratic, pro-EU' },
      { short: 'VLEN', spectrum: 0.8, name: 'VLEN Coalition (Albanian parties)', seats: 14, color: '#8a3b8c', ideology: 'Albanian, conservative-liberal', inGovernment: true },
      { short: 'Levica', spectrum: -2.7, name: 'The Left', seats: 6, color: '#9c1218', ideology: 'Left, Eurosceptic, anti-NATO' },
      { short: 'ZNAM', spectrum: 1.2, name: 'For Our Macedonia (ZNAM)', seats: 6, color: '#2f7fc1', ideology: 'Populist, anti-establishment', inGovernment: true },
    ],
  },
  ideas: [
    {
      title: 'VMRO-DPMNE returns',
      text: 'In May 2024 the national-conservative party won both the presidency and 58 of 120 elected seats, ending seven years of SDSM-led rule. It formed a government with the Albanian VLEN alliance and ZNAM, who together won 78 seats.',
    },
    {
      title: 'The EU talks and Bulgaria',
      text: 'The country has been a candidate since 2005. Bulgaria blocks progress because it wants Bulgarians written into the constitution as a people; Mickoski says the change must not be a precondition.',
    },
    {
      title: 'Name and neighbours',
      text: 'The 2018 Prespa Agreement with Greece changed the name from Macedonia and unblocked NATO entry in 2020. Nationalists at home say the deal cost the country too much; Mickoski\'s government has at times used the name "Macedonia" at home, which angers Athens.',
    },
    {
      title: 'The Albanian question',
      text: 'About a quarter of residents are ethnic Albanians. The 2001 Ohrid Agreement ended an armed conflict and gave them language and political rights. The 2024 shift left DUI, the long-time Albanian partner, in opposition.',
    },
    {
      title: 'Corruption and air',
      text: 'Anti-corruption cases and Skopje\'s winter smog top the news. A fire in the Kočani nightclub in March 2025 killed 62 people and prompted protests and arrests of officials over safety bribes.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', summary: 'Marriage is between a man and a woman, and there is no registered partnership. There is no legal recognition of same-sex couples.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'restricted', since: '2019', summary: 'Allowed on request up to 12 weeks after a counselling session and a short waiting period; later only on medical grounds, for rape or fetal impairment, with approval of a commission, up to 22 weeks. A 2019 law replaced the 1977 Yugoslav-era framework.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1946', summary: 'Women have voted since 1946. The Constitution guarantees equality, a law on equal opportunities exists, and the Istanbul Convention was ratified in 2017. Gaps remain in pay and in women\'s political leadership.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'There is no statutory gender-recognition procedure based on self-declaration; legal change of sex depends on medical evidence and court or registrar practice.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted; ending a patient\'s life is treated as a criminal offence. Passive refusal of treatment is allowed.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', summary: 'Possession of drugs is an offence under the Criminal Code, but small amounts for personal use are usually punished lightly. Medical cannabis was legalised in 2016 and its cultivation expanded for export.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on face-covering religious dress; schools and some public workplaces restrict religious clothing, and the ban on covering the face to avoid identification applies at rallies.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Mostly by descent. Naturalisation takes 8 years of residence, a language test, and proof of income, with shorter terms for spouses and people of Macedonian origin. Dual nationality is allowed in practice.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Spouses and minor children of foreigners can join after an initial residence period, with proof of income and housing. Citizens\' relatives use the Law on Foreigners, with a temporary permit first.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1991', summary: 'Abolished by the Constitution of 1991 on independence; Yugoslav-era executions had already ended, and the country has ratified the Protocol No. 13 ban in all circumstances.', confidence: 'estimate' },
  ],
  lawSources: [
    { name: 'Constitution of the Republic of North Macedonia', url: 'https://en.wikipedia.org/wiki/Constitution_of_North_Macedonia' },
    { name: 'Wikipedia: LGBT rights in North Macedonia', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_North_Macedonia' },
    { name: 'Wikipedia: Abortion in North Macedonia', url: 'https://en.wikipedia.org/wiki/Abortion_in_North_Macedonia' },
    { name: 'Wikipedia: Politics of North Macedonia', url: 'https://en.wikipedia.org/wiki/Politics_of_North_Macedonia' },
    { name: 'Wikipedia: Capital punishment in Europe', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Europe' },
    { name: 'CIA World Factbook (final edition, Jan 2026): North Macedonia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mk.json' },
  ],
};
