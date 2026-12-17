import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
// Company logos from Wikimedia Commons, shown to identify each firm
import volkswagenLogo from './logos/volkswagen.svg';
import allianzLogo from './logos/allianz.svg';
import bmwLogo from './logos/bmw.svg';
import mercedesLogo from './logos/mercedes-benz.svg';

const DESTATIS_GDP_2025: Source = {
  name: 'Destatis (Aug 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/08/PD26_303_811.html',
};

const DESTATIS_GROWTH_2025: Source = {
  name: 'Destatis (Jan 2026)',
  url: 'https://www.destatis.de/EN/Press/2026/01/PE26_017_811.html',
};

const DESTATIS_DEFICIT_2025: Source = {
  name: 'Destatis (Feb 2026)',
  url: 'https://www.destatis.de/EN/Press/2026/02/PE26_060_813.html',
};

const BUNDESBANK_DEBT_2025: Source = {
  name: 'Deutsche Bundesbank (Mar 2026)',
  url: 'https://www.bundesbank.de/en/press/press-releases/deutsche-staatsschulden-992720',
};

const DESTATIS_JOBS_2025: Source = {
  name: 'Destatis (Jan 2026)',
  url: 'https://www.destatis.de/EN/Press/2026/01/PE26_001_13321.html',
};

const DESTATIS_CPI_2025: Source = {
  name: 'Destatis (Jan 2026)',
  url: 'https://www.destatis.de/EN/Press/2026/01/PE26_019_611.html',
};

const DESTATIS_TRADE_2025: Source = {
  name: 'Destatis, foreign-trade ratios (May 2026)',
  url: 'https://www.destatis.de/DE/Themen/Wirtschaft/Globalisierungsindikatoren/Tabellen/01_02_03_AH.html',
};

const DESTATIS_POP_2025: Source = {
  name: 'Destatis (Jun 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/06/PD26_203_124.html',
};

const FITCH_2026: Source = {
  name: 'Fitch via German Finance Agency (Nov 2026)',
  url: 'https://www.deutsche-finanzagentur.de/fileadmin/user_upload/Finanzagentur/pdf/ratingberichte/20261113_Fitch_Ratings.pdf',
};


