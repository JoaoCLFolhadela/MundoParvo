import type { Geography, Source } from '../../types';

const DESTATIS_LAND: Source = {
  name: 'Destatis, land use (31 Dec 2025)',
  url: 'https://destatis.de/EN/Themes/Economic-Sectors-Enterprises/Agriculture-Forestry-Fisheries/Land-Use/Tables/areas-new.html',
};

const FACTBOOK: Source = {
  name: 'CIA World Factbook, via IndexMundi',
  url: 'https://www.indexmundi.com/Germany/geography_profile.html',
};

const DE_NEIGHBOURS: Source = {
  name: 'deutschland.de: Germany’s nine neighbours',
  url: 'https://www.deutschland.de/en/topic/politics/germany-nine-neighbours-facts',
};

const RIVERS: Source = {
  name: 'kurz-mal-weg.de: Germany’s ten longest rivers',
  url: 'https://www.kurz-mal-weg.de/reisemagazin/reiseziele/zum-internationalen-tag-der-fluesse-die-zehn-laengsten-fliessgewaesser-deutschlands',
};

const DWD_2025: Source = {
  name: 'DWD, Germany weather in 2025, via wetterdienst.de',
  url: 'https://www.wetterdienst.de/Deutschlandwetter/Thema_des_Tages/6430/deutschlandwetter-im-jahr-2025',
};

const RECORD_2026: Source = {
  name: 'ZDFheute (Jul 2026): heat records of 2026',
  url: 'https://www.zdfheute.de/wissen/wetter-hitze-temperatur-rekord-deutschland-100.html',
};

const RECORD_LOW: Source = {
  name: 'wetterdienst.de, German temperature records',
  url: 'https://www.wetterdienst.de/Klima/Wetterrekorde/Deutschland/Temperatur/Min',
};

const BPB_FLOOD: Source = {
  name: 'Bundeszentrale für politische Bildung: the 2021 Ahr flood',
  url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/522893/nach-der-flut-an-der-ahr-2021/',
};

const KOPPEN: Source = {
  name: 'Climate-Data.org, Germany',
  url: 'https://en.climate-data.org/europe/germany-232/',
};

const BWI_2022: Source = {
  name: 'Thünen Institute, National Forest Inventory 2022 (Oct 2024)',
  url: 'https://thuenen.de/media/ti/Newsroom/Presse/Pressemitteilungen/2024/2024-10-08_Bundeswaldinventur_2022/2024-10-08_PM_BWI.pdf',
};

const BMUV_NATURA: Source = {
  name: 'Federal Environment Ministry: Natura 2000',
  url: 'https://www.bundesumweltministerium.de/themen/naturschutz-artenvielfalt/naturschutz-biologische-vielfalt/gebietsschutz-und-vernetzung/natura-2000',
};

const UBA_PROTECTED: Source = {
  name: 'Umweltbundesamt, indicator BD-R-3 (area protection)',
  url: 'https://www.umweltbundesamt.de/node/109991',
};

const DESTATIS_POWER: Source = {
  name: 'Destatis / AGEB, gross electricity generation (Oct 2026)',
  url: 'https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Energie/Erzeugung/Tabellen/bruttostromerzeugung.html',
};

const ISE_2025: Source = {
  name: 'Fraunhofer ISE, public electricity generation 2025',
  url: 'https://www.ise.fraunhofer.de/de/presse-und-medien/presseinformationen/2026/oeffentliche-stromerzeugung-2025-wind-und-solar-erstmals-als-doppelspitze.html',
};

