// Party positions for the Political compass, from the Chapel Hill Expert Survey (chesdata.eu).
// Economy: lrecon, 0 (left) to 10 (right). Society: galtan, 0 (liberal, libertarian) to 10 (traditional, authoritarian).
// The survey publishes no licence; it asks to be cited. Run: npm run parties
import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

// Countries no CHES wave covers and whose rule the rubric below cannot place: scored by hand, one dot each.
// `note` replaces the standard wording in the Sources tab.
const HAND = {
  CHN: {
    // Economy: V-Party v2, v2pariglef_osp for the Communist Party in 2013 (2.64 on 0–6, so 4.4 of 10).
    // Society: the rubric's score for its Wikipedia ideology (communism, Marxism–Leninism).
    source: { name: 'V-Party (V-Dem Institute)', url: 'https://v-dem.net/data/v-party-dataset/', year: '2013' },
    note: 'Left and right is the survey’s rating of the Communist Party; authority is read from its ideology on Wikipedia. The eight other parties accept its leadership and are not placed.',
    parties: { CCP: [4.4, 7.5, null, 'https://en.wikipedia.org/wiki/Chinese_Communist_Party'] },
  },
  SAU: {
    // Our estimate (João asked for one dot for the royal family, Dec 25 2026): an absolute monarchy under
    // Islamic law; a state-led oil economy with low taxes and market reforms
    note: 'No survey rates Saudi Arabia, which has no parties. The royal family is placed from its form of rule and economic policy.',
    parties: { 'Al Saud': [6, 8.5, null, 'https://en.wikipedia.org/wiki/House_of_Saud'] },
  },
  VNM: {
    note: 'No survey rates Vietnam’s only party. It is placed from its form of rule and economic policy.',
    parties: { CPV: [4, 7.5, null, 'https://en.wikipedia.org/wiki/Communist_Party_of_Vietnam'] },
  },
  CUB: {
    note: 'No survey rates Cuba’s only party. It is placed from its form of rule and economic policy.',
    parties: { PCC: [1.5, 7.5, null, 'https://en.wikipedia.org/wiki/Communist_Party_of_Cuba'] },
  },
  ARE: {
    // Our estimate, as for Saudi Arabia: hereditary rule with an open, low-tax economy
    note: 'No survey rates the United Arab Emirates, which has no parties. The ruling families are placed from their form of rule and economic policy.',
    parties: { Rulers: [7, 8, null, 'https://en.wikipedia.org/wiki/United_Arab_Emirates'] },
  },
  AFG: {
    // Our estimate, as for Saudi Arabia: clerical emirate under strict Islamic law; a restricted, aid-short economy
    note: 'No survey rates Afghanistan, which has no legal parties. The Taliban are placed from their form of rule and economic policy.',
    parties: { Taliban: [6, 10, null, 'https://en.wikipedia.org/wiki/Taliban'] },
  },
  SDN: {
    // Our estimate: military rule at war, with a mixed economy under heavy army ownership
    note: 'No survey rates Sudan, where no party governs. The army-led council is placed from its form of rule and economic policy.',
    parties: { Army: [5, 8.5, null, 'https://en.wikipedia.org/wiki/Transitional_Sovereignty_Council'] },
  },
  OMN: {
    // Our estimate, as for Saudi Arabia: hereditary rule with cautious reform; a large state role and low taxes
    note: 'No survey rates Oman, which has no parties. The ruling house is placed from its form of rule and economic policy.',
    parties: { 'Al Said': [6, 8, null, 'https://en.wikipedia.org/wiki/House_of_Al_Said'] },
  },
  KWT: {
    // Our estimate: hereditary rule with the assembly suspended; an oil-funded welfare state
    note: 'No survey rates Kuwait, which has no parties. The ruling family is placed from its form of rule and economic policy.',
    parties: { 'Al-Sabah': [4.5, 8, null, 'https://en.wikipedia.org/wiki/House_of_Sabah'] },
  },
  SYR: {
    // Our estimate: strong presidential rule by former Islamists; a turn to private business and foreign investment
    note: 'No survey rates Syria, whose assembly was chosen without parties. The transitional leadership is placed from its form of rule and economic policy.',
    parties: { Sharaa: [7, 8, null, 'https://en.wikipedia.org/wiki/Ahmed_al-Sharaa'] },
  },
  KGZ: {
    // Our estimate: strong presidential rule with a nationalist line; state control of key resources
    note: 'No survey rates Kyrgyzstan’s deputy groups, which are not parties. The President is placed from his form of rule and economic policy.',
    parties: { Japarov: [4, 8, null, 'https://en.wikipedia.org/wiki/Sadyr_Japarov'] },
  },
  QAT: {
    // Our estimate, as for Saudi Arabia: hereditary rule; a state-led gas economy with low taxes
    note: 'No survey rates Qatar, which has no parties. The ruling family is placed from its form of rule and economic policy.',
    parties: { 'Al Thani': [6, 8, null, 'https://en.wikipedia.org/wiki/House_of_Thani'] },
  },
  LBY: {
    // Our estimate: an unelected interim cabinet with armed backers; oil-funded subsidies and a large public payroll
    note: 'No survey rates Libya, whose House was elected without parties. The Tripoli government, one of two rival cabinets, is placed from its form of rule and economic policy.',
    parties: { GNU: [5.5, 7, null, 'https://en.wikipedia.org/wiki/Government_of_National_Unity_(Libya)'] },
  },
  MLI: {
    // Our estimate: military rule with parties dissolved; a larger state share in gold mining
    note: 'No survey rates Mali, whose parties are dissolved. The military President is placed from his form of rule and economic policy.',
    parties: { Goita: [4, 8.5, null, 'https://en.wikipedia.org/wiki/Assimi_Go%C3%AFta'] },
  },
  BFA: {
    // Our estimate: military rule with parties dissolved; state-led, self-reliant economics
    note: 'No survey rates Burkina Faso, whose parties are dissolved. The military President is placed from his form of rule and economic policy.',
    parties: { Traore: [3, 9, null, 'https://en.wikipedia.org/wiki/Ibrahim_Traor%C3%A9'] },
  },
  NER: {
    // Our estimate: military rule by decree; state takeover of the uranium mine
    note: 'No survey rates Niger, whose parties are dissolved. The military President is placed from his form of rule and economic policy.',
    parties: { Tiani: [4, 9, null, 'https://en.wikipedia.org/wiki/Abdourahamane_Tchiani'] },
  },
  SOM: {
    // Our estimate: clan-based parliamentary rule with religious law; a small state and a market economy open to foreign lenders
    note: 'No survey rates Somalia, whose seats are shared by clan and not by party. The President is placed from his form of rule and economic policy.',
    parties: { Hassan: [6, 6.5, null, 'https://en.wikipedia.org/wiki/Hassan_Sheikh_Mohamud'] },
  },
  PRK: {
    // Our estimate: one-party dynastic rule; a state-owned, planned economy
    note: 'No survey rates North Korea, where no opposition is allowed. The ruling party is placed from its form of rule and economic policy.',
    parties: { WPK: [0.5, 10, null, 'https://en.wikipedia.org/wiki/Workers%27_Party_of_Korea'] },
  },
  HTI: {
    // Our estimate: an unelected interim cabinet run by a business leader; security first, reliant on foreign support
    note: 'No survey rates Haiti, which has had no parliament since 2020. The interim Prime Minister is placed from his form of rule and economic policy.',
    parties: { 'Fils-Aimé': [6.5, 6.5, null, 'https://en.wikipedia.org/wiki/Alix_Didier_Fils-Aim%C3%A9'] },
  },
  MDG: {
    // Our estimate: a president brought to power by the army; a mixed economy still tied to foreign lenders
    note: 'No survey rates Madagascar’s loose alliances. The President is placed from his form of rule and economic policy.',
    parties: { Randrianirina: [4.5, 7, null, 'https://en.wikipedia.org/wiki/Michael_Randrianirina'] },
  },
};

