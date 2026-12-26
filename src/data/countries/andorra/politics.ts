import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons; the co-princes are shown side by side
import coprincesPortrait from './portraits/coprinces.jpg';
import espotPortrait from './portraits/espot.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia, 2023 Andorran parliamentary election',
  url: 'https://en.wikipedia.org/wiki/2023_Andorran_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary co-principality',
  systemDefinition:
    'A state with two joint heads, the co-princes: the Bishop of Urgell in Spain and the President of France. Neither governs. An elected parliament makes the laws and picks a head of government, who runs the country.',
  headOfState: {
    title: 'Co-Princes',
    name: 'Emmanuel Macron and Josep-Lluís Serrano',
    since: '2017 and 2025',
    portrait: coprincesPortrait,
    portraitCredit: 'Above: Macron, Nebojša Tejić / STA, public domain. Below: Serrano, CEE, CC BY-SA 4.0',
    bio: 'Two co-princes share the role. Emmanuel Macron holds it as President of France since May 2017. Josep-Lluís Serrano Pentinat, born in 1977, a former Vatican diplomat, became Bishop of Urgell and co-prince on 31 May 2025.',
    wiki: 'https://en.wikipedia.org/wiki/Co-princes_of_Andorra',
  },
  headOfGovernment: {
    title: 'Head of Government',
    name: 'Xavier Espot Zamora',
    party: 'DA (Democrats for Andorra)',
    since: '16 May 2019',
    portrait: espotPortrait,
    portraitCredit: 'Nebojša Tejić / STA, public domain, via Wikimedia Commons',
    bio: 'A lawyer and former judge born in 1979. He was minister of social affairs, justice and the interior from 2012 to 2019, then led the Democrats to win in 2019 and 2023. The two-term limit bars him from standing again in 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Xavier_Espot_Zamora',
  },
  power: {
    holders: [
      { name: 'Head of Government', role: 'Runs the country', detail: 'Chosen by the General Council and formally appointed by the co-princes. Leads the ministers and directs policy at home and abroad. No one may serve more than two full terms.' },
      { name: 'General Council', role: 'Makes the laws', detail: 'Twenty-eight members elected for four years: half from one national list and two from each of the seven parishes, so small parishes weigh heavily. Its speaker is called the Síndic General.' },
      { name: 'Co-Princes', role: 'Joint heads of state', detail: 'They sign laws and treaties and have special say over agreements with France and Spain on defence, borders and justice. Each has a representative in Andorra. Most of their acts need an Andorran countersignature.' },
      { name: 'Parish councils', role: 'Local government', detail: 'The seven parishes, the oldest layer of the state, run their own budgets and services through elected councils called comuns.' },
      { name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Four judges, two named by the co-princes and two by the General Council.' },
    ],
    source: { name: 'Wikipedia, Politics of Andorra', url: 'https://en.wikipedia.org/wiki/Politics_of_Andorra' },
  },
  parliament: {
    name: 'General Council (Consell General)',
    seats: 28,
    lastElection: '2 April 2023',
    nextElection: '2027',
    source: PARLIAMENT,
    parties: [
      { short: 'DA', spectrum: 1.2, name: 'Democrats for Andorra', seats: 13, color: '#e0903a', ideology: 'Liberal conservative, centre-right', inGovernment: true },
      { short: 'CC', spectrum: 0.5, name: 'Committed Citizens', seats: 3, color: '#3f8fb5', ideology: 'Social liberal, local roots', inGovernment: true },
      { short: 'Concòrdia', spectrum: -1, name: 'Concord', seats: 5, color: '#13717e', ideology: 'Progressive, green' },
      { short: 'PS', spectrum: -1.2, name: 'Social Democratic Party', seats: 3, color: '#c2557a', ideology: 'Social democratic, centre-left' },
      { short: 'AE', spectrum: 2.2, name: 'Andorra Forward', seats: 3, color: '#2f3a6b', ideology: 'Right-wing populist, eurosceptic' },
      { short: 'Acció', spectrum: 0, name: 'Action for Andorra', seats: 1, color: '#7da64a', ideology: 'Social liberal, pro-European', inGovernment: true },
    ],
  },
  ideas: [
    { title: 'Centre-right majority', text: 'The Democrats and their allies took 16 of 28 seats in 2023, their fourth win in a row. The Democrats gave up one seat so their partners could form a group.' },
    { title: 'Europe on the ballot', text: 'An association agreement with the EU was signed in October 2026. It still needs European consent and an Andorran referendum, which has no date.' },
    { title: 'Housing', text: 'Rents and prices have soared as the population grows. It is the sharpest grievance of the 2020s.' },
    { title: 'Abortion', text: 'A bill approved by the government in October 2026 would stop punishing women but keep abortion banned in the country. A vote in parliament is awaited.' },
    { title: 'Beyond the tax haven', text: 'Banking secrecy has ended and income tax arrived in 2015, as the country seeks a broader economy than shopping and skiing.' },
    { title: 'Between two neighbours', text: 'Balancing France and Spain is the old art of Andorran politics, and both send a representative of their co-prince.' },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2023', summary: 'Marriage open to same-sex couples since 2023, under a law passed in July 2022. Civil unions with adoption rights existed from 2014.', confidence: 'official' },
    { topic: 'Abortion', status: 'banned', summary: 'A crime in all cases, with prison for whoever performs it. Women travel to France or Spain. A government bill of October 2026 would end punishment for the women only; it is still in parliament.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1970', summary: 'Women won the vote in 1970 and the right to stand in 1973. Equality is protected in law, and half the parliament was female after 2019. A pay gap remains.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2023', summary: 'Legal gender can be changed since 2023. Whether a simple declaration is enough could not be confirmed.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide remain offences. Checked against encyclopedia sources only.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', summary: 'Cannabis and other drugs are illegal. Use in public can bring arrest or a fine; trafficking means prison.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No general ban on face veils was found.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Mainly by descent. Naturalising takes 20 years of residence, or 10 for those schooled in Andorra, and other nationalities must be given up.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Residents may bring close family if they can show enough income and housing under immigration permit rules.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1990', summary: 'Abolished in 1990 and forbidden by the 1993 constitution. The last execution was by firing squad in 1943.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: LGBTQ rights in Andorra', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Andorra' },
    { name: 'Wikipedia: Abortion in Andorra', url: 'https://en.wikipedia.org/wiki/Abortion_in_Andorra' },
    { name: 'Amnesty International: Andorra abortion bill (Nov 2026)', url: 'https://www.amnesty.org/en/latest/press-release/2026/11/andorra-long-awaited-bill-should-be-strengthened-to-fully-decriminalize-and-guarantee-access-to-abortion/' },
    { name: 'Wikipedia: Women in Andorra', url: 'https://en.wikipedia.org/wiki/Women_in_Andorra' },
    { name: 'Wikipedia: Cannabis in Andorra', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Andorra' },
    { name: 'Wikipedia: Andorran nationality law', url: 'https://en.wikipedia.org/wiki/Andorran_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Andorra', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Andorra' },
    { name: 'Vilaweb: EU association agreement signed (Oct 2026)', url: 'https://www.vilaweb.cat/noticies/andorra-signatura-acord-unio-europea-referendum-eleccions-2027/' },
  ],
};
