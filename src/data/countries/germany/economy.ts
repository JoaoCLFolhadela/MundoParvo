import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';
// Company logos from Wikimedia Commons, shown to identify each firm
import volkswagenLogo from './logos/volkswagen.svg';
import allianzLogo from './logos/allianz.svg';
import bmwLogo from './logos/bmw.svg';
import mercedesLogo from './logos/mercedes-benz.svg';

const DESTATIS_GDP_2025: Source = {
  name: 'Destatis (Aug 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/08/PD26_303_811.html',
};

const FITCH_2026: Source = {
  name: 'Fitch via German Finance Agency (Nov 2026)',
  url: 'https://www.deutsche-finanzagentur.de/fileadmin/user_upload/Finanzagentur/pdf/ratingberichte/20261113_Fitch_Ratings.pdf',
};


const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, business economy by firm size, 2024',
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

export const economy: StatSection[] = [
    {
      title: 'Treasury',
      stats: [
        { ...shared['GDP'], note: '€4,529.7 billion at current prices, up 3.3% on 2024 (after the summer 2026 revision).' },
        shared['GDP per capita'],
        { ...shared['GDP growth'], note: 'First growth after two weak years.' },
        shared['Unemployment'],
        { ...shared['Inflation'], note: 'Yearly average of the national consumer price index.' },
        { ...shared['Exports'], note: 'Goods and services. Goods make up most of it.' },
        shared['Public debt'],
        { ...shared['Budget balance'], note: 'A deficit of €132.1 bn.' },
        {
          label: 'Credit rating',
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
      title: 'Spending',
      stats: [
        shared['Military spending'],
        shared['Education spending'],
        shared['Health spending'],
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
        { ...shared['Power produced'], note: 'Electricity generated in Germany.' },
        { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
        { ...shared['Renewable electricity'], note: 'Share of electricity generated.' },
        { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
        shared['CO2 per capita'],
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
        shared['Power imports'],
      ],
      bars: [
        { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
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
          year: '2024',
          confidence: 'official',
          source: EUROSTAT_SIZE_2024,
          note: 'Share of value added in the business economy by firm size (people employed). Micro firms have under 10.',
          segments: [
            { label: 'Large (250+)', value: 53.8, color: '#8c3b2e' },
            { label: 'Medium (50–249)', value: 15.2, color: '#c98b3a' },
            { label: 'Small (10–49)', value: 16.4, color: '#a8a27a' },
            { label: 'Micro', value: 14.7, color: '#6f7a5a' },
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
          value: '53.8%',
          year: '2024',
          confidence: 'computed',
          note: 'Share of business value added made by firms with 250 or more people: €1,556 bn of €2,894 bn. The 100 largest alone make 13.9% of all firms’ value added, down from about 19% in 1980 (Monopolkommission, 2024).',
          source: EUROSTAT_SIZE_2024,
        },
      ],
    },
  ];
