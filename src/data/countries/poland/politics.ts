import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (official photos used on each English Wikipedia article)
import nawrockiPortrait from './portraits/nawrocki.jpg';
import tuskPortrait from './portraits/tusk.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: Sejm, current clubs (elected 15 October 2023; as of December 2026)',
  url: 'https://en.wikipedia.org/wiki/Sejm',
};

export const politics: Politics = {
  system: 'Parliamentary republic with a directly elected president',
  systemDefinition:
    'The President is head of state, elected directly for five years (two terms at most); he signs or vetoes laws, commands the armed forces and nominates the Prime Minister. The Prime Minister and Council of Ministers run the government and must have the confidence of the Sejm, the lower house of 460 seats. The Senate (100 seats) can amend laws. The Sejm needs a three-fifths majority to override a presidential veto, which makes a president from a rival camp a strong brake on the government.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Karol Nawrocki',
    since: '6 August 2025',
    portrait: nawrockiPortrait,
    portraitCredit: 'Daina Le Lardic, © European Union 2026, reuse with attribution, via Wikimedia Commons',
    bio: 'Born in 1983 in Gdańsk, a historian who ran the Museum of the Second World War in Gdańsk and then the Institute of National Remembrance (2021–2025). Backed by Law and Justice as an independent candidate, he won the second round on 1 June 2025 with 50.9% against Warsaw mayor Rafał Trzaskowski and took office on 6 August 2025. He has used the veto often against the Tusk government.',
    wiki: 'https://en.wikipedia.org/wiki/Karol_Nawrocki',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Donald Tusk',
    party: 'Civic Coalition (KO)',
    since: '13 December 2023',
    portrait: tuskPortrait,
    portraitCredit: 'Gov.pl (Chancellery of the Prime Minister), CC BY 3.0 pl, via Wikimedia Commons',
    bio: 'Born in 1957 in Gdańsk, a historian and liberal conservative who co-founded Civic Platform in 2001. He was Prime Minister from 2007 to 2014, then President of the European Council (2014–2019) and head of the European People’s Party. After Civic Platform and its partners won a majority in the October 2023 election, he returned as Prime Minister, leading a coalition of Civic Coalition, Third Way (since split into its parts) and the Left.',
    wiki: 'https://en.wikipedia.org/wiki/Donald_Tusk',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state, veto and defence',
        detail: 'Elected directly every five years. Signs or vetoes bills, appoints the Prime Minister (who needs a Sejm vote of confidence), commands the armed forces and appoints judges. Since 2025 the President (Nawrocki, backed by Law and Justice) has been in conflict with the government.',
      },
      {
        name: 'Prime Minister and Council of Ministers',
        role: 'Run the country',
        detail: 'A coalition government of Civic Coalition, the Polish People’s Party (PSL), the Left, Poland 2050 and Centre, in office since December 2023 with 237 of 460 Sejm seats. The Prime Minister sets policy; ministries run the budget, defence, foreign policy and the administration.',
      },
      {
        name: 'Sejm and Senate',
        role: 'Make the laws, control the government',
        detail: 'The Sejm (460 seats, elected for four years by proportional vote) passes laws and can dismiss the government; the Senate (100 seats, elected by first past the post) reviews bills but can be overruled by the Sejm.',
      },
      {
        name: 'Constitutional Tribunal and courts',
        role: 'Guard the Constitution',
        detail: 'The Tribunal rules on whether laws comply with the Constitution, but its legitimacy has been contested since the 2015–2023 judicial reforms, and the government does not publish some of its rulings. The EU and European court rulings on judicial independence remain a live issue.',
      },
      {
        name: 'Local government & the Church',
        role: 'Regions, cities and moral influence',
        detail: 'Sixteen voivodeships (regions) with elected assemblies, 380 counties and 2,477 municipalities share public services. The Catholic Church has long influenced debates on abortion, schooling and family law.',
      },
    ],
    source: { name: 'Constitution of the Republic of Poland (English translation, Sejm)', url: 'https://www.sejm.gov.pl/prawo/konst/angielski/kon1.htm' },
  },
  parliament: {
    name: 'Sejm',
    seats: 460,
    lastElection: '15 October 2023',
    nextElection: '2027',
    source: PARLIAMENT,
    parties: [
      { short: 'PiS', spectrum: 2.4, name: 'Law and Justice (PiS)', seats: 147, color: '#263e7e', ideology: 'National conservative, Catholic social conservatism' },
      { short: 'KO', spectrum: 0.6, name: 'Civic Coalition', seats: 154, color: '#f58220', ideology: 'Liberal conservative, pro-European', inGovernment: true },
      { short: 'R+', spectrum: 1.8, name: 'Development Plus (split from PiS in 2026)', seats: 41, color: '#5b7fb0', ideology: 'Conservative, centre-right' },
      { short: 'PSL', spectrum: 0.7, name: 'Polish Coalition (Polish People’s Party)', seats: 32, color: '#2e8b3a', ideology: 'Christian democratic, agrarian', inGovernment: true },
      { short: 'Lewica', spectrum: -2, name: 'The Left', seats: 21, color: '#c41e3a', ideology: 'Social democratic, secular', inGovernment: true },
      { short: 'Konfederacja', spectrum: 3, name: 'Confederation Liberty and Independence', seats: 16, color: '#7a1f3d', ideology: 'Economic libertarian and far-right nationalist' },
      { short: 'PL2050', spectrum: 0.2, name: 'Poland 2050', seats: 15, color: '#f2c200', ideology: 'Centrist', inGovernment: true },
      { short: 'Centrum', spectrum: 0.1, name: 'Centre Union (split from Poland 2050)', seats: 15, color: '#0b42a6', ideology: 'Centrist, liberal', inGovernment: true },
      { short: 'Other', spectrum: 0.5, name: 'Together (4), Direct Democracy (3), Polish Crown (3), non-aligned (9)', seats: 19, color: '#8a8a7a', ideology: 'Left, right-wing and independent MPs' },
    ],
  },
  ideas: [
    {
      title: 'Cohabitation, with vetoes',
      text: 'President Nawrocki, backed by Law and Justice, took office in August 2025 while Tusk’s coalition holds the Sejm. The three-fifths majority needed to override a veto is out of the coalition’s reach, so many bills (on civil partnerships, the judiciary and energy) have been blocked.',
    },
    {
      title: 'The 2027 election',
      text: 'The next Sejm election is due in autumn 2027. Tusk is already campaigning against what he calls the “veto machine” presidency, while Law and Justice and the far-right Confederation hope to take back the Sejm. In July 2026 former Prime Minister Mateusz Morawiecki led about 40 MPs out of Law and Justice to form Development Plus.',
    },
    {
      title: 'Defence and the eastern border',
      text: 'Poland spends close to 5% of GDP on defence, the highest share in NATO, and fortified its border with Belarus after the 2021 migrant crisis. Russian drones that crashed into Polish territory in September 2025 triggered NATO’s Eastern Sentry mission.',
    },
    {
      title: 'Deficit, debt and the euro',
      text: 'The 2025 deficit was 7.2% of GDP and debt 60%, so Poland is under the EU excessive deficit procedure. Defence and social spending are rising, and the złoty is kept: no government sets a date for the euro.',
    },
    {
      title: 'Rule of law and EU funds',
      text: 'The Tusk government has tried to undo the 2015–2023 judicial changes. The EU released frozen recovery funds in 2024, but disputes over the Constitutional Tribunal, the National Council of the Judiciary and public media continue.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '1997', summary: 'The Constitution (Article 18) defines marriage as a union of a man and a woman, and there is no civil partnership law. A “closest person” bill passed the Sejm in May 2026 but President Nawrocki vetoed it in July. After an EU court ruling, the Supreme Administrative Court ordered registries in March 2026 to record same-sex marriages from other EU countries; the Constitutional Tribunal ruled against this in July 2026.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '2020', summary: 'Allowed only if the pregnancy is a result of rape or incest, or threatens the woman’s life or health. A 2020 Constitutional Tribunal ruling struck out the ground of severe foetal defects, which had been the main legal route. Attempts to liberalise it have been blocked.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1997', summary: 'The Constitution (Article 33) guarantees equal rights for women and men in family, political, social and economic life. Women have voted since 1918, among the first in Europe. Gender gaps in pay and political office remain.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'There is no statute: a change of legal gender needs a court ruling and medical opinions. Since a Supreme Court resolution of March 2025 applicants no longer have to sue their parents.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia is a crime with 3 months to 5 years in prison (Criminal Code, Article 150), and helping someone to commit suicide is also punishable. Doctors may withhold futile treatment under the Medical Ethics Code.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', since: '2011', summary: 'Possession of any illegal drug is a crime (up to 3 years in prison). Since 2011 prosecutors may drop the case for a small amount for personal use, and in practice many do. Medical cannabis has been legal since 2017.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on the burqa or niqab, and no proposal has passed. Covering the face is not allowed in some courts, banks and during identity checks. Few women wear a veil, as the Muslim community is small.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Citizenship passes mainly by descent. A foreigner can naturalise after 3 years on a permanent or EU long-term residence permit (2 years for spouses of Poles, refugees and stateless people) with B1 Polish. The President grants citizenship at his discretion. Reforms to lengthen the wait were debated in 2025–26 and not rechecked here.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Foreigners with a residence permit of at least 2 years can bring spouse and minor children if they have stable income and housing. The 2022 special law for Ukrainians covers wives and children who fled the war.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1997', summary: 'The last execution was in 1988. The 1997 Criminal Code removed the penalty, and Poland ratified Protocol 13 to the European Convention in 2013.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Republic of Poland (English translation, Sejm)', url: 'https://www.sejm.gov.pl/prawo/konst/angielski/kon1.htm' },
    { name: 'Wikipedia: Abortion in Poland', url: 'https://en.wikipedia.org/wiki/Abortion_in_Poland' },
    { name: 'Wikipedia: LGBT rights in Poland', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Poland' },
    { name: 'Wikipedia: Polish nationality law', url: 'https://en.wikipedia.org/wiki/Polish_nationality_law' },
    { name: 'Wikipedia: Legal status of cannabis in Poland', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Poland' },
    { name: 'Wikipedia: Capital punishment in Poland', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Poland' },
    { name: 'Wikipedia: 2025 Polish presidential election', url: 'https://en.wikipedia.org/wiki/2025_Polish_presidential_election' },
    { name: 'Wikipedia: Third Tusk cabinet', url: 'https://en.wikipedia.org/wiki/Third_Cabinet_of_Donald_Tusk' },
    { name: 'Eurostat: government deficit/surplus 2025', url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table' },
  ],
};
