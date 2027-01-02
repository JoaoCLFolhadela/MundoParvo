import type { Politics } from '../../types';
import photo0 from './portraits/isaac-herzog.jpg';
import photo1 from './portraits/gadi-eisenkot.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The president has a largely ceremonial role. The prime minister needs the support of a coalition in the Knesset.',
  headOfState: {
    title: 'President',
    name: 'Isaac Herzog',
    since: '2021',
    bio: 'Herzog worked as a lawyer and served as cabinet secretary before entering the Knesset in 2003.',
    wiki: 'https://en.wikipedia.org/wiki/Isaac_Herzog',
    portrait: photo0,
    portraitCredit: 'Avi Ohayon, CC BY-SA 3.0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Gadi Eisenkot',
    since: '2026',
    bio: 'Eisenkot served as chief of staff of the Israel Defense Forces from 2015 to 2019.',
    wiki: 'https://en.wikipedia.org/wiki/Gadi_Eisenkot',
    portrait: photo1,
    portraitCredit: 'יהב טרודלר (Yahav Trudler - Yahav Studio‬‏), CC BY-SA 3.0',
    party: 'Yashar!',
  },
  parliament: {
    name: 'Knesset',
    seats: 120,
    lastElection: '2026-10-27',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Israel',
      url: 'https://data.ipu.org/parliament/IL/IL-LC01/election/IL-LC01-E20261027/',
    },
    parties: [
      {
        short: 'Likud',
        name: 'Likud',
        seats: 27,
        color: '#924838',
        spectrum: 2,
        ideology:
          'The right-wing party combines nationalist politics with support for market-oriented economic policies.',
        inGovernment: false,
      },
      {
        short: 'Yashar!',
        name: 'Yashar!',
        seats: 21,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'Founded by former chief of staff Gadi Eisenkot, the party presents itself as a centrist alternative.',
        inGovernment: false,
      },
      {
        short: 'B',
        name: 'Beyachad (Together)',
        seats: 12,
        color: '#589065',
        spectrum: 0,
        ideology: 'The alliance brings together Naftali Bennett and Yair Lapid in a joint electoral framework.',
        inGovernment: false,
      },
      {
        short: 'JLTB',
        name: 'Joint List (Hadash, Ta’al, Balad)',
        seats: 11,
        color: '#b58133',
        spectrum: -2,
        ideology: 'The alliance united Hadash, Ta’al and Balad in elections to represent Arab citizens of Israel.',
        inGovernment: false,
      },
      {
        short: 'D',
        name: 'Democratim (Democrats)',
        seats: 8,
        color: '#865971',
        spectrum: -2,
        ideology: 'Formed through a merger of Labor and Meretz, the party identifies with the Zionist left.',
        inGovernment: false,
      },
      {
        short: 'Ra’am',
        name: 'Ra’am',
        seats: 8,
        color: '#619998',
        spectrum: 0,
        ideology:
          'The United Arab List grew out of the southern branch of the Islamic Movement and represents Arab citizens of Israel.',
        inGovernment: false,
      },
      {
        short: 'Yisrael Beiteinu',
        name: 'Yisrael Beiteinu',
        seats: 7,
        color: '#75624d',
        spectrum: 2,
        ideology:
          'Avigdor Lieberman’s secular nationalist party has drawn substantial support from Russian-speaking Israelis.',
        inGovernment: false,
      },
      {
        short: 'Otzma Yehudit',
        name: 'Otzma Yehudit',
        seats: 7,
        color: '#938f84',
        spectrum: 3,
        ideology:
          'The far-right party advocates Jewish nationalist policies and was led into parliament by Itamar Ben-Gvir.',
        inGovernment: false,
      },
      {
        short: 'UTJH',
        name: 'United Torah Judaism (Yahadut Hatorah)',
        seats: 7,
        color: '#a96642',
        spectrum: 1,
        ideology:
          'The alliance represents Ashkenazi Haredi communities through the Agudat Yisrael and Degel HaTorah factions.',
        inGovernment: false,
      },
      {
        short: 'Shas',
        name: 'Shas',
        seats: 6,
        color: '#655b91',
        spectrum: 1,
        ideology: 'The Haredi party draws much of its support from Sephardi and Mizrahi Jewish communities.',
        inGovernment: false,
      },
      {
        short: 'Religious Zionism',
        name: 'Religious Zionism',
        seats: 6,
        color: '#9f5b77',
        spectrum: 3,
        ideology: 'The nationalist religious party advocates expanding Israeli settlements in the occupied West Bank.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The president has a largely ceremonial role. The prime minister needs the support of a coalition in the Knesset.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Knesset',
        role: 'Legislature',
        detail:
          'A minority government took office in December 2026 with outside support in a confidence vote. The diagram shows election results before party splits.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Israel',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Israel',
    },
  },
  ideas: [
    {
      title: 'Coalition politics',
      text: 'Proportional representation usually requires several parties to form a government.',
    },
    {
      title: 'Judiciary',
      text: 'The appointment and powers of judges are subjects of intense political debate.',
    },
    {
      title: 'Conflict and security',
      text: 'War, civilian protection, hostages, settlements and prospects for Palestinian statehood divide public opinion.',
    },
    {
      title: 'Executive authority',
      text: 'The president has a largely ceremonial role. The prime minister needs the support of a coalition in the Knesset.',
    },
    {
      title: 'Representation',
      text: 'A minority government took office in December 2026 with outside support in a confidence vote. The diagram shows election results before party splits.',
    },
  ],
  laws: [
    {
      topic: 'Same-sex marriage',
      status: 'restricted',
      summary:
        'Same-sex marriages performed abroad can be registered. Domestic religious marriage does not provide for them.',
      confidence: 'estimate',
    },
    {
      topic: 'Abortion',
      status: 'restricted',
      summary:
        'A termination committee can approve abortion on statutory grounds including age, pregnancy from a criminal offence or outside marriage, fetal impairment, or risk to life or health.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'legal',
      summary: 'Women have the right to vote in legislative elections. This entry covers voting rights only.',
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'restricted',
      summary: 'The 2023 human rights report describes gender-marker changes following surgery or approval by a medical committee.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://www.theadvocatesforhumanrights.org/res/USDOS%2BHuman%2BRights%2BReport%2BIsrael%2B2023.pdf#page=94' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary:
        'Active euthanasia is prohibited. The Dying Patient Law allows withholding life-prolonging treatment in specified circumstances.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary:
        'Personal cannabis possession can be handled through administrative fines. Cannabis remains a controlled drug.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'unverified',
      summary: 'At polling stations, women wearing a face veil must remove it for identification. The election authority allows this to take place privately with a female official.',
      source: { name: 'Israel Central Elections Committee', url: 'https://www.gov.il/en/pages/knesset25-elections-info?chapterIndex=12' },
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary:
        'The Factbook reports a naturalisation residence requirement of 3 out of the 5 years preceding the application for naturalization. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Israeli citizens and permanent residents can apply for status for a foreign spouse, subject to the marital status procedure and checks.',
      source: { name: 'Population and Immigration Authority', url: 'https://www.gov.il/en/service/requesting-status-for-foreign-life-partner' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'restricted',
      summary: 'Capital punishment is available for specified offences under national law.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Israel',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
    },
    {
      name: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Same-sex_marriage',
    },
    {
      name: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Capital_punishment_by_country',
    },
    {
      name: 'Israel · Abortion',
      url: 'https://hbto.euclid.int/country/?c=il',
    },
    {
      name: 'Israel · Assisted dying',
      url: 'https://hbto.euclid.int/country/?c=il',
    },
    {
      name: 'Israel · Drug possession',
      url: 'https://www.gov.il/en/service/cannabis-fines-cancellation-contact-center',
    },
  ],
};
