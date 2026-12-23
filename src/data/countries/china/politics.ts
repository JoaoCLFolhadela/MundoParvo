import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons, credited below
import xiPortrait from './portraits/xi.jpg';
import liPortrait from './portraits/li.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: National People’s Congress (seats and party membership, 2026)',
  url: 'https://en.wikipedia.org/wiki/National_People%27s_Congress',
};

export const politics: Politics = {
  system: 'One-party socialist republic',
  systemDefinition:
    'Under the 1982 Constitution China is a “socialist state under the people’s democratic dictatorship”, and since a 2018 amendment the leadership of the Communist Party is written into Article 1. The National People’s Congress is formally the highest organ of state power and elects the president and other leaders; in practice the Party decides and no opposition is allowed. The government calls its system “whole-process people’s democracy” with consultation of eight other parties and public bodies. Freedom House rates China “Not Free” and the EIU and V-Dem class it as authoritarian or a closed autocracy, which the government rejects.',
  headOfState: {
    title: 'President',
    name: 'Xi Jinping',
    since: '14 March 2013 (third term from March 2023)',
    portrait: xiPortrait,
    portraitCredit: 'Simon Dawson / No 10 Downing Street, CC BY 4.0',
    bio: 'Born in Beijing in 1953, he studied chemical engineering at Tsinghua University and rose through provincial posts in Fujian, Zhejiang and Shanghai. He has led the Communist Party and the armed forces since 2012 and been president since 2013; the 2018 removal of the presidential term limit allowed him a third term. The Party leadership, not the presidency itself, is the source of most of his power.',
    wiki: 'https://en.wikipedia.org/wiki/Xi_Jinping',
  },
  headOfGovernment: {
    title: 'Premier',
    name: 'Li Qiang',
    party: 'Chinese Communist Party',
    since: '11 March 2023',
    portrait: liPortrait,
    portraitCredit: 'European Union, Attribution',
    bio: 'Born in Rui’an, Zhejiang, in 1959, he served as governor of Zhejiang and Party secretary of Jiangsu and then Shanghai, including during its 2022 Covid lockdown. He joined the Politburo Standing Committee in 2022 and became premier in 2023. He chairs the State Council, which runs the economy and administration under the Party’s direction.',
    wiki: 'https://en.wikipedia.org/wiki/Li_Qiang',
  },
  power: {
    holders: [
      {
        name: 'Xi Jinping',
        role: 'General Secretary, president and military chief',
        detail: 'Holds the three top posts: head of the Party, the state and the Central Military Commission. The 21st Party Congress, due in late 2027, will set the next leadership.',
      },
      {
        name: 'Politburo Standing Committee',
        role: 'Seven-member inner leadership',
        detail: 'Xi Jinping, Li Qiang, Zhao Leji, Wang Huning, Cai Qi, Ding Xuexiang and Li Xi, chosen in 2022. All are men; no woman has ever served on it.',
      },
      {
        name: 'Chinese Communist Party',
        role: 'Leads the state at every level',
        detail: 'About 100 million members. Its Politburo and Central Committee set policy, and its organisation department controls senior appointments in government, state firms and universities.',
      },
      {
        name: 'Central Military Commission',
        role: 'Commands the People’s Liberation Army',
        detail: 'The army answers to the Party, not the government. After a series of corruption purges, two top generals were removed in 2026, leaving Xi and Zhang Shengmin as its only members.',
      },
      {
        name: 'State Council',
        role: 'The government',
        detail: 'The premier, vice premiers and ministers run the economy and public services and draft most laws.',
      },
      {
        name: 'National People’s Congress and courts',
        role: 'Passes laws; judges them',
        detail: 'The Congress meets once a year in March and almost always approves proposals by large majorities; its Standing Committee legislates the rest of the year. Courts work under Party leadership and are not independent in the Western sense.',
      },
    ],
    source: { name: 'Constitution of the People’s Republic of China (English)', url: 'http://english.www.gov.cn/archive/lawsregulations/201911/20/content_WS5ed8856ec6d0b3f0e9499913.html' },
  },
  parliament: {
    name: 'National People’s Congress',
    seats: 2847,
    lastElection: 'December 2022 – January 2023',
    nextElection: 'Late 2027 – early 2028',
    source: PARLIAMENT,
    parties: [
      { short: 'CCP', spectrum: -2, name: 'Chinese Communist Party and non-party deputies', seats: 2478, color: '#c4413a', ideology: 'Ruling party: Marxism-Leninism, “socialism with Chinese characteristics”, with a large market economy', inGovernment: true },
      { short: 'Jiusan', spectrum: -1, name: 'Jiusan Society', seats: 61, color: '#4f6b7a', ideology: 'Scientists and academics; accepts Party leadership' },
      { short: 'PWDP', spectrum: -1, name: 'Peasants’ and Workers’ Democratic Party', seats: 60, color: '#6f7a5a', ideology: 'Mostly medical and health professionals; accepts Party leadership' },
      { short: 'CDL', spectrum: -0.5, name: 'China Democratic League', seats: 55, color: '#2f9c95', ideology: 'Teachers and intellectuals; accepts Party leadership' },
      { short: 'CAPD', spectrum: -0.5, name: 'China Association for Promoting Democracy', seats: 54, color: '#e3a82a', ideology: 'Education and publishing; accepts Party leadership' },
      { short: 'CNDCA', spectrum: 0, name: 'China National Democratic Construction Association', seats: 44, color: '#c98b3a', ideology: 'Business people and economists; accepts Party leadership' },
      { short: 'RCCK', spectrum: 0, name: 'Revolutionary Committee of the Kuomintang', seats: 43, color: '#2a62a8', ideology: 'Founded by left-wing Nationalists; links with Taiwan' },
      { short: 'Zhi Gong', spectrum: 0, name: 'China Zhi Gong Party', seats: 39, color: '#9a7f6a', ideology: 'Returned overseas Chinese and their families' },
      { short: 'TDSL', spectrum: 0, name: 'Taiwan Democratic Self-Government League', seats: 13, color: '#8c3b2e', ideology: 'People of Taiwanese origin; supports unification' },
    ],
  },
  ideas: [
    {
      title: 'National rejuvenation',
      text: 'The Party’s stated goals are a “moderately prosperous” society (declared reached in 2021), basic socialist modernisation by 2035 and a “great modern socialist country” by 2049. Recent plans stress technology self-reliance, advanced manufacturing, security and domestic demand.',
    },
    {
      title: 'Taiwan',
      text: 'The People’s Republic regards Taiwan as part of China and has not ruled out force to unite it. Taiwan has governed itself since 1949 and its government rejects Beijing’s claim; few states recognise Taipei formally, and many, including the United States, keep unofficial ties and oppose a change by force. Military drills around the island have grown.',
    },
    {
      title: 'Hong Kong and Macau',
      text: 'Both returned to China (1997 and 1999) under “one country, two systems” with their own laws. After protests in 2019, Beijing imposed a National Security Law in 2020 and changed the electoral rules; the government says this restored order, while Britain, the United States, the EU and rights groups say it ended much of the promised autonomy.',
    },
    {
      title: 'Xinjiang, Tibet and ethnic policy',
      text: 'The UN human rights office said in 2022 that detentions of Uyghurs and other Muslims in Xinjiang may amount to crimes against humanity; some governments call it genocide. China rejects this and describes the centres as vocational training against extremism. A 2026 law on “ethnic unity and progress” strengthens the use of Mandarin; critics say it speeds the assimilation of minorities.',
    },
    {
      title: 'Speech, media and the internet',
      text: 'News media are state or Party controlled, the “Great Firewall” blocks services such as Google, Facebook and many foreign news sites, and criticising the leadership can lead to detention. Official statistics are widely used, but outside checking is limited and some series have been suspended or redefined.',
    },
    {
      title: 'Anti-corruption and discipline',
      text: 'Since 2012 a campaign has punished millions of officials, including generals and former ministers. The government presents it as cleaning up the Party; many analysts see it also as a way to remove rivals and ensure loyalty.',
    },
    {
      title: 'Foreign relations',
      text: 'China holds a permanent seat on the UN Security Council, leads the Belt and Road infrastructure programme and works through BRICS and the Shanghai Cooperation Organisation. Trade and technology disputes with the United States, and territorial disputes in the South China Sea and with India, shape its policy. A 2016 arbitration tribunal rejected China’s historic-rights claim in the South China Sea; China does not accept the ruling.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '2021', summary: 'The Civil Code, in force from 2021, defines marriage as between a man and a woman; same-sex couples can only arrange limited rights through mutual guardianship agreements. Hong Kong courts have required some recognition; Taiwan, which Beijing claims, legalised same-sex marriage in 2019 under its own government.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1950s', summary: 'Widely available on request with no general time limit in national law, though sex-selective abortion is banned and some provinces restrict later abortions. Since 2021 policy guidance has aimed to reduce abortions that are not medically needed, as the government encourages births. The one-child limit ended in 2016; three children have been allowed since 2021.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'restricted', since: '2023', summary: 'Equality is in the Constitution, a revised Women’s Rights Protection Law took effect in 2023 and a domestic violence law in 2016. Gaps in enforcement remain, there is no woman in the Politburo since 2022, and independent feminist campaigns have been censored or activists detained.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2022', summary: 'No self-identification: legal gender on identity papers changes only after sex-reassignment surgery and official checks. Surgery needs a psychiatric diagnosis, a minimum age of 18 and, in practice, family notification.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are illegal and can be prosecuted as intentional homicide. Living wills refusing life-sustaining treatment were recognised in Shenzhen from 2023.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', since: '2008', summary: 'Using drugs is punished with administrative detention and possible compulsory rehabilitation; possessing larger amounts is a crime, and trafficking can carry the death penalty. Cannabis is banned.', confidence: 'official' },
    { topic: 'Face coverings', status: 'restricted', since: '2017', summary: 'No general national ban on veils, but Xinjiang’s 2017 regulations on “de-extremification” prohibit full face coverings and some religious dress, after an earlier ban in Urumqi.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '1980', summary: 'The 1980 Nationality Law passes citizenship mainly through a Chinese parent; birth on Chinese soil alone gives it only in narrow cases of stateless parents. Dual nationality is not recognised and naturalising foreigners is extremely rare.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2013', summary: 'Foreign relatives of citizens and of permanent residents can get family visas and residence permits, but permanent residence is granted sparingly. Inside China, the household registration (hukou) system still limits access to schools and benefits for many families who move to big cities.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'legal', summary: 'In use for dozens of offences, including murder and drug trafficking. The number of executions is a state secret; Amnesty International believes it is in the thousands each year, more than the rest of the world combined.', confidence: 'estimate' },
  ],
  lawSources: [
    { name: 'Wikipedia: LGBT rights in China', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_China' },
    { name: 'Wikipedia: Abortion in China', url: 'https://en.wikipedia.org/wiki/Abortion_in_China' },
    { name: 'Wikipedia: Women in China', url: 'https://en.wikipedia.org/wiki/Women_in_China' },
    { name: 'Wikipedia: Transgender people in China', url: 'https://en.wikipedia.org/wiki/Transgender_people_in_China' },
    { name: 'Wikipedia: Capital punishment in China', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_China' },
    { name: 'Wikipedia: Chinese nationality law', url: 'https://en.wikipedia.org/wiki/Chinese_nationality_law' },
    { name: 'OHCHR assessment of human rights concerns in Xinjiang (31 August 2022)', url: 'https://www.ohchr.org/en/documents/country-reports/ohchr-assessment-human-rights-concerns-xinjiang-uyghur-autonomous-region' },
    { name: 'Jurist: China passes “ethnic unity” law (March 2026)', url: 'https://www.jurist.org/news/2026/03/china-passes-ethnic-unity-law-critics-say-deepens-minority-assimilation/' },
    { name: 'Freedom House: Freedom in the World, China', url: 'https://freedomhouse.org/country/china/freedom-world' },
  ],
};