const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, business economy by firm size, 2023',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EXPORT_GOODS_2025: Source = {
  name: 'Destatis via IHK, top 30 export goods 2025',
  url: 'https://www.ihk.de/blueprint/servlet/resource/blob/6983124/4c4cbe531884c65db62e740a10cd38db/top-30-gueter-brd-25-barrierefrei-data.pdf',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const GND: Source = {
  name: 'GeoNuclearData (from IAEA PRIS)',
  url: 'https://github.com/cristianst85/GeoNuclearData',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
    {
      title: 'Treasury',
      stats: [
        {
          label: 'GDP (nominal)', indicator: 'gdp',
          value: '€4,530 bn',
          year: '2025',
          confidence: 'official',
          note: '€4,529.7 billion at current prices, up 3.3% on 2024 (after the summer 2026 revision).',
          source: DESTATIS_GDP_2025,
        },
        {
          label: 'GDP per person', indicator: 'gdpPerCapita',
          value: '€54,250',
          year: '2025',
          confidence: 'computed',
          note: '€4,529.7 billion ÷ 83.5 million people (end of 2025).',
          source: DESTATIS_POP_2025,
        },
        {
          label: 'Real GDP growth', indicator: 'gdpGrowth',
          value: '+0.2%',
          year: '2025',
          confidence: 'official',
          note: 'First growth after two weak years; 2024 was revised to zero growth.',
          source: DESTATIS_GROWTH_2025,
        },
        {
          label: 'Unemployment', indicator: 'unemployment',
          value: '3.5%',
          year: '2025',
          confidence: 'official',
          note: 'International (ILO) measure, up from 3.1%: about 1.7 million people. The national register counts more: 6.3% (2.95 million, Federal Employment Agency).',
          source: DESTATIS_JOBS_2025,
        },
        {
          label: 'Inflation (CPI)', indicator: 'inflation',
          value: '2.2%',
          year: '2025',
          confidence: 'official',
          note: 'Yearly average of the national consumer price index.',
          source: DESTATIS_CPI_2025,
        },
        {
          label: 'Exports', indicator: 'exports',
          value: '35.0% of GDP',
          year: '2025',
          confidence: 'official',
          note: 'Goods only (foreign-trade statistics), down from 41.1% in 2022. Services would add more.',
          source: DESTATIS_TRADE_2025,
        },
        {
          label: 'Public debt', indicator: 'debt',
          value: '63.5% of GDP',
          year: '2025',
          confidence: 'official',
          note: '€2.84 trillion, up €144 bn in a year (62.2% in 2024).',
          source: BUNDESBANK_DEBT_2025,
        },
        {
          label: 'Budget balance',
          value: '−2.7% deficit',
          year: '2025',
          confidence: 'official',
          note: 'A deficit of €119.1 bn, the same ratio as in 2024.',
          source: DESTATIS_DEFICIT_2025,
        },
        {
          label: 'Credit rating (Fitch)',
          value: 'AAA',
          year: '2026',
          confidence: 'official',
          note: 'Top grade, affirmed in November 2026 with a stable outlook.',
          source: FITCH_2026,
        },
        { label: 'Currency', value: 'Euro (€)', note: 'Since 1999; the Deutsche Mark before.', confidence: 'official' },
      ],
    },
    {
      title: 'Industry & trade',
      stats: [],
      bars: [
        {
          title: 'What it makes',
          pie: true,
          year: '2025',
          confidence: 'computed',
          source: EUROSTAT_GVA_2025,
          note: '€4,104 bn of value added. Manufacturing alone makes 19.4%. Other: property 10.8%, business services 11.9%, finance 3.9%, information 4.8%, arts 3.4%.',
          segments: [
            { label: 'Farming & fishing', value: 0.9, color: SECTOR_COLORS.farming },
            { label: 'Industry & energy', value: 22.8, color: SECTOR_COLORS.industry },
            { label: 'Construction', value: 5.1, color: SECTOR_COLORS.construction },
            { label: 'Trade, transport & tourism', value: 16.1, color: SECTOR_COLORS.trade },
            { label: 'State, schools & health', value: 20.3, color: SECTOR_COLORS.state },
            { label: 'Finance, property & other', value: 34.8, color: SECTOR_COLORS.other },
          ],
        },
        {
          title: 'What it exports',
          pie: true,
          year: '2025',
          confidence: 'computed',
          source: EXPORT_GOODS_2025,
          note: '€1,563 bn of goods. Next: electrical equipment, 7.1%.',
          segments: [
            { label: 'Cars & parts', value: 16.3, color: '#8c3b2e' },
            { label: 'Machinery', value: 13.7, color: '#c98b3a' },
            { label: 'Electronics', value: 8.7, color: '#4f6b7a' },
            { label: 'Chemicals', value: 8.6, color: '#6f7a5a' },
            { label: 'Medicines', value: 7.5, color: '#a8a27a' },
            { label: 'Other', value: 45.2, color: '#d8cdb0' },
          ],
        },
      ],
    },
    {
      title: 'Energy',
      stats: [
        {
          label: 'Power produced', indicator: 'power',
          value: '496 TWh',
          year: '2024',
          confidence: 'official',
          note: 'Electricity generated in Germany. 2025: 500.5 TWh; Destatis counts 509.8 TWh gross.',
          source: OWID_ENERGY,
        },
        {
          label: 'Power per person', indicator: 'powerPerPerson',
          value: '5,866 kWh',
          year: '2024',
          confidence: 'computed',
          note: 'Electricity generated divided by residents.',
          source: OWID_ENERGY,
        },
        {
          label: 'Renewable electricity', indicator: 'renewableShare',
          value: '58.6%',
          year: '2024',
          confidence: 'official',
          note: 'Share of electricity generated. 2025: 59.1%; Destatis puts 2025 at 57.2% of gross generation.',
          source: OWID_ENERGY,
        },
        {
          label: 'Energy use per person', indicator: 'energyPerPerson',
          value: '37,598 kWh',
          year: '2023',
          confidence: 'computed',
          note: 'All primary energy (power, heating, transport fuel), divided by residents.',
          source: OWID_ENERGY,
        },
        {
          label: 'Top power source',
          value: 'Wind, 28.5%',
          year: '2024',
          confidence: 'official',
          note: 'Coal (lignite and hard coal) followed with 21.4%, then gas 15.8% and solar 14.9%.',
          source: OWID_ENERGY,
        },
        {
          label: 'Nuclear reactors',
          value: 'None since 2023',
          year: '2026',
          confidence: 'official',
          note: 'The last three (Isar 2, Emsland, Neckarwestheim 2) shut on 15 April 2023, ending the phase-out decided after Fukushima.',
          source: GND,
        },
        {
          label: 'Power imports',
          value: '5% of use',
          year: '2024',
          confidence: 'computed',
          note: 'Net imports: 26.3 TWh of 522 TWh used.',
          source: OWID_ENERGY,
        },
      ],
      bars: [
        {
          title: 'Where power comes from',
          pie: true,
          year: '2024',
          confidence: 'official',
          source: OWID_ENERGY,
          note: 'Share of electricity generated, by source.',
          segments: [
            { label: 'Wind', value: 28.5, color: POWER.wind },
            { label: 'Coal', value: 21.4, color: POWER.coal },
            { label: 'Gas', value: 15.8, color: POWER.gas },
            { label: 'Solar', value: 14.9, color: POWER.solar },
            { label: 'Bioenergy', value: 10.3, color: POWER.bio },
            { label: 'Hydro', value: 4.8, color: POWER.hydro },
            { label: 'Oil', value: 4.1, color: POWER.oil },
          ],
        },
      ],
    },
    {
      title: 'Great companies',
      companies: [
        {
          name: 'Volkswagen', logo: volkswagenLogo, initials: 'VW', color: '#1b3f73', sector: 'Cars',
          figure: '€321.9 bn', figureLabel: 'sales 2025', detail: 'VW, Audi, Porsche, Škoda, Seat; profit €6.9 bn',
          note: 'Sales worldwide is about 7.1% of GDP in size, mostly made abroad. Profit fell 44% on US tariffs and Porsche costs.',
          confidence: 'official', sourceName: 'Volkswagen Group 2025 results',
        },
        {
          name: 'Allianz', logo: allianzLogo, initials: 'A', color: '#003781', sector: 'Insurance',
          figure: '€186.9 bn', figureLabel: 'business volume 2025', detail: 'Record operating profit €17.4 bn',
          note: 'Insurers have no "sales": this is total business volume (premiums and fees). About 4.1% of GDP in size.',
          confidence: 'official', sourceName: 'Allianz 12M 2025 results',
        },
        {
          name: 'Schwarz Group', initials: 'S', color: '#0050aa', sector: 'Food retail',
          figure: '€185.6 bn', figureLabel: 'sales 2025', detail: 'Lidl and Kaufland; family-owned',
          note: '4.1% of GDP in size, but most sales are abroad (Lidl €140.2 bn, Kaufland €36.7 bn). Year to February 2026.',
          confidence: 'official', sourceName: 'Schwarz Group, Jun 2026',
        },
        {
          name: 'BMW', logo: bmwLogo, initials: 'BMW', color: '#1c69d4', sector: 'Cars',
          figure: '€133.5 bn', figureLabel: 'revenue 2025', detail: 'BMW, Mini, Rolls-Royce; profit €7.5 bn',
          note: 'Revenue worldwide is about 2.9% of GDP in size; profit about 0.2% of GDP.',
          confidence: 'official', sourceName: 'BMW Group, Mar 2026',
        },
        {
          name: 'Mercedes-Benz', logo: mercedesLogo, initials: 'MB', color: '#333333', sector: 'Cars',
          figure: '€132.2 bn', figureLabel: 'revenue 2025', detail: 'Adjusted operating profit €8.2 bn',
          note: 'Revenue worldwide is about 2.9% of GDP in size, down 9% on 2024.',
          confidence: 'official', sourceName: 'Mercedes-Benz Group, Feb 2026',
        },
      ],
      shareTitle: 'Their share of the economy',
      intro:
        'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
      bars: [
        {
          title: 'Who makes the business economy',
          year: '2023',
          confidence: 'official',
          source: EUROSTAT_SIZE_2023,
          note: 'Share of value added in the business economy by firm size (people employed). Micro firms have under 10.',
          segments: [
            { label: 'Large (250+)', value: 54.0, color: '#8c3b2e' },
            { label: 'Medium (50–249)', value: 15.3, color: '#c98b3a' },
            { label: 'Small (10–49)', value: 16.3, color: '#a8a27a' },
            { label: 'Micro', value: 14.4, color: '#6f7a5a' },
          ],
        },
      ],
      stats: [
        {
          label: 'Top 5 firms',
          value: '21% of GDP',
          year: '2025',
          confidence: 'computed',
          note: '(€321.9 + 186.9 + 185.6 + 133.5 + 132.2 bn) = €960 bn in worldwide sales ÷ GDP of €4,530 bn. Much is earned abroad.',
          source: DESTATIS_GDP_2025,
        },
        {
          label: 'Large firms',
          value: '54.0%',
          year: '2023',
          confidence: 'computed',
          note: 'Share of business value added made by firms with 250 or more people: €1,542 bn of €2,856 bn. The 100 largest alone make 13.9% of all firms’ value added, down from about 19% in 1980 (Monopolkommission, 2024).',
          source: EUROSTAT_SIZE_2023,
        },
      ],
    },
  ];
