import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (thumbnails of the photos used on each English Wikipedia article)
import vanDerBellenPortrait from './portraits/van-der-bellen.jpg';
import stockerPortrait from './portraits/stocker.jpg';

const PARLIAMENT: Source = {
  name: 'Austrian Parliament, Nationalrat election 2024 results (seats as elected)',
  url: 'https://www.parlament.gv.at/recherchieren/personen/nationalrat/',
};

export const politics: Politics = {
  system: 'Federal parliamentary republic',
  systemDefinition:
    'Power is split between the federal government and nine states (Länder) with their own parliaments. The Chancellor leads a government that answers to the Nationalrat; the directly elected President is head of state, with wide powers on paper that are used sparingly.',
  headOfState: {
    title: 'Federal President',
    name: 'Alexander Van der Bellen',
    since: '26 January 2017',
    portrait: vanDerBellenPortrait,
    portraitCredit: 'BMEIA / Michael Gruber, CC BY 4.0, via Wikimedia Commons',
    bio: 'Former economics professor and leader of the Greens (1997–2008), elected President as an independent in 2016 and re-elected in October 2022. His second and last term ends in January 2029.',
    wiki: 'https://en.wikipedia.org/wiki/Alexander_Van_der_Bellen',
  },
  headOfGovernment: {
    title: 'Federal Chancellor',
    name: 'Christian Stocker',
    party: 'ÖVP (ÖVP–SPÖ–NEOS coalition)',
    since: '3 March 2025',
    portrait: stockerPortrait,
    portraitCredit: 'Stenbocki maja, CC BY 4.0, via Wikimedia Commons',
    bio: 'Leader of the Austrian People\'s Party (ÖVP) since January 2025 and, before that, its general secretary. He became Chancellor after the FPÖ failed to form a government and the ÖVP, SPÖ and NEOS agreed a three-party coalition.',
    wiki: 'https://en.wikipedia.org/wiki/Christian_Stocker',
  },
  power: {
    holders: [
      {
        name: 'Federal Chancellor',
        role: 'Leads the government',
        detail: 'Appointed by the President, normally the leader of the strongest coalition partner, and needs the confidence of the Nationalrat. Chairs the Council of Ministers, but ministers are named by the coalition deal, so every party in it holds a veto.',
      },
      {
        name: 'Nationalrat',
        role: 'Makes the laws, can dismiss the government',
        detail: 'The directly elected lower house (183 seats, five-year term). It passes laws and the budget and can topple the government by a simple majority. Changing the constitution needs two-thirds.',
      },
      {
        name: 'Federal President',
        role: 'Head of state, reserve power',
        detail: 'Elected by the people for six years (maximum two terms). Appoints the Chancellor and ministers and can in theory dismiss the government. After the 2024 vote he first asked the ÖVP, not the largest party FPÖ, to try to form a government.',
      },
      {
        name: 'Länder and the Bundesrat',
        role: 'The nine states',
        detail: 'Each state has a parliament and a Landeshauptmann (governor) who is often more powerful than federal ministers. They run schools, building law and much social policy. The Bundesrat, the upper house of state delegates, can only delay most laws.',
      },
      {
        name: 'Social partners',
        role: 'Unions, employers and chambers',
        detail: 'Compulsory chambers of labour and commerce plus the trade union federation negotiate wages and are consulted on laws. This "social partnership" runs wage-setting without a minimum wage law.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the constitution',
        detail: 'In Vienna. It can annul laws that break the constitution; its 2017 ruling opened marriage to same-sex couples and its 2020 ruling struck down the ban on assisted suicide.',
      },
    ],
    source: { name: 'Austrian Parliament, the Federal Constitution', url: 'https://www.parlament.gv.at/en/' },
  },
  parliament: {
    name: 'Nationalrat',
    seats: 183,
    lastElection: '29 September 2024',
    nextElection: '2029',
    source: PARLIAMENT,
    parties: [
      { short: 'FPÖ', spectrum: 2.8, name: 'Freedom Party of Austria', seats: 57, color: '#2f7fc1', ideology: 'Far-right, national-populist' },
      { short: 'ÖVP', spectrum: 1.2, name: 'Austrian People\'s Party', seats: 51, color: '#3a3a3a', ideology: 'Centre-right, Christian democratic', inGovernment: true },
      { short: 'SPÖ', spectrum: -1.2, name: 'Social Democratic Party', seats: 41, color: '#c4413a', ideology: 'Centre-left, social democratic', inGovernment: true },
      { short: 'NEOS', spectrum: 0.2, name: 'NEOS – The New Austria and Liberal Forum', seats: 18, color: '#e6007e', ideology: 'Liberal, pro-EU', inGovernment: true },
      { short: 'Grüne', spectrum: -2.0, name: 'The Greens', seats: 16, color: '#5a9a3c', ideology: 'Green, progressive' },
    ],
  },
  ideas: [
    {
      title: 'A three-party coalition',
      text: 'The ÖVP, SPÖ and NEOS govern together with 110 of 183 seats, the first three-party federal coalition since the 1940s. It formed in March 2025 after the FPÖ, first in the 2024 vote, failed to find a partner.',
    },
    {
      title: 'The FPÖ in opposition',
      text: 'Herbert Kickl\'s FPÖ won the 2024 election with the biggest share in its history and leads polls. On 15 October 2026 it tabled a no-confidence motion against the whole government, which failed with only its own votes.',
    },
    {
      title: 'Budget repair',
      text: 'With a deficit of 4.1% of GDP in 2025, Austria is under the EU excessive deficit procedure and the coalition is cutting spending and raising some taxes while the economy barely grows.',
    },
    {
      title: 'Neutrality',
      text: 'Permanent neutrality has been constitutional law since 1955 and is the national day. Austria joined the EU in 1995 and sends troops on peace missions but stays out of NATO; in October 2026 it expelled four Russian diplomats.',
    },
    {
      title: 'On the UN Security Council',
      text: 'Elected on 3 June 2026 to a non-permanent seat for 2027–2028. The next presidential election is due in 2028, when Van der Bellen must step down.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2019', summary: 'The Constitutional Court ruled in December 2017 that barring same-sex couples from marriage was discrimination; marriage opened on 1 January 2019. Adoption by same-sex couples has been allowed since 2016.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1975', summary: 'Not punished in the first three months of pregnancy ("Fristenlösung"), nor later for medical or other grave reasons. The woman pays herself in most cases, and a doctor must be consulted beforehand.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1918', summary: 'Women got the vote in 1918. The constitution bars discrimination by sex, and a 1975 family-law reform made spouses equal partners.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2018', summary: 'No self-declaration. After a 2018 Constitutional Court ruling a third gender entry ("divers", "inter", "offen") is possible, but only with a medical expert opinion proving a variation of sex characteristics.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'restricted', since: '2022', summary: 'Legal since 1 January 2022 after the Constitutional Court struck down the ban in December 2020. Terminally or chronically ill adults can make a notarised "Sterbeverfügung" after two doctors\' advice and a 12-week wait. Active euthanasia stays illegal.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', since: '1998', summary: 'All illegal drugs including cannabis are banned. For small amounts for personal use the law puts health measures (therapy, a health check) ahead of punishment, but possession is still an offence.', confidence: 'official' },
    { topic: 'Face coverings', status: 'banned', since: '2017', summary: 'Since 1 October 2017 the Anti-Face-Covering Act bans covering the face in public places, including burqas and niqabs (fine €150), with exceptions for health, sport or the weather.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '1985', summary: 'Naturalisation normally takes 10 years of residence (6 with proven integration), a language test and proof of income. Dual citizenship is generally not allowed, making Austria one of the strictest in the EU. Children of Austrian parents get citizenship at birth; birth in Austria alone does not.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2025', summary: 'Subject to quotas, income and language requirements. In 2025 the government paused reunification for people with asylum or subsidiary protection. Check the latest rules before relying on this row.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1968', summary: 'Abolished for ordinary crimes in 1950 and entirely, including in wartime, in 1968. The constitution now bans it (Article 85).', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Federal Constitutional Law (RIS, Austrian legal information system)', url: 'https://www.ris.bka.gv.at/' },
    { name: 'Constitutional Court: marriage equality ruling (Dec 2017)', url: 'https://www.vfgh.gv.at/medien/Ehe_fuer_gleichgeschlechtliche_Paare.en.php' },
    { name: 'Constitutional Court: assisted suicide ruling (Dec 2020)', url: 'https://www.vfgh.gv.at/medien/Verbot_der_Beihilfe_zum_Suizid_verfassungswidrig.en.php' },
    { name: 'Austrian Federal Ministry of Health: Sterbeverfügungsgesetz', url: 'https://www.sozialministerium.gv.at/Themen/Gesundheit/Menschen-und-Gesundheit/Sterbeverfuegung.html' },
    { name: 'oesterreich.gv.at: Anti-Face-Covering Act', url: 'https://www.oesterreich.gv.at/' },
    { name: 'Austrian Ministry of the Interior: citizenship', url: 'https://www.bmi.gv.at/' },
    { name: 'Wikipedia: 2024 Austrian legislative election', url: 'https://en.wikipedia.org/wiki/2024_Austrian_legislative_election' },
    { name: 'Rio Times: Austria politics explained, who holds power (2026)', url: 'https://www.riotimesonline.com/austria-politics-explained-who-holds-power-2026/' },
  ],
};