const RELEASES = 'https://github.com/chesdata/chesdata.github.io/releases/download';
const EDITIONS = {
  2024: { file: 'ches-europe/CHES_2024_final_v2.csv', name: 'Chapel Hill Expert Survey', url: 'https://www.chesdata.eu/ches-europe/' },
  // Luxembourg is not in the 2024 wave
  trend2019: { file: 'ches-trend/1999-2024_CHES_dataset_meansV2.csv', year: '2019', name: 'Chapel Hill Expert Survey', url: 'https://www.chesdata.eu/ches-europe/' },
  // The Western Balkans were last surveyed in 2019
  balkans: { file: 'ches-europe/Mean_Candidate_2019.csv', year: '2019', name: 'Chapel Hill Candidate Survey', url: 'https://www.chesdata.eu/ches-europe/' },
};

// ledger `short` → CHES party_id. A list or alliance is shown as its largest member ([id, 'Name']);
// two partners of similar size are averaged ([[id, id], 'Name and Name']). Parties CHES did not rate are absent.
const PARTIES = {
  ALB: ['balkans', { PS: 4101, PD: [4105, 'PD'], PSD: 4108 }],
  AUT: ['2024', { FPÖ: 1303, ÖVP: 1302, SPÖ: 1301, NEOS: 1306, Grüne: 1304 }],
  BEL: ['2024', { 'N-VA': 110, VB: 112, MR: 106, PS: 102, 'PVDA-PTB': 119, Engagés: 108, Vooruit: 103, 'CD&V': 109, Anders: 107, Groen: 105, Ecolo: 104, DéFI: 111 }],
  BIH: ['balkans', { SDA: 3001, SNSD: 3006, SDP: 3003, HDZ: 3004 }],
  BGR: ['2024', { 'GERB–SDS': [2010, 'GERB'], 'PP–DB': [[2021, 2018], 'PP and DB'], DPS: 2022, Revival: 2020 }],
  HRV: ['2024', { HDZ: [3101, 'HDZ'], SDP: [3102, 'SDP'], DP: 3122, Most: 3115, Možemo: 3120, 'IDS-PGS': [3106, 'IDS'] }],
  CYP: ['2024', { DISY: 4001, AKEL: 4003, ELAM: 4009, DIKO: 4004 }],
  CZE: ['2024', { ANO: 2111, ODS: 2102, STAN: 2116, Piráti: 2114, 'KDU-ČSL': 2104, SPD: 2115, 'TOP 09': 2109, Motoristé: 2118 }],
  DNK: ['2024', { A: 201, F: 206, V: 211, I: 218, O: 215, M: 221, C: 203, Ø: 213, B: 202, Æ: 222, Å: 219 }],
  EST: ['2024', { Reform: 2203, EKRE: 2209, Centre: 2202, 'Estonia 200': 2210, SDE: 2204, Isamaa: 2201 }],
  FIN: ['2024', { NCP: 1402, PS: 1405, SDP: 1401, Kesk: 1403, Greens: 1408, Left: 1404, SFP: 1406, KD: 1409 }],
  FRA: ['2024', { RN: 610, EPR: [626, 'Renaissance'], LFI: 627, PS: [602, 'PS'], DR: 609, Eco: [605, 'the Ecologists'], MoDem: 613, HOR: 631, GDR: [601, 'PCF'] }],
  DEU: ['2024', { 'CDU/CSU': [301, 'CDU'], AfD: 310, SPD: 302, Grüne: 304, Linke: 306 }],
  GRC: ['2024', { ND: 402, PASOK: 401, KKE: 404, EL: 416, SYRIZA: 403, Niki: 419, PE: 420 }],
  HUN: ['2024', { Tisza: 2318, 'Fidesz-KDNP': 2302, 'Mi Hazánk': 2316, DK: 2311 }],
  ISL: ['2024', { 'Samf.': 4505, D: 4501, 'Viðr.': 4507, 'Flokkur fólksins': 4508, 'Miðfl.': 4504, Framsókn: 4503 }],
  IRL: ['2024', { FF: 701, SF: 707, FG: 702, SD: 710, Lab: 703, PBP: 709, Aontú: 713, Grn: 705 }],
  ITA: ['2024', { FdI: 844, PD: 837, Lega: 811, M5S: 845, FI: 815, 'A–IV': [849, 'Azione'], AVS: [[850, 838], 'Europa Verde and Sinistra Italiana'] }],
  LVA: ['2024', { AS: 2414, LPV: 2419, NA: 2406, P: 2420, JV: 2412 }],
  LTU: ['2024', { LSDP: 2501, 'TS-LKD': 2506, NA: 2525, DSVL: 2526, LS: 2518, LVŽS: 2507, 'LLRA-KŠS': 2511 }],
  LUX: ['trend2019', { CSV: 3801, DP: 3803, LSAP: 3804, ADR: 3805, Gréng: 3802, Piraten: 3807, Lénk: 3806 }],
  MLT: ['2024', { PL: 3701, PN: 3702 }],
  MNE: ['balkans', { DPS: [4301, 'DPS'], ZBCG: [4304, 'Nova'], 'Dem–URA': [[4311, 4310], 'Democrats and URA'], BS: 4308, 'SNP–DEMOS': [4306, 'SNP'], AA: [4313, 'FORCA'], HGI: 4314 }],
  NLD: ['2024', { D66: 1004, VVD: 1003, CDA: 1001, PRO: [[1005, 1002], 'GroenLinks and PvdA'], PVV: 1017, FvD: 1051, SP: 1014, PvdD: 1018, DENK: 1050, CU: 1016, SGP: 1006, BBB: 1054 }],
  MKD: ['balkans', { 'VMRO-DPMNE': 3201, DUI: [3204, 'DUI'], SDSM: [3202, 'SDSM'], Levica: 3212 }],
  NOR: ['2024', { Ap: 3501, FrP: 3502, H: 3503, SV: 3504, Sp: 3505, R: 3509, MDG: 3508, KrF: 3506, V: 3507 }],
  POL: ['2024', { PiS: 2605, KO: [2603, 'PO'], PSL: [2606, 'PSL'], Lewica: [2601, 'Nowa Lewica'], Konfederacja: 2619, PL2050: 2623 }],
  PRT: ['2024', { AD: [1206, 'PSD'], CH: 1253, PS: 1205, IL: 1252, L: 1251, CDU: 1201, BE: 1208, PAN: 1250 }],
  ROU: ['2024', { PSD: 2701, AUR: 2715, PNL: 2705, USR: 2713, SOS: 2716, POT: 2717, UDMR: 2706 }],
  SVK: ['2024', { 'Smer-SD': 2803, PS: 2819, 'Hlas-SD': 2823, OĽaNO: 2814, KDH: 2805, SaS: 2812, SNS: 2809 }],
  SVN: ['2024', { GS: 2916, SDS: 2902, SvA: [2905, 'NSi'], SD: 2903, Levica: [2912, 'Levica'], 'Resni.ca': 2918 }],
  ESP: ['2024', { PP: 502, PSOE: 501, Vox: 527, ERC: 511, FA: [551, 'Sumar'], 'EH Bildu': 524, Junts: 550, PNV: 506, BNG: 513, CC: 517 }],
  SWE: ['2024', { S: 1602, M: 1605, SD: 1610, V: 1601, C: 1603, KD: 1606, MP: 1607, L: 1604 }],
  CHE: ['2024', { SVP: 3601, SP: 3602, Mitte: 3604, FDP: 3603, Greens: 3605, GLP: 3606, EVP: 3607, EDU: 3608, MCG: 3615, Lega: 3610 }],
  TUR: ['2024', { AKP: 3401, CHP: 3402, MHP: 3403, İYİ: 3408, DEM: 3415, YRP: 3416, TİP: 3417 }],
  GBR: ['2024', { Labour: 1102, Con: 1101, LD: 1104, SNP: 1105, Reform: 1110, Green: 1107, PC: 1106 }],
};

