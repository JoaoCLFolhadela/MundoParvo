import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import hallaPortrait from './portraits/halla.jpg';
import kristrunPortrait from './portraits/kristrun.jpg';

const PARLIAMENT: Source = {
  name: 'Rio Times: Iceland politics, who holds power in 2026 (seats after the 30 November 2024 election)',
  url: 'https://www.riotimesonline.com/iceland-politics-who-holds-power-2026/',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A directly elected President is head of state with mostly ceremonial powers; the Prime Minister and cabinet answer to the Althingi, the one-chamber parliament, which is among the oldest in the world (founded 930). Governments are almost always coalitions. The President can refuse to sign a law and send it to a national referendum, as happened with the Icesave bills (2010, 2011).',
  headOfState: {
    title: 'President',
    name: 'Halla Tómasdóttir',
    since: '1 August 2024',
    portrait: hallaPortrait,
    portraitCredit: 'Arctic Circle conference (Flickr), CC BY 2.0, via Wikimedia Commons',
    bio: 'Businesswoman and investor who co-founded the finance firm Audur Capital and led the Iceland Chamber of Commerce. She ran for president in 2016 and finished second, then won the June 2024 election with about a third of the vote. She is the second woman to hold the office after Vigdís Finnbogadóttir (1980–1996).',
    wiki: 'https://en.wikipedia.org/wiki/Halla_T%C3%B3masd%C3%B3ttir',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Kristrún Frostadóttir',
    party: 'Social Democratic Alliance (Samfylkingin)',
    since: '21 December 2024',
    portrait: kristrunPortrait,
    portraitCredit: 'Xuthoria, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'Economist and former bank analyst who became leader of the Social Democratic Alliance in 2022 and brought it from the verge of extinction to first place in the November 2024 election. She leads a three-party coalition with Viðreisn and the People’s Party, and at 36 was among the youngest heads of government in Europe.',
    wiki: 'https://en.wikipedia.org/wiki/Kristr%C3%BAn_Frostad%C3%B3ttir',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'Formed from the parties that can command a majority in the Althingi; the President invites the leader of the biggest group to form a government. No single party has had a majority in modern times, so coalitions of two or three parties are normal.',
      },
      {
        name: 'Althingi',
        role: 'Makes the laws, controls the government',
        detail: 'One chamber of 63 seats elected every four years by proportional vote in six constituencies, with seats evened out between parties. It first met at Þingvellir in 930 and claims to be the oldest surviving parliament in the world.',
      },
      {
        name: 'The President',
        role: 'Head of state, with a rare veto',
        detail: 'Elected directly for four years. Can refuse to sign a law, which sends it to a referendum; the President has refused to sign laws three times since 2004. Names the party leader who tries to form a government.',
      },
      {
        name: 'Voters',
        role: 'Referendums and a small electorate',
        detail: 'With under 300,000 voters, ministers are known by their first names and are easy to reach. Advisory referendums are used on big questions, such as EU membership talks in 2026.',
      },
      {
        name: 'Municipalities and unions',
        role: 'Local government and wage bargaining',
        detail: 'About 60 municipalities run schools, care and planning; Reykjavík and its suburbs hold two thirds of the people. Unions and employers set pay in national collective agreements, which cover almost all workers.',
      },
    ],
    source: { name: 'The Constitution of Iceland (Government of Iceland)', url: 'https://www.government.is/publications/legislation/lex/2020/03/18/The-Constitution-of-the-Republic-of-Iceland/' },
  },
  parliament: {
    name: 'Althingi',
    seats: 63,
    lastElection: '30 November 2024',
    nextElection: '2028',
    source: PARLIAMENT,
    parties: [
      { short: 'Samf.', spectrum: -1.5, name: 'Social Democratic Alliance', seats: 15, color: '#d6242b', ideology: 'Social democratic, pro-EU', inGovernment: true },
      { short: 'D', spectrum: 2, name: 'Independence Party', seats: 14, color: '#2a73c0', ideology: 'Conservative, liberal-economic' },
      { short: 'Viðr.', spectrum: 0.8, name: 'Liberal Reform Party (Viðreisn)', seats: 11, color: '#f08a24', ideology: 'Liberal, pro-EU', inGovernment: true },
      { short: 'Flokkur fólksins', spectrum: -0.3, name: 'People’s Party', seats: 10, color: '#e0b92e', ideology: 'Populist, welfare-focused', inGovernment: true },
      { short: 'Miðfl.', spectrum: 1.8, name: 'Centre Party', seats: 8, color: '#2c8a8a', ideology: 'Right-wing populist, sovereigntist' },
      { short: 'Framsókn', spectrum: 0.4, name: 'Progressive Party', seats: 5, color: '#4a8f3c', ideology: 'Agrarian, centrist' },
    ],
  },
  ideas: [
    {
      title: 'EU membership talks voted down',
      text: 'An advisory referendum on 29 August 2026 asked whether to restart membership talks, and 52.8% voted no against 47.2% yes. The government said it would not reopen talks during its term, which runs to 2028. Iceland suspended its 2009 application in 2013 and is already in the EEA and Schengen.',
    },
    {
      title: 'Cooling economy, high prices',
      text: 'Inflation was 4.1% in 2025 and growth 1.1%, after a long run of interest-rate rises. Housing costs are the main complaint, and the government is cutting its deficit, 2.6% of GDP in 2025, while Moody’s kept the A1 rating.',
    },
    {
      title: 'Immigration and integration',
      text: 'Foreign citizens are 17.8% of residents (Eurostat counts 17.3% on 1 January 2025). Poles are the largest group. The coalition tightened rules for asylum seekers in 2024–25, while trying to speed up language courses and recognition of foreign diplomas.',
    },
    {
      title: 'Volcanic unrest on Reykjanes',
      text: 'Eruptions near Grindavík since 2023 forced the evacuation of the fishing town and threaten the Svartsengi geothermal plant, which heats much of the peninsula. Dikes and lava barriers have been built to protect it.',
    },
    {
      title: 'Opposition leadership changes',
      text: 'The Independence Party elected Guðrún Hafsteinsdóttir as chair, and the Progressive Party chose Lilja Alfreðsdóttir in February 2026. Both sit in opposition.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2010', summary: 'Marriage was opened to same-sex couples in June 2010 under a gender-neutral Marriage Act; the prime minister at the time, Jóhanna Sigurðardóttir, was the first openly gay head of government. Civil partnerships had existed since 1996.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '2019', summary: 'Allowed on request up to the end of 22 weeks since the 2019 Act on Termination of Pregnancy; later only for serious risk to the woman or severe foetal abnormality. Before 2019 the limit was 16 weeks.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1915', summary: 'Women won the vote in 1915 (all over 40, then equal in 1920). Iceland has ranked first in the World Economic Forum’s gender gap index for over a decade, and a 2018 law was the first to require firms to prove equal pay.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2019', summary: 'The 2019 Gender Autonomy Act lets adults change their legal gender by declaration, with no medical step, and adds a neutral "X" marker. Minors aged 15 and over can apply with consent.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are illegal. Patients can refuse or stop treatment, and palliative sedation is allowed; bills to legalise assisted dying have been debated but not passed.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', summary: 'Possession of cannabis and other drugs is a criminal offence, usually punished with fines for small amounts. A bill to decriminalise personal use failed in 2020, and no later reform was found.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on face coverings in public. Wearing a mask at demonstrations can be restricted by the police.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Naturalisation by application to the Althingi or the Directorate of Immigration after 7 years’ residence (4 for Nordic citizens, 3 for spouses of Icelanders) and an Icelandic language test. Dual nationality has been allowed since 2003.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Spouses and children under 18 of residents can join them if the sponsor can support them. Rules for refugees and others with international protection were tightened in 2024; no later change was found.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1928', summary: 'The last execution was in 1830. The penalty was abolished for peacetime crimes in 1928, and Iceland has ratified the European protocols against it.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'The Constitution of Iceland (Government of Iceland)', url: 'https://www.government.is/publications/legislation/lex/2020/03/18/The-Constitution-of-the-Republic-of-Iceland/' },
    { name: 'Wikipedia: Abortion in Iceland', url: 'https://en.wikipedia.org/wiki/Abortion_in_Iceland' },
    { name: 'Wikipedia: LGBT rights in Iceland', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Iceland' },
    { name: 'Wikipedia: Icelandic nationality law', url: 'https://en.wikipedia.org/wiki/Icelandic_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Iceland', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Iceland' },
    { name: 'Wikipedia: Euthanasia (legal status by country)', url: 'https://en.wikipedia.org/wiki/Legality_of_euthanasia' },
    { name: 'Wikipedia: Gender Autonomy Act (Iceland)', url: 'https://en.wikipedia.org/wiki/Transgender_rights_in_Iceland' },
    { name: 'Rio Times: Iceland politics, who holds power 2026 (EU referendum, party chairs)', url: 'https://www.riotimesonline.com/iceland-politics-who-holds-power-2026/' },
    { name: 'Government of Iceland: Moody’s affirms A1 (Sep 2026)', url: 'https://www.stjornarradid.is/raduneyti/utanrikisraduneytid/utanrikisradherra/stok-raeda-utanrikirradherra/2026-09-25-moodys-ratings-affirms-icelands-a1-ratings-maintains-stable-outlook/' },
  ],
};