const BERLIN_9120: Source = {
  name: 'DWD climate normals 1991–2020, Berlin-Tempelhof, via WetterKontor',
  url: 'https://www.wetterkontor.de/de/klima/klima2.asp?land=de&stat=10384',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'The heart of Central Europe: from the North Sea and Baltic dunes to the Alps, with more neighbours than any other EU country.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '357,683 km²',
          year: '2025',
          confidence: 'official',
          note: 'Land register area at 31 December 2025, including inland waters (8,246 km²).',
          source: DESTATIS_LAND,
        },
        {
          label: 'Neighbours',
          value: '9 countries',
          confidence: 'official',
          note: 'Denmark, Poland, Czechia, Austria, Switzerland, France, Luxembourg, Belgium and the Netherlands. Only Switzerland is outside the EU.',
          source: DE_NEIGHBOURS,
        },
        {
          label: 'Land border',
          value: '3,694 km',
          confidence: 'estimate',
          note: 'Longest with Austria (801 km) and Czechia (704 km) in the Factbook; other sources give about 3,750 km and make Czechia the longest.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '2,389 km',
          confidence: 'estimate',
          note: 'North Sea and Baltic Sea, including islands. Measured lengths vary a lot with method.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '2,962 m',
          confidence: 'estimate',
          note: 'Zugspitze, Wetterstein range on the Austrian border (the Factbook rounds to 2,963 m).',
          source: {
            name: 'Wikipedia: List of mountains in Germany',
            url: 'https://en.wikipedia.org/wiki/List_of_mountains_in_Germany',
          },
        },
        {
          label: 'Lowest point',
          value: '−3.5 m',
          confidence: 'estimate',
          note: 'Neuendorf bei Wilster, reclaimed marshland in Schleswig-Holstein.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Rhine, 865 km',
          confidence: 'estimate',
          note: 'Length within Germany; about 1,230 km in total, from the Swiss Alps to the North Sea.',
          source: RIVERS,
        },
        {
          label: 'Elbe / Danube',
          value: '727 / 647 km',
          confidence: 'estimate',
          note: 'Lengths within Germany. The Danube rises in the Black Forest and runs over 2,800 km to the Black Sea.',
          source: RIVERS,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and changeable: mild and oceanic in the north-west, more continental to the east and south, alpine in the far south.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Cfb / Dfb',
          confidence: 'estimate',
          note: 'Oceanic (Cfb) in the west, e.g. Cologne and Frankfurt; humid continental (Dfb) in the east and south, e.g. Berlin and Munich.',
          source: KOPPEN,
        },
        {
          label: 'Mean temperature',
          value: '10.1 °C',
          year: '2025',
          confidence: 'official',
          note: '+0.8 °C above the 1991–2020 normal (9.3 °C), +1.9 °C above 1961–1990. Among the ten warmest years since 1881.',
          source: DWD_2025,
        },
        {
          label: 'Rainfall',
          value: '655 mm',
          year: '2025',
          confidence: 'official',
          note: 'About 17% below the 1991–2020 normal of 791 mm. Over 1,945 hours of sun, one of the five sunniest years since 1951.',
          source: DWD_2025,
        },
        {
          label: 'Record high',
          value: '41.8 °C',
          year: '2026',
          confidence: 'official',
          note: 'Möckern-Drewitz (Saxony-Anhalt), late June 2026, DWD figure after quality control. Beat the 41.2 °C of July 2019; eight stations passed the old record.',
          source: RECORD_2026,
        },
        {
          label: 'Record low',
          value: '−37.8 °C',
          year: '1929',
          confidence: 'estimate',
          note: 'Hüll (Wolnzach, Upper Bavaria), 12 February 1929.',
          source: RECORD_LOW,
        },
        {
          label: '2021 floods',
          value: '> 180 deaths',
          year: '2021',
          confidence: 'official',
          note: 'Heavy rain on 14–15 July 2021, worst in the Ahr valley; Rhineland-Palatinate and North Rhine-Westphalia. Damage put at €8.5 bn by the insurers’ association GDV.',
          source: BPB_FLOOD,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Land rises from north to south: a flat lowland plain, then a belt of wooded uplands, then the Alpine foreland and the Alps.',
      stats: [
        {
          label: 'Mean elevation',
          value: '263 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Bavarian Alps', detail: 'Germany’s only high mountains, a narrow strip along the Austrian border.' },
        { name: 'Black Forest', detail: 'Wooded granite and gneiss range in the south-west; source of the Danube.' },
        { name: 'Harz', detail: 'Northernmost upland, crowned by the Brocken, the “witches’ mountain”.' },
        { name: 'Bavarian Forest', detail: 'With Czechia’s Šumava, one of the largest forests in Central Europe.' },
        { name: 'Upper & Middle Rhine', detail: 'A rift valley, then a deep gorge of vineyards and castles.' },
        { name: 'North German Plain', detail: 'Flat glacial lowland of heath, moor, lakes and farmland.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '29.9%',
          year: '2025',
          confidence: 'official',
          note: '107,052 km² of land-register area. The National Forest Inventory 2022, which counts differently, finds 11.5 million ha, about a third of the country.',
          source: DESTATIS_LAND,
        },
        {
          label: 'Forest as carbon',
          value: 'Net source',
          year: '2017–2022',
          confidence: 'official',
          note: 'Storms, drought and bark beetles turned the forest from a carbon sink into a source. Spruce lost about 460,000 ha since 2012; pine is now the most common tree.',
          source: BWI_2022,
        },
        {
          label: 'Agricultural land',
          value: '50.1%',
          year: '2025',
          confidence: 'official',
          note: '179,295 km². Settlement and transport take another 14.3%.',
          source: DESTATIS_LAND,
        },
        {
          label: 'Natura 2000 (land)',
          value: '15.5%',
          confidence: 'official',
          note: 'Over 4,500 habitat sites and 742 bird areas, partly overlapping; about 45% of German seas are also covered.',
          source: BMUV_NATURA,
        },
        {
          label: 'Strictly protected',
          value: '4.6%',
          year: '2020',
          confidence: 'official',
          note: 'Nature reserves and national parks, 1.63 million ha; up from 3.2% in 2000.',
          source: UBA_PROTECTED,
        },
        {
          label: 'Renewable electricity',
          value: '57.2%',
          year: '2025',
          confidence: 'official',
          note: 'Share of gross generation (509.8 TWh): wind 26.3%, solar 18.1%. Fraunhofer ISE puts renewables at 55.9% of public net generation.',
          source: DESTATIS_POWER,
        },
        {
          label: 'Wind power',
          value: '132 TWh',
          year: '2025',
          confidence: 'estimate',
          note: 'Net public generation, the largest single source: about 106 TWh onshore, 26 TWh offshore. Solar (about 87 TWh) overtook lignite for the first time.',
          source: ISE_2025,
        },
        {
          label: 'Coal power',
          value: '20.3%',
          year: '2025',
          confidence: 'computed',
          note: 'Lignite 14.5% + hard coal 5.8% of gross generation. Natural gas added 17.1%.',
          source: DESTATIS_POWER,
        },
      ],
      items: [
        { name: 'Lignite', detail: 'Open-pit mines in the Rhineland, Lusatia and around Leipzig; Germany is the EU’s largest coal producer.' },
        { name: 'Hard coal', detail: 'The Ruhr’s last mine, Prosper-Haniel, closed in 2018; power plants now burn imported coal.' },
        { name: 'Wind', detail: 'Largest power source in 2025, about 132 TWh, 26 TWh of it offshore (Fraunhofer ISE).' },
        { name: 'Solar', detail: 'Output rose 21% in 2025 and overtook lignite for the first time (Fraunhofer ISE).' },
        { name: 'Potash & salt', detail: 'Large Zechstein salt deposits in Hesse, Thuringia and Lower Saxony.' },
        { name: 'Timber', detail: 'One of Europe’s largest wood reserves, now shifting from spruce to beech and oak.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Wadden Sea', detail: 'Tidal mudflats of the North Sea coast; UNESCO World Heritage shared with the Netherlands and Denmark.' },
    { name: 'Baltic coast', detail: 'Sandy beaches, lagoons and the white chalk cliffs of Rügen.' },
    { name: 'Lüneburg Heath', detail: 'Purple heather moorland grazed by Heidschnucken sheep.' },
    { name: 'Spreewald', detail: 'Maze of river channels and wet forest south-east of Berlin.' },
    { name: 'Saxon Switzerland', detail: 'Sandstone towers and gorges above the Elbe near Dresden.' },
    { name: 'Middle Rhine', detail: 'Castle-lined gorge past the Lorelei rock; UNESCO World Heritage.' },
    { name: 'Black Forest', detail: 'Dark fir woods, cuckoo clocks and the source of the Danube.' },
    { name: 'Bavarian Alps', detail: 'Zugspitze, Königssee and Germany’s last shrinking glaciers.' },
  ],
  climateNormals: {
    city: 'Berlin',
    period: '1991–2020',
    source: BERLIN_9120,
    highC: [3.6, 5.1, 9.0, 15.1, 19.6, 23.1, 25.2, 24.9, 19.9, 14.0, 8.0, 4.4],
    lowC: [-1.4, -0.8, 1.4, 5.2, 9.3, 12.8, 15.1, 14.7, 10.9, 6.6, 2.7, -0.1],
    rainMm: [47.7, 36.0, 40.5, 29.3, 52.3, 58.2, 71.7, 58.1, 46.6, 43.9, 41.7, 44.2],
  },
};