// Governing parties whose infobox gives the rubric too little to read, so placed by hand from wider reading
// (our judgement on the same 0–10 axes; the comment says what each rests on).
const JUDGED = {
  COL: {
    // Its representative is quoted as wanting a centre option built around peace and Afro-Colombian causes; its 2026 runoff endorsement of the right's candidate blurs this.
    CoR: [5, 5, null, 'https://www.eltiempo.com/politica/partidos-politicos/la-historia-del-partido-afro-que-hoy-no-sabe-quienes-son-sus-directivos-441924'],
    // My judgement: it backed Miguel Uribe Londoño and then De la Espriella, citing security, institutions and entrepreneurship; no source gives a left-right label.
    PDC: [6.5, 6.5, null, 'https://www.infobae.com/colombia/2026/06/04/partido-que-avalo-a-miguel-uribe-londono-anuncio-que-respaldara-a-abelardo-de-la-espriella-para-la-segunda-vuelta-presidencial/'],
    // El Colombiano places it in Antioquia's centre-right and right; the ideology terms are my reading of its security-first platform and alliances.
    Creem: [7, 7, null, 'https://www.elcolombiano.com/medellin/pulso-de-la-derecha-paisa-para-las-elecciones-al-congreso-y-presidencia-2026-AI33084949'],
  },
  NZL: {
    // The article calls it right-wing populist with broadly centrist, interventionist economics and conservative morals; the range is my summary.
    NZF: [6, 8, null, 'https://en.wikipedia.org/wiki/New_Zealand_First'],
  },
  PAK: {
    // My judgement from its welfare-leaning pledges and establishment-friendly, non-confrontational line; Wikiwand lists only Pakistani nationalism.
    IPP: [5, 6, null, 'https://www.dawn.com/news/1786302/ipp-unveils-ambitious-agenda-for-economic-social-reforms'],
  },
  THA: {
    // The party declared itself moderate progressive liberal and pro-decentralisation at its 2023 relaunch; it has since sat in government coalitions.
    TRP: [5, 4, null, 'https://www.thaipbs.or.th/news/content/339208'],
    // My judgement from its 2022 platform (no change to the monarchy chapter or Section 112, drug crackdown, cheap fuel) and its 2026 backing of Anutin.
    PCT: [6.5, 7.5, null, 'https://www.naewna.com/politic/694676'],
  },
  EGY: {
    // Wikipedia calls it centrist (flagged as needing a better source) and pro-Sisi; nationalism is my reading of its state-first principles.
    HDP: [5, 7.5, null, 'https://en.wikipedia.org/wiki/Homeland_Defenders_Party'],
    // The party presents itself as centrist; independent reporting ties it to the state and security-linked business.
    NF: [5, 7, null, 'https://www.newarab.com/news/egypt-tycoon-security-ties-launches-national-front-party'],
    // Wikipedia's infobox states centre-left and secularism; in practice it is a government-list loyalist, so the left lean is doubtful.
    Congress: [4, 6, null, 'https://en.wikipedia.org/wiki/Egyptian_Congress_Party'],
    // Stated by its chairman: a balanced centrist liberal current.
    Waai: [5, 5, null, 'https://www.youm7.com/story/2025/2/10/%D8%B1%D8%A6%D9%8A%D8%B3-%D8%AD%D8%B2%D8%A8-%D8%A7%D9%84%D9%88%D8%B9%D9%8A-%D8%AA%D8%AC%D8%B1%D8%A8%D8%AA%D9%86%D8%A7-%D9%86%D8%AA%D8%A7%D8%AC-%D8%AD%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%A7%D9%86%D9%81%D8%AA%D8%A7%D8%AD-%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%B3%D9%8A-%D9%88%D9%86%D8%B3%D8%B9%D9%89-%D9%84%D9%86%D9%83%D9%88%D9%86/6879245'],
  },
  UZB: {
    // Economy: the infobox's centre to centre-right. Society: its ideology list says nothing on authority; my judgement
    // from the article calling it historically an authoritarian party of power.
    UzLiDeP: [5.75, 7.5, null, 'https://en.wikipedia.org/wiki/New_Uzbekistan_Party'],
  },
  IRQ: {
    // My judgement only: it is the political arm of an Iran-aligned PMF brigade in the Shia conservative camp; no source gives a left-right position.
    Babylon: [6, 7, null, 'https://www.washingtoninstitute.org/policy-analysis/babiliyoun-movement-hijacks-all-four-christian-minority-seats'],
  },
  YEM: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    YSP: [2.5, 4, null, 'https://en.wikipedia.org/wiki/Yemeni_Socialist_Party'],
    Nass: [3, 6, null, 'https://en.wikipedia.org/wiki/Nasserist_Unionist_People%27s_Organisation'],
    Baath: [3, 6.5, null, 'https://en.wikipedia.org/wiki/Arab_Socialist_Ba%27ath_Party_%E2%80%93_Yemen_Region'],
    GPC: [5.5, 7, null, 'https://en.wikipedia.org/wiki/General_People%27s_Congress_(Yemen)'],
    Islah: [6.5, 8.5, null, 'https://en.wikipedia.org/wiki/Al-Islah_(Yemen)'],
  },
  LBN: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    Taq: [4, 2.5, null, 'https://en.wikipedia.org/wiki/Taqaddom'],
    PSP: [3.5, 4.5, null, 'https://en.wikipedia.org/wiki/Progressive_Socialist_Party'],
    Amal: [4.5, 7, null, 'https://en.wikipedia.org/wiki/Amal_Movement'],
    Marada: [5.5, 6.5, null, 'https://en.wikipedia.org/wiki/Marada_Movement'],
    Tashnag: [4, 6, null, 'https://en.wikipedia.org/wiki/Armenian_Revolutionary_Federation_in_Lebanon'],
    IM: [6, 5, null, 'https://en.wikipedia.org/wiki/Independence_Movement_(Lebanon)'],
    FPM: [5.5, 6.5, null, 'https://en.wikipedia.org/wiki/Free_Patriotic_Movement'],
    Hezb: [4, 9, null, 'https://en.wikipedia.org/wiki/Hezbollah'],
    Kataeb: [7, 6, null, 'https://en.wikipedia.org/wiki/Kataeb_Party'],
    LF: [7.5, 6.5, null, 'https://en.wikipedia.org/wiki/Lebanese_Forces'],
  },
  GEO: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    ES: [3.5, 7, null, 'https://en.wikipedia.org/wiki/European_Socialists_(Georgia)'],
    FG: [4, 4, null, 'https://en.wikipedia.org/wiki/For_Georgia'],
    GD: [5.5, 7.5, null, 'https://en.wikipedia.org/wiki/Georgian_Dream'],
    PP: [5, 9, null, 'https://en.wikipedia.org/wiki/People%27s_Power_(Georgia)'],
  },
  ARM: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    CC: [5.5, 4, null, 'https://en.wikipedia.org/wiki/Civil_Contract'],
    SA: [6, 7, null, 'https://en.wikipedia.org/wiki/Strong_Armenia'],
    AA: [5, 8, null, 'https://en.wikipedia.org/wiki/Armenia_Alliance'],
    PAP: [6, 7, null, 'https://en.wikipedia.org/wiki/Prosperous_Armenia'],
  },
  AZE: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label. Parties whose record gives too little to read are left off.
    YAP: [5.5, 8, null, 'https://en.wikipedia.org/wiki/New_Azerbaijan_Party'],
    VHP: [6.5, 7, null, 'https://en.wikipedia.org/wiki/Civic_Solidarity_Party'],
    REAL: [7, 4, null, 'https://en.wikipedia.org/wiki/Republican_Alternative_Party'],
    AVP: [6, 7.5, null, 'https://en.wikipedia.org/wiki/Motherland_Party_(Azerbaijan)'],
    AMİP: [6, 7.5, null, 'https://en.wikipedia.org/wiki/Azerbaijan_National_Independence_Party'],
  },
  TJK: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    CPT: [1.5, 7, null, 'https://en.wikipedia.org/wiki/Communist_Party_of_Tajikistan'],
    SPT: [3, 7, null, 'https://en.wikipedia.org/wiki/Socialist_Party_of_Tajikistan'],
    APT: [4, 7, null, 'https://en.wikipedia.org/wiki/Agrarian_Party_of_Tajikistan'],
    DPT: [5, 6.5, null, 'https://en.wikipedia.org/wiki/Democratic_Party_of_Tajikistan'],
    PDPT: [5, 8, null, 'https://en.wikipedia.org/wiki/People%27s_Democratic_Party_of_Tajikistan'],
    PERT: [7, 6.5, null, 'https://en.wikipedia.org/wiki/Party_of_Economic_Reforms_of_Tajikistan'],
  },
  BGD: {
    // Stated by Wikipedia; The Daily Star also calls it left-leaning.
    GSA: [2.5, 4, null, 'https://en.wikipedia.org/wiki/Ganosamhati_Andolan'],
    // Stated: Jamhoor calls it a centrist party, matching Wikipedia.
    GOP: [5, 5, null, 'https://www.jamhoor.org/read/militant-centrism-in-post-revolution-bangladesh'],
    // Stated by Wikipedia's infobox.
    BJP: [5.75, 5.5, null, 'https://en.wikipedia.org/wiki/Bangladesh_Jatiya_Party'],
  },
  TCD: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label. The smaller parties give too little to read.
    MPS: [5, 8, null, 'https://en.wikipedia.org/wiki/Patriotic_Salvation_Movement'],
    UNDR: [5, 6, null, 'https://en.wikipedia.org/wiki/National_Union_for_Democracy_and_Renewal'],
    RNDT: [5, 6, null, 'https://en.wikipedia.org/wiki/Rally_of_Chadian_Nationalists'],
  },
  ZMB: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label. The other parties give too little to read.
    UPND: [6.5, 5, null, 'https://en.wikipedia.org/wiki/United_Party_for_National_Development'],
  },
  ZWE: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    'ZANU-PF': [4, 8.5, null, 'https://en.wikipedia.org/wiki/ZANU%E2%80%93PF'],
    CCC: [5.5, 4, null, 'https://en.wikipedia.org/wiki/Citizens_Coalition_for_Change'],
  },
  RWA: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    RPF: [6, 8, null, 'https://en.wikipedia.org/wiki/Rwandan_Patriotic_Front'],
    PSD: [4, 6, null, 'https://en.wikipedia.org/wiki/Social_Democratic_Party_(Rwanda)'],
    PL: [6, 5.5, null, 'https://en.wikipedia.org/wiki/Liberal_Party_(Rwanda)'],
    PDI: [5, 6.5, null, 'https://en.wikipedia.org/wiki/Ideal_Democratic_Party'],
    DGPR: [3.5, 3, null, 'https://en.wikipedia.org/wiki/Democratic_Green_Party_of_Rwanda'],
    PSI: [3, 4.5, null, 'https://en.wikipedia.org/wiki/Social_Party_Imberakuri'],
  },
  PRY: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    ANR: [7, 7.5, null, 'https://en.wikipedia.org/wiki/Colorado_Party_(Paraguay)'],
    PLRA: [5.5, 5, null, 'https://en.wikipedia.org/wiki/Authentic_Radical_Liberal_Party'],
    PCN: [7, 8.5, null, 'https://en.wikipedia.org/wiki/National_Crusade_Party'],
    PPQ: [6.5, 7, null, 'https://en.wikipedia.org/wiki/Beloved_Fatherland_Party'],
    PPH: [5, 4, null, 'https://en.wikipedia.org/wiki/Hagamos_Party'],
    PEN: [5, 4, null, 'https://en.wikipedia.org/wiki/National_Encounter_Party'],
    PPS: [3, 3, null, 'https://en.wikipedia.org/wiki/Party_for_a_Country_of_Solidarity'],
  },
  KHM: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    CPP: [6, 8, null, 'https://en.wikipedia.org/wiki/Cambodian_People%27s_Party'],
    FUNCINPEC: [6, 7, null, 'https://en.wikipedia.org/wiki/FUNCINPEC'],
    CP: [5, 4, null, 'https://en.wikipedia.org/wiki/Candlelight_Party'],
    NPP: [5, 4.5, null, 'https://en.wikipedia.org/wiki/Nation_Power_Party'],
  },
  MNG: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    MPP: [4.5, 6, null, 'https://en.wikipedia.org/wiki/Mongolian_People%27s_Party'],
    HUN: [5.5, 4, null, 'https://en.wikipedia.org/wiki/HUN_Party'],
    NC: [5, 4, null, 'https://en.wikipedia.org/wiki/National_Coalition_(Mongolia)'],
    CWGP: [4, 3, null, 'https://en.wikipedia.org/wiki/Civil_Will%E2%80%93Green_Party'],
    DP: [6.5, 5, null, 'https://en.wikipedia.org/wiki/Democratic_Party_(Mongolia)'],
  },
  HND: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    LIBRE: [2.5, 4.5, null, 'https://en.wikipedia.org/wiki/Liberty_and_Refoundation'],
    PINU: [4, 4.5, null, 'https://en.wikipedia.org/wiki/Innovation_and_Unity_Party'],
    PL: [5.5, 5.5, null, 'https://en.wikipedia.org/wiki/Liberal_Party_of_Honduras'],
    DC: [5.5, 6.5, null, 'https://en.wikipedia.org/wiki/Christian_Democratic_Party_of_Honduras'],
    PN: [7, 7.5, null, 'https://en.wikipedia.org/wiki/National_Party_of_Honduras'],
  },
  NIC: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    FSLN: [3, 9, null, 'https://en.wikipedia.org/wiki/Sandinista_National_Liberation_Front'],
    PLI: [6, 5, null, 'https://en.wikipedia.org/wiki/Independent_Liberal_Party_(Nicaragua)'],
    APRE: [5, 6, null, 'https://en.wikipedia.org/wiki/Alliance_for_the_Republic_(Nicaragua)'],
    PLC: [6.5, 6.5, null, 'https://en.wikipedia.org/wiki/Constitutionalist_Liberal_Party'],
    ALN: [6.5, 6, null, 'https://en.wikipedia.org/wiki/Nicaraguan_Liberal_Alliance'],
  },
  MWI: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label. The smaller parties give too little to read.
    MCP: [5, 6, null, 'https://en.wikipedia.org/wiki/Malawi_Congress_Party'],
    DPP: [4.5, 6, null, 'https://en.wikipedia.org/wiki/Democratic_Progressive_Party_(Malawi)'],
    UDF: [6, 5.5, null, 'https://en.wikipedia.org/wiki/United_Democratic_Front_(Malawi)'],
    UTM: [5.5, 4.5, null, 'https://en.wikipedia.org/wiki/United_Transformation_Movement'],
    PP: [4.5, 5, null, 'https://en.wikipedia.org/wiki/People%27s_Party_(Malawi)'],
    AFORD: [5, 5, null, 'https://en.wikipedia.org/wiki/Alliance_for_Democracy_(Malawi)'],
  },
  GIN: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label. The smaller parties give too little to read.
    GMD: [5, 8, null, 'https://en.wikipedia.org/wiki/Generation_for_Modernity_and_Development'],
  },
  BEN: {
    // My judgement from each party’s history and stated line, not a survey or a quoted label.
    'UP-R': [5.5, 6.5, null, 'https://en.wikipedia.org/wiki/Progressive_Union_for_Renewal'],
    BR: [6.5, 6.5, null, 'https://en.wikipedia.org/wiki/Republican_Bloc_(Benin)'],
    MOELE: [6, 6, null, 'https://en.wikipedia.org/wiki/Movement_of_Committed_Elites'],
    LD: [4.5, 5, null, 'https://en.wikipedia.org/wiki/The_Democrats_(Benin)'],
    FCBE: [5.5, 5.5, null, 'https://en.wikipedia.org/wiki/Cowry_Forces_for_an_Emerging_Benin'],
  },
};

