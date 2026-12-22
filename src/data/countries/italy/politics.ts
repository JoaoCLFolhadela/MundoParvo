import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import mattarellaPortrait from './portraits/mattarella.jpg';
import meloniPortrait from './portraits/meloni.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2022 Italian general election (seats won in the Chamber of Deputies, 25 September 2022)',
  url: 'https://en.wikipedia.org/wiki/2022_Italian_general_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The President is a largely ceremonial head of state elected for seven years by parliament and regional delegates, who nevertheless picks the Prime Minister, can dissolve parliament and signs or returns laws. The Prime Minister (President of the Council of Ministers) and cabinet must win the confidence of both chambers, the Chamber of Deputies and the Senate, which have equal powers. Regions have their own councils, and five (Sicily, Sardinia, Aosta Valley, Trentino-South Tyrol and Friuli-Venezia Giulia) have special autonomy.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Sergio Mattarella',
    since: '3 February 2015',
    portrait: mattarellaPortrait,
    portraitCredit: 'Presidenza della Repubblica (quirinale.it), attribution licence, via Wikimedia Commons',
    bio: 'Born in 1941 in Palermo, he is a law professor and former Christian Democrat and Democratic Party politician who served as Education Minister and Defence Minister. His brother Piersanti, then president of Sicily, was murdered by the Mafia in 1980. Elected president in 2015, he was re-elected in January 2022 after parliament failed to agree on anyone else, only the second president to serve a second term.',
    wiki: 'https://en.wikipedia.org/wiki/Sergio_Mattarella',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Giorgia Meloni',
    party: 'Brothers of Italy (right-wing coalition)',
    since: '22 October 2022',
    portrait: meloniPortrait,
    portraitCredit: 'European Commission, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in Rome in 1977, she joined the neo-fascist-rooted Youth Front at 15, was a minister under Berlusconi and co-founded Brothers of Italy in 2012. She became Italy\u2019s first woman Prime Minister in October 2022 after her party won the most votes. In September 2026 her cabinet passed the record for the longest-serving government of the post-war republic.',
    wiki: 'https://en.wikipedia.org/wiki/Giorgia_Meloni',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'Appointed by the President and confirmed by confidence votes in both chambers. Italy has had nearly seventy governments since 1946, most lasting a year or two; the Meloni cabinet (a three-party coalition) is the longest-lasting of them.',
      },
      {
        name: 'Parliament (Chamber and Senate)',
        role: 'Makes the laws, controls the government',
        detail: 'Two equal chambers: 400 deputies and 200 elected senators (plus a few life senators). Both must approve every law and the government\u2019s survival. Governments often rule by decree-laws, which parliament must convert within 60 days.',
      },
      {
        name: 'The President',
        role: 'Head of state and referee',
        detail: 'Chooses the Prime Minister (guided by the parliamentary majority), can send laws back, dissolves parliament and heads the judiciary\u2019s governing council. In crises, as in 2011 and 2021, the President has steered the formation of technocratic governments.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Fifteen judges strike down unconstitutional laws and rule on conflicts between state, regions and institutions. It has reshaped Italian law on electoral systems, assisted suicide and surnames.',
      },
      {
        name: 'Regions and the EU',
        role: 'Power above and below the state',
        detail: 'Twenty regions run health care and much local policy, and the five special regions have wide autonomy. EU budget rules and recovery money (the NextGenerationEU plan, the largest recipient in absolute terms) shape national policy.',
      },
    ],
    source: { name: 'Constitution of the Italian Republic (English translation, Senate)', url: 'https://www.senato.it/en/constitution' },
  },
  parliament: {
    name: 'Chamber of Deputies',
    seats: 400,
    lastElection: '25 September 2022',
    nextElection: '2027',
    source: PARLIAMENT,
    parties: [
      { short: 'FdI', spectrum: 2.6, name: 'Brothers of Italy', seats: 119, color: '#1c3d7a', ideology: 'National conservative, right-wing', inGovernment: true },
      { short: 'PD', spectrum: -1.4, name: 'Democratic Party', seats: 69, color: '#d4262e', ideology: 'Social democratic, centre-left' },
      { short: 'Lega', spectrum: 2.8, name: 'League', seats: 66, color: '#2a8a4c', ideology: 'Right-wing populist, regionalist', inGovernment: true },
      { short: 'M5S', spectrum: -0.5, name: 'Five Star Movement', seats: 52, color: '#e8b81e', ideology: 'Populist, left-leaning, anti-establishment' },
      { short: 'FI', spectrum: 1.2, name: 'Forza Italia', seats: 45, color: '#2f7fc1', ideology: 'Liberal-conservative, centre-right', inGovernment: true },
      { short: 'A\u2013IV', spectrum: 0.2, name: 'Action\u2013Italia Viva', seats: 21, color: '#f08a24', ideology: 'Liberal, centrist' },
      { short: 'AVS', spectrum: -2.4, name: 'Greens and Left Alliance', seats: 12, color: '#6aa84f', ideology: 'Green, left-wing' },
      { short: 'NM', spectrum: 1.0, name: 'We Moderates', seats: 7, color: '#7a5c9c', ideology: 'Centrist, Christian-democratic', inGovernment: true },
    ],
  },
  ideas: [
    {
      title: 'A government that lasts',
      text: 'In September 2026 Meloni\u2019s cabinet (Brothers of Italy, League, Forza Italia and We Moderates) became the longest-serving of the post-war republic, in a country that has changed governments about every 14 months on average since 1946. The next election is due by 2027.',
    },
    {
      title: 'Voters reject the justice reform',
      text: 'In a March 2026 referendum Italians rejected, with 53.7% voting No, the government\u2019s constitutional reform to separate the careers of judges and prosecutors. Meloni admitted defeat but stayed in office. It was the first major setback of her term.',
    },
    {
      title: 'Debt, deficit and the EU',
      text: 'The 2025 deficit fell to 3.1% of GDP, still over the EU limit, and debt is 137% of GDP, the second highest in the euro area. Fitch upgraded Italy to BBB+ in 2025 and confirmed it in September 2026.',
    },
    {
      title: 'Migration and the Albania centres',
      text: 'The government cut sea arrivals, struck deals with Tunisia and Libya and opened detention-style centres in Albania, which Italian courts and the EU Court of Justice repeatedly challenged. Citizenship by descent was also limited to two generations in 2025.',
    },
    {
      title: 'Nuclear and a stronger premier',
      text: 'The coalition wants to bring nuclear power back after the 1987 and 2011 referendums and in September 2026 passed a law allowing new plants. A new electoral law with a majority bonus followed in October 2026. Direct election of the Prime Minister (premierato) has been proposed but not enacted.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'restricted', since: '2016', summary: 'Marriage is open only to opposite-sex couples. Since the Cirinnà law of 2016, same-sex couples can register civil unions with most spousal rights, but not joint adoption; stepchild adoption has been left to the courts.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1978', summary: 'Law 194 of 1978 allows abortion on request in the first 90 days, and later for serious risk to the woman or severe fetal abnormality. Access is limited in practice because many doctors in some regions are conscientious objectors.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1948', summary: 'Article 3 of the 1948 Constitution guarantees equality without distinction of sex, and Article 51 promotes equal access to elected office. Women got the vote in 1946, and the pay gap and low female employment remain problems.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '1982', summary: 'A change of legal gender requires a court decision under Law 164 of 1982. Since a 2015 and a 2022 Constitutional Court ruling, surgery is not required, but there is no administrative self-declaration.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'restricted', since: '2019', summary: 'Euthanasia is a crime, but in 2019 the Constitutional Court (Cappato/DJ Fabo case) decriminalised assisted suicide for patients on life support with irreversible illness and unbearable suffering who decide freely. Parliament has not passed a national law, and some regions have set their own procedures.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '1993', summary: 'After a 1993 referendum, personal possession of drugs, including cannabis, is not a crime but is punished with administrative penalties such as a suspended driving licence. Dealing is prosecuted; commercial cannabis flowers were banned in 2025.', confidence: 'official' },
    { topic: 'Face coverings', status: 'restricted', since: '1975', summary: 'A 1975 security law forbids covering the face in public places without justification, and courts have been split on whether religious veils count. There is no national burqa ban, though some regions and towns have local rules.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '2025', summary: 'Citizenship goes mainly by descent. Foreigners can apply after 10 years of legal residence (5 for refugees); a June 2025 referendum to cut this to 5 years failed on turnout. A 2025 law limits claims by descent to a parent or grandparent born in Italy.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '1998', summary: 'Residents with a long-term permit can bring spouse, minor children and dependent parents if they meet income, housing and insurance tests under the 1998 Consolidated Immigration Act, as later amended.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1948', summary: 'The 1948 Constitution abolished it except in wartime military law; the last peacetime execution was in 1947. Wartime use was removed in 1994 and Article 27 was amended in 2007 to ban it fully.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Italian Republic (English translation, Senate)', url: 'https://www.senato.it/en/constitution' },
    { name: 'Wikipedia: Same-sex union legislation in Italy', url: 'https://en.wikipedia.org/wiki/Recognition_of_same-sex_unions_in_Italy' },
    { name: 'Wikipedia: Abortion in Italy', url: 'https://en.wikipedia.org/wiki/Abortion_in_Italy' },
    { name: 'Wikipedia: Euthanasia in Italy', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Italy' },
    { name: 'Wikipedia: Italian nationality law', url: 'https://en.wikipedia.org/wiki/Italian_nationality_law' },
    { name: 'Wikipedia: Cannabis in Italy', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Italy' },
    { name: 'Euronews: Meloni admits defeat as Italians reject judicial reform (23 Mar 2026)', url: 'https://www.euronews.com/2026/03/23/meloni-admits-defeat-as-italians-reject-judicial-reform-in-major-referendum' },
    { name: 'Euronews: Meloni\u2019s government becomes Italy\u2019s longest-lasting since WWII (3 Sep 2026)', url: 'https://www.euronews.com/2026/09/03/milestone-giorgia-melonis-right-wing-government-becomes-italys-longest-lasting-since-wwii' },
    { name: 'Sky TG24: Fitch confirms Italy at BBB+ (11 Sep 2026)', url: 'https://tg24.sky.it/economia/2026/09/11/rating-italia-fitch' },
  ],
};