// Parties no survey rates are estimated from their English Wikipedia infobox (src/data/partyEstimates.json)
// and drawn like any other dot (the UI never labels estimates). Economy comes from "Political position", society from the ideology list.
// A party missing either one is left off.
const ESTIMATES = JSON.parse(readFileSync('src/data/partyEstimates.json', 'utf8'));
const LEFT_RIGHT = { 'far-left': 1, 'left-wing': 2.5, 'centre-left': 3.5, centre: 5, 'centre-right': 6.5, 'right-wing': 7.5, 'far-right': 8.5 };
const AUTHORITY = [
  [/neo-nazi|ultranationalism/, 9],
  [/social conservatism|national conservatism|christian right|putinism|pro-lukashenko/, 8.5],
  // Nationalism on the left or of the civic or regional kind says nothing about authority
  [/left-wing nationalism|civic nationalism|andalusian nationalism|fiscal conservatism/, undefined],
  [/nationalism|right-wing populism|anti-immigration/, 8],
  [/left-conservatism|communism|marxism|statism|pan-slavism/, 7.5],
  [/liberal conservatism/, 5.5],
  [/conservative liberalism/, 5],
  [/christian democracy/, 6.5],
  [/conservatism/, 7],
  [/social democracy/, 4],
  [/democratic socialism|classical liberalism|right-libertarianism|^liberalism/, 3],
  [/social liberalism/, 2.5],
  [/progressivism|green politics|eco-socialism|feminism/, 2],
];
// Read only where the two tables above find nothing, so that they cannot move a dot placed by them
const LEFT_RIGHT_ELSE = { 'big tent': 5, syncretic: 5 };
const AUTHORITY_ELSE = [
  [/islamic fundamentalism|(?<!post-)islamism|khomeinism|salafism|theocracy|wilayat|ziaism|anti-lgbt|anti-abortion|christian zionism|reactionism/, 8.5],
  [/authoritarianism|militarism|fujimorism|pinochetism/, 8.5],
  [/pro-tokayev|^monarchism|royalism/, 7.5],
  [/islamic democracy/, 6.5],
  [/^centrism/, 5],
  [/liberal democracy|moderate liberalism/, 3],
  [/green liberalism/, 2.5],
  [/libertarian socialism/, 2],
];
const average = (list) => (list.length ? Math.round((list.reduce((a, n) => a + n, 0) / list.length) * 100) / 100 : null);
function estimate({ position, ideology }) {
  const words = position.toLowerCase().replace(/center/g, 'centre').split(/;| to /).map((w) => w.trim());
  const scores = (table) => average(words.map((w) => table[w]).filter((n) => n !== undefined));
  const read = (table) => average(ideology.map((i) => table.find(([re]) => re.test(i.toLowerCase()))?.[1]).filter((n) => n !== undefined));
  const economy = scores(LEFT_RIGHT) ?? scores(LEFT_RIGHT_ELSE);
  const society = read(AUTHORITY) ?? read(AUTHORITY_ELSE);
  return economy === null || society === null ? null : [economy, society];
}

/** CSV rows as objects; handles quoted fields. */
function parse(text) {
  const rows = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean).map((line) =>
    [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, '').replace(/""/g, '"')));
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const data = {};
for (const [key, e] of Object.entries(EDITIONS)) {
  const res = await fetch(`${RELEASES}/${e.file}`);
  if (!res.ok) throw new Error(`${e.file}: HTTP ${res.status}`);
  data[key] = parse(await res.text()).filter((r) => !e.year || r.year === undefined || r.year === e.year);
}

const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false } });
const out = {};
try {
  // First, or a ledger that ranks a height while loading meets money.ts half loaded
  await server.ssrLoadModule('/src/data/indicators.ts');
  const { loadAllCountries } = await server.ssrLoadModule('/src/data/index.ts');
  const countries = new Map((await loadAllCountries()).map((c) => [c.iso3, c]));
  for (const iso3 of new Set([...Object.keys(PARTIES), ...Object.keys(ESTIMATES), ...Object.keys(JUDGED)])) {
    const [key, map] = PARTIES[iso3] ?? [undefined, {}];
    const edition = EDITIONS[key];
    const shorts = new Set(countries.get(iso3).politics.parliament.parties.map((p) => p.short));
    const parties = {};
    for (const [short, value] of Object.entries(map)) {
      if (!shorts.has(short)) console.warn(`${iso3}: the ledger no longer has a party "${short}"`);
      const [ids, as] = Array.isArray(value) ? value : [value, undefined];
      const rows = [ids].flat().map((id) => {
        const row = data[key].find((r) => Number(r.party_id) === id);
        if (!row) throw new Error(`${iso3} ${short}: no CHES party ${id} in ${edition.file}`);
        return row;
      });
      const mean = (col) => Math.round((rows.reduce((a, r) => a + Number.parseFloat(r[col]), 0) / rows.length) * 100) / 100;
      const [economy, society] = [mean('lrecon'), mean('galtan')];
      if (!Number.isFinite(economy) || !Number.isFinite(society)) continue;
      // Say so when the dot is not this exact list: a member stands for it, or two are averaged
      const note = as && as !== short ? (rows.length > 1 ? `average of ${as}` : `rated as ${as}`) : undefined;
      parties[short] = note ? [economy, society, note] : [economy, society];
    }
    for (const [short, wiki] of Object.entries(ESTIMATES[iso3] ?? {})) {
      if (!shorts.has(short)) console.warn(`${iso3}: the ledger no longer has a party "${short}"`);
      const at = !parties[short] && estimate(wiki);
      if (at) parties[short] = [...at, null, wiki.url];
    }
    for (const [short, at] of Object.entries(JUDGED[iso3] ?? {})) {
      if (!shorts.has(short)) console.warn(`${iso3}: the ledger no longer has a party "${short}"`);
      parties[short] ??= at;
    }
    out[iso3] = { ...(edition && { source: { name: edition.name, url: edition.url, year: edition.year ?? key } }), parties };
  }
  Object.assign(out, HAND);
} finally {
  await server.close();
}
writeFileSync('src/data/generated/party-positions.json', `${JSON.stringify(out, null, 1)}\n`);
console.log(`${Object.keys(out).length} countries, ${Object.values(out).reduce((a, c) => a + Object.keys(c.parties).length, 0)} parties`);
