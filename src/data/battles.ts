/**
 * God mode great battles (Military tab): fights that changed who ruled what. Each pin carries a small
 * ledger in the manner of a Wikipedia battle box: the two sides, their leaders, strength and losses.
 * Figures from each battle's English Wikipedia infobox (read Dec 2026); ancient numbers are the
 * sources' or historians' estimates, given as the article gives them.
 */

import type { Landmark } from './landmarks';

export interface BattleSide {
  who: string;
  leaders: string;
  strength: string;
  losses: string;
}

export interface BattleLedger {
  war: string;
  result: string;
  /** The side that won, if one did */
  won?: 0 | 1;
  sides: [BattleSide, BattleSide];
}

type Battle = Omit<Landmark, 'kind' | 'since'> & { year: string; battle: BattleLedger };

const side = (who: string, leaders: string, strength: string, losses: string): BattleSide => ({ who, leaders, strength, losses });

const LIST: Battle[] = [
  // ── Ancient world ──
  {
    name: 'Kadesh', at: [36.51, 34.57], where: 'Near Homs, Syria', year: '1274 BC', dates: '1274 BC', tier: 2, wiki: 'Battle of Kadesh',
    note: 'The largest chariot battle ever fought. Neither side won, and years later the two empires signed the oldest peace treaty whose text survives.',
    battle: { war: 'Egyptian–Hittite wars', result: 'Inconclusive', sides: [
      side('Egypt', 'Ramesses II', '16,000 infantry, 2,000 chariots', 'Unknown, heavy'),
      side('Hittite Empire', 'Muwatalli II', '15,000–40,000 infantry, 2,500 chariots', 'Unknown, about 2,000 chariots'),
    ] },
  },
  {
    name: 'Marathon', at: [23.978, 38.118], where: 'Marathon, Greece', year: '490 BC', dates: 'September 490 BC', tier: 1, wiki: 'Battle of Marathon',
    note: 'Athens threw back the first Persian invasion of Greece. The run to carry the news to Athens gave the marathon race its name.',
    battle: { war: 'Greco-Persian Wars', result: 'Athenian victory', won: 0, sides: [
      side('Athens and Plataea', 'Miltiades, Callimachus', '10,000–11,000', '192 dead (Herodotus)'),
      side('Persian Empire', 'Datis, Artaphernes', '25,000 infantry, 1,000 cavalry (modern estimate)', '6,400 dead (Herodotus)'),
    ] },
  },
  {
    name: 'Thermopylae', at: [22.537, 38.796], where: 'Central Greece', year: '480 BC', dates: 'Summer 480 BC', tier: 2, wiki: 'Battle of Thermopylae',
    note: 'Leonidas, his 300 Spartans and their allies held a narrow pass for three days against the Persian army. They lost, but it became the model of a last stand.',
    battle: { war: 'Greco-Persian Wars', result: 'Persian victory', won: 1, sides: [
      side('Greek city-states', 'Leonidas I of Sparta', '7,700', '4,000 (Herodotus)'),
      side('Persian Empire', 'Xerxes I', '40,000–300,000 in the whole army', '20,000 (Herodotus)'),
    ] },
  },
  {
    name: 'Salamis', at: [23.567, 37.951], where: 'Strait of Salamis, Greece', year: '480 BC', dates: 'September 480 BC', tier: 2, wiki: 'Battle of Salamis',
    note: 'Themistocles lured the Persian fleet into a narrow strait and broke it there. Xerxes went home, and Athens became the sea power of Greece.',
    battle: { war: 'Greco-Persian Wars', result: 'Greek victory', won: 0, sides: [
      side('Greek city-states', 'Themistocles, Eurybiades', '371–378 ships', '40 ships'),
      side('Persian Empire', 'Xerxes I, Artemisia I', '400–800 ships (modern estimate)', '300 ships'),
    ] },
  },
  {
    name: 'Gaugamela', at: [43.44, 36.56], where: 'Near Erbil, Iraq', year: '331 BC', dates: '1 October 331 BC', tier: 1, wiki: 'Battle of Gaugamela',
    note: 'Alexander broke the last great army of Persia. Darius fled and was murdered, and Persia, Egypt and Mesopotamia passed to Greek kings.',
    battle: { war: 'wars of Alexander the Great', result: 'Macedonian victory', won: 0, sides: [
      side('Macedon and Greek allies', 'Alexander the Great, Parmenion', '47,000', '1,100–1,500'),
      side('Persian Empire', 'Darius III, Bessus', '50,000–250,000 (modern estimate)', '40,000–90,000'),
    ] },
  },
  {
    name: 'Cannae', at: [16.133, 41.306], where: 'Apulia, Italy', year: '216 BC', dates: '2 August 216 BC', tier: 1, wiki: 'Battle of Cannae',
    note: 'Hannibal surrounded and destroyed a Roman army nearly twice his size, one of the bloodiest days of war ever. Generals still study it, yet Rome refused to make peace and won the war.',
    battle: { war: 'Second Punic War', result: 'Carthaginian victory', won: 1, sides: [
      side('Roman Republic', 'Varro, Aemilius Paullus', '86,400', '67,500–80,000'),
      side('Carthage', 'Hannibal', '50,000', '5,700–8,000'),
    ] },
  },
  {
    name: 'Zama', at: [9.449, 36.299], where: 'Near Siliana, Tunisia', year: '202 BC', dates: '202 BC', tier: 2, wiki: 'Battle of Zama',
    note: 'Scipio beat Hannibal in Africa and ended the Second Punic War. Rome became master of the western Mediterranean.',
    battle: { war: 'Second Punic War', result: 'Roman victory', won: 0, sides: [
      side('Rome', 'Scipio Africanus', '29,000–30,000', 'At least 1,500 killed'),
      side('Carthage', 'Hannibal', '40,000–50,000', '20,000 killed, 20,000 captured'),
    ] },
  },
  {
    name: 'Alesia', at: [4.5, 47.537], where: 'Alise-Sainte-Reine, France', year: '52 BC', dates: 'September 52 BC', tier: 2, wiki: 'Battle of Alesia',
    note: 'Caesar walled in Vercingetorix and fought off a relief army on the outside at the same time. All Gaul became Roman, and Caesar rose to rule Rome.',
    battle: { war: 'Gallic Wars', result: 'Roman victory', won: 0, sides: [
      side('Roman Republic', 'Julius Caesar, Mark Antony', '60,000–75,000', '12,800 killed and wounded'),
      side('Gauls', 'Vercingetorix', '70,000–180,000 (modern estimate)', 'Caesar claimed 250,000 killed, 40,000 captured'),
    ] },
  },
  {
    name: 'Actium', at: [20.725, 38.925], where: 'Off Preveza, Greece', year: '31 BC', dates: '2 September 31 BC', tier: 2, wiki: 'Battle of Actium',
    note: 'Octavian beat Antony and Cleopatra at sea. Egypt fell to Rome, and Octavian became Augustus, the first Roman emperor.',
    battle: { war: 'final war of the Roman Republic', result: 'Octavian’s victory', won: 0, sides: [
      side('Octavian', 'Octavian, Agrippa', '250–400 galleys', 'About 2,500 killed'),
      side('Antony and Ptolemaic Egypt', 'Mark Antony, Cleopatra', '250–500 galleys', '5,000+ killed, 250 ships'),
    ] },
  },
  {
    name: 'Teutoburg Forest', at: [8.129, 52.408], where: 'Kalkriese, Lower Saxony, Germany', year: '9 AD', dates: 'September 9 AD', tier: 1, wiki: 'Battle of the Teutoburg Forest',
    note: 'Arminius led three Roman legions into an ambush in the forest and wiped them out. Rome gave up conquering Germany, and the Rhine stayed the line between Latin and Germanic Europe.',
    battle: { war: 'Roman–Germanic wars', result: 'Germanic victory', won: 0, sides: [
      side('Germanic tribes', 'Arminius', '18,000–30,000', 'Unknown'),
      side('Roman Empire', 'Publius Quinctilius Varus', 'Three legions and auxiliaries', '16,000–20,000 killed'),
    ] },
  },
  {
    name: 'Red Cliffs', at: [113.62, 29.87], where: 'Yangtze River, Hubei, China', year: '208', dates: 'Winter 208', tier: 1, wiki: 'Battle of Red Cliffs',
    note: 'A fire attack burned the warlord Cao Cao’s fleet. China stayed split into the Three Kingdoms for sixty years, an age still retold in novels, films and games.',
    battle: { war: 'end of the Han dynasty', result: 'Sun–Liu alliance victory', won: 0, sides: [
      side('Sun Quan and Liu Bei', 'Zhou Yu, Liu Bei', '50,000', 'Unknown'),
      side('Cao Cao', 'Cao Cao', '220,000–240,000 (Zhou Yu’s estimate)', 'Heavy'),
    ] },
  },
  {
    name: 'Adrianople', at: [26.5, 41.81], where: 'Edirne, Turkey', year: '378', dates: '9 August 378', tier: 2, wiki: 'Battle of Adrianople',
    note: 'The Goths killed Emperor Valens and two-thirds of his army. Barbarian peoples settled inside the empire for good, a first step to the fall of the West.',
    battle: { war: 'Gothic War', result: 'Gothic victory', won: 0, sides: [
      side('Goths and Alans', 'Fritigern', '12,000–20,000', 'Unknown'),
      side('Eastern Roman Empire', 'Emperor Valens', '15,000–30,000', '10,000–20,000, Valens among them'),
    ] },
  },
  {
    name: 'Catalaunian Plains', at: [4.5, 49.0], where: 'Champagne, France', year: '451', dates: '20 June 451', tier: 2, wiki: 'Battle of the Catalaunian Plains',
    note: 'Rome and the Visigoths stopped Attila’s Huns in Gaul. Attila turned back, the Visigoth king fell, and it was one of the last great victories of the Western Roman Empire.',
    battle: { war: 'Hunnic invasion of Gaul', result: 'Inconclusive, Attila withdrew', sides: [
      side('Western Rome and Visigoths', 'Flavius Aetius, Theodoric I', 'Unknown', 'Unknown, King Theodoric killed'),
      side('Huns and allies', 'Attila', 'Unknown', 'Unknown'),
    ] },
  },
  // ── Middle Ages ──
  {
    name: 'Tours', at: [0.541, 46.781], where: 'Between Tours and Poitiers, France', year: '732', dates: '10 October 732', tier: 1, wiki: 'Battle of Tours',
    note: 'Charles Martel stopped an Arab army raiding north from Spain. It made his family the rulers of the Franks; his grandson was Charlemagne.',
    battle: { war: 'Umayyad invasion of Gaul', result: 'Frankish victory', won: 0, sides: [
      side('Franks and Aquitaine', 'Charles Martel, Odo the Great', '15,000–30,000', 'Unknown'),
      side('Umayyad Caliphate', 'Abd al-Rahman al-Ghafiqi', '20,000–30,000', 'Unknown, their commander killed'),
    ] },
  },
  {
    name: 'Talas', at: [72.23, 42.53], where: 'Talas River, Kyrgyzstan', year: '751', dates: 'Summer 751', tier: 2, wiki: 'Battle of Talas',
    note: 'Arab armies beat Tang China in Central Asia, which turned to Islam in the centuries after. Legend says Chinese prisoners brought papermaking to the Muslim world.',
    battle: { war: 'Muslim conquest of Transoxiana', result: 'Abbasid victory', won: 0, sides: [
      side('Abbasid Caliphate', 'Ziyad ibn Salih', '30,000 (modern estimate)', 'Unknown'),
      side('Tang China', 'Gao Xianzhi', '10,000–20,000, plus Karluk allies', '20,000–30,000 killed (Chinese sources)'),
    ] },
  },
  {
    name: 'Hastings', at: [0.487, 50.912], where: 'Battle, East Sussex, England', year: '1066', dates: '14 October 1066', tier: 1, wiki: 'Battle of Hastings',
    note: 'William of Normandy killed King Harold and took England. French became the tongue of its rulers, and thousands of French words entered English.',
    battle: { war: 'Norman Conquest', result: 'Norman victory', won: 0, sides: [
      side('Normandy', 'William the Conqueror', '7,000–12,000', 'Unknown'),
      side('England', 'Harold Godwinson', '5,000–13,000', 'Unknown, King Harold killed'),
    ] },
  },
  {
    name: 'Manzikert', at: [42.59, 39.1], where: 'Malazgirt, Turkey', year: '1071', dates: '26 August 1071', tier: 2, wiki: 'Battle of Manzikert',
    note: 'The Seljuk Turks captured the Byzantine emperor. Anatolia, today’s Turkey, opened to Turkish settlers, and Byzantium’s call for help led to the Crusades.',
    battle: { war: 'Byzantine–Seljuk wars', result: 'Seljuk victory', won: 1, sides: [
      side('Byzantine Empire', 'Emperor Romanos IV', '40,000', '2,000–8,000 killed, 4,000 captured'),
      side('Seljuk Empire', 'Alp Arslan', '35,000–50,000', 'Unknown'),
    ] },
  },
  {
    name: 'Hattin', at: [35.444, 32.804], where: 'Near Tiberias, Israel', year: '1187', dates: '3–4 July 1187', tier: 2, wiki: 'Battle of Hattin',
    note: 'Saladin trapped the crusader army on a dry hill above Lake Tiberias. Jerusalem fell to him three months later, and Europe launched the Third Crusade.',
    battle: { war: 'Crusades', result: 'Ayyubid victory', won: 1, sides: [
      side('Kingdom of Jerusalem', 'Guy of Lusignan', '18,000–20,000', 'Most of the army'),
      side('Ayyubid Sultanate', 'Saladin', '20,000–40,000', 'Light'),
    ] },
  },
  {
    name: 'Las Navas de Tolosa', at: [-3.54, 38.34], where: 'Santa Elena, Jaén, Spain', year: '1212', dates: '16 July 1212', tier: 2, wiki: 'Battle of Las Navas de Tolosa',
    note: 'The Christian kings of Iberia broke the Almohad Caliphate. Within forty years nearly all of Muslim Spain had fallen, save Granada.',
    battle: { war: 'Reconquista', result: 'Christian victory', won: 0, sides: [
      side('Castile, Aragon, Navarre, Portugal', 'Alfonso VIII, Peter II, Sancho VII', '12,000–14,000', 'About 2,000'),
      side('Almohad Caliphate', 'Muhammad al-Nasir', '22,000–30,000', 'About 20,000'),
    ] },
  },
  {
    name: 'Ain Jalut', at: [35.357, 32.551], where: 'Jezreel Valley, Israel', year: '1260', dates: '3 September 1260', tier: 1, wiki: 'Battle of Ain Jalut',
    note: 'The first time the Mongols were beaten in open battle and did not come back to avenge it. Egypt, Mecca and the Muslim heartlands were spared.',
    battle: { war: 'Mongol invasions of the Levant', result: 'Mamluk victory', won: 0, sides: [
      side('Mamluk Sultanate', 'Qutuz, Baybars', '15,000–20,000', 'Unknown'),
      side('Mongol Ilkhanate', 'Kitbuqa', '10,000–20,000', 'Heavy, Kitbuqa killed'),
    ] },
  },
  {
    name: 'Aljubarrota', at: [-8.844, 39.639], where: 'Porto de Mós, Portugal', year: '1385', dates: '14 August 1385', tier: 1, wiki: 'Battle of Aljubarrota',
    note: 'A small Portuguese army with English archers beat Castile and kept Portugal independent. King John I founded the House of Aviz, whose princes began the Age of Discovery.',
    battle: { war: '1383–1385 crisis', result: 'Portuguese victory', won: 0, sides: [
      side('Portugal and English allies', 'John I, Nuno Álvares Pereira', '6,600', 'Fewer than 1,000'),
      side('Castile and French allies', 'John I of Castile', '31,000', '4,000–5,000, and 5,000 more in the rout'),
    ] },
  },
  {
    name: 'Grunwald', at: [20.125, 53.486], where: 'Warmia-Masuria, Poland', year: '1410', dates: '15 July 1410', tier: 2, wiki: 'Battle of Grunwald',
    note: 'One of the largest battles of medieval Europe. The Teutonic Knights never recovered, and Poland–Lithuania became the great power of eastern Europe.',
    battle: { war: 'Polish–Lithuanian–Teutonic War', result: 'Polish–Lithuanian victory', won: 0, sides: [
      side('Poland and Lithuania', 'Władysław II Jagiełło, Vytautas', '16,000–39,000', 'Unknown'),
      side('Teutonic Order', 'Ulrich von Jungingen', '11,000–27,000', 'Grand Master and 203–211 of 270 knight-brothers killed'),
    ] },
  },
  {
    name: 'Agincourt', at: [2.142, 50.464], where: 'Pas-de-Calais, France', year: '1415', dates: '25 October 1415', tier: 2, wiki: 'Battle of Agincourt',
    note: 'English longbowmen cut down the French nobility in a muddy field. Henry V won the French crown for his heir, and Shakespeare made the day immortal.',
    battle: { war: 'Hundred Years’ War', result: 'English victory', won: 0, sides: [
      side('England', 'Henry V', '6,000–8,100', 'Up to 600 killed'),
      side('France', 'Charles d’Albret', '14,000–15,000', '6,000 killed, 700–2,200 captured'),
    ] },
  },
  {
    name: 'Constantinople', at: [28.935, 41.03], where: 'Istanbul, Turkey', year: '1453', dates: '6 April – 29 May 1453', tier: 1, wiki: 'Fall of Constantinople',
    note: 'Mehmed II’s giant cannons broke the walls and ended the Roman Empire after almost 1,500 years. The city became the Ottoman capital, Istanbul.',
    battle: { war: 'Byzantine–Ottoman wars', result: 'Ottoman victory', won: 0, sides: [
      side('Ottoman Empire', 'Mehmed II', '100,000', 'Heavy'),
      side('Byzantine Empire and Italians', 'Constantine XI', '8,000', 'Heavy, the emperor killed'),
    ] },
  },
  // ── Early modern ──
  {
    name: 'Tenochtitlan', at: [-99.131, 19.435], where: 'Mexico City, Mexico', year: '1521', dates: '26 May – 13 August 1521', tier: 1, wiki: 'Fall of Tenochtitlan',
    note: 'Cortés and his native allies besieged the Aztec capital on its lake until it fell. On its ruins Spain built Mexico City and the empire of New Spain.',
    battle: { war: 'Spanish conquest of the Aztec Empire', result: 'Spanish and Tlaxcalan victory', won: 0, sides: [
      side('Spain, Tlaxcala and allies', 'Hernán Cortés', '900–1,300 Spaniards and many native allies', '450–860 Spaniards, 20,000 allies'),
      side('Aztec Empire', 'Cuauhtémoc', '80,000 warriors, 400 canoes', '100,000 warriors killed; 40,000+ civilians killed or taken'),
    ] },
  },
  {
    name: 'Panipat', at: [76.973, 29.402], where: 'Haryana, India', year: '1526', dates: '21 April 1526', tier: 2, wiki: 'First Battle of Panipat',
    note: 'Babur’s cannon and horse archers beat the Sultan of Delhi, who died on the field. It founded the Mughal Empire, which ruled most of India for two centuries.',
    battle: { war: 'Mughal conquests', result: 'Mughal victory', won: 0, sides: [
      side('Babur’s Kabul', 'Babur', '12,000, 15–20 cannon', 'Unknown'),
      side('Delhi Sultanate', 'Ibrahim Lodi', '50,000–70,000, 1,000 elephants', '20,000 killed'),
    ] },
  },
  {
    name: 'Cajamarca', at: [-78.518, -7.157], where: 'Cajamarca, Peru', year: '1532', dates: '16 November 1532', tier: 2, wiki: 'Battle of Cajamarca',
    note: 'Fewer than 170 Spaniards ambushed the Inca emperor in a town square and took him. He was later killed, and the largest empire of the Americas fell.',
    battle: { war: 'Spanish conquest of the Inca Empire', result: 'Spanish victory', won: 0, sides: [
      side('Spain', 'Francisco Pizarro', '106 infantry, 62 cavalry', '1 dead'),
      side('Inca Empire', 'Atahualpa', '3,000–8,000 guards', '2,000–3,000 killed, 7,000 captured'),
    ] },
  },
  {
    name: 'Lepanto', at: [21.25, 38.25], where: 'Gulf of Patras, Greece', year: '1571', dates: '7 October 1571', tier: 1, wiki: 'Battle of Lepanto',
    note: 'The last great battle of oared galleys ended the legend of Ottoman might at sea. Cervantes, author of Don Quixote, lost the use of his left hand there.',
    battle: { war: 'Ottoman–Habsburg wars', result: 'Holy League victory', won: 0, sides: [
      side('Holy League (Spain, Venice, the Pope)', 'John of Austria', '212 ships, 85,900 men', '7,500–10,000 killed, 13 galleys'),
      side('Ottoman Empire', 'Ali Pasha', '274 ships, 88,000 men', '20,000–40,000 killed, 200 galleys'),
    ] },
  },
  {
    name: 'Alcácer Quibir', at: [-5.9, 35.017], where: 'Ksar el-Kebir, Morocco', year: '1578', dates: '4 August 1578', tier: 2, wiki: 'Battle of Alcácer Quibir',
    note: 'The Battle of the Three Kings: all three died in it. Young King Sebastian left no heir, Spain took the Portuguese crown in 1580, and Portugal waited for its lost king to come back out of the mist.',
    battle: { war: 'Portuguese wars in Morocco', result: 'Moroccan victory', won: 1, sides: [
      side('Portugal and allies', 'King Sebastian', '23,000', '8,000 killed, 15,000 captured'),
      side('Saadi Morocco', 'Abd al-Malik I, Ahmad al-Mansur', '60,000–100,000', '7,000 killed (Portuguese sources)'),
    ] },
  },
  {
    name: 'Sekigahara', at: [136.462, 35.371], where: 'Gifu, Japan', year: '1600', dates: '21 October 1600', tier: 1, wiki: 'Battle of Sekigahara',
    note: 'Tokugawa Ieyasu won the fight for Japan. His family ruled as shoguns for 250 years of peace and closed borders, until 1868.',
    battle: { war: 'Sengoku period', result: 'Eastern Army victory', won: 0, sides: [
      side('Eastern Army', 'Tokugawa Ieyasu', '88,888 at the battle', '4,000–10,000 killed'),
      side('Western Army', 'Ishida Mitsunari', '81,890 at the battle', '8,000–32,000 killed'),
    ] },
  },
  {
    name: 'Vienna', at: [16.335, 48.235], where: 'Vienna, Austria', year: '1683', dates: '14 July – 12 September 1683', tier: 1, wiki: 'Battle of Vienna',
    note: 'King John Sobieski’s winged hussars charged down the hills onto the Ottoman siege camp. The Ottoman advance into Europe was over for good.',
    battle: { war: 'Great Turkish War', result: 'Christian coalition victory', won: 0, sides: [
      side('Holy Roman Empire and Poland', 'John III Sobieski', '24,700 in the city, plus the relief army', '16,500–20,000'),
      side('Ottoman Empire', 'Kara Mustafa Pasha', '170,000 at the start of the campaign', '80,000+ in the campaign'),
    ] },
  },
  {
    name: 'Poltava', at: [34.553, 49.631], where: 'Poltava, Ukraine', year: '1709', dates: '8 July 1709', tier: 2, wiki: 'Battle of Poltava',
    note: 'Peter the Great crushed the Swedish army deep in Ukraine. Sweden’s days as a great power ended, and Russia’s began.',
    battle: { war: 'Great Northern War', result: 'Russian victory', won: 0, sides: [
      side('Russia', 'Peter the Great, Menshikov', '42,660 in the battle', '4,635–5,953'),
      side('Sweden', 'Charles XII', '16,500 in the battle', '9,700–12,211'),
    ] },
  },
  {
    name: 'Plassey', at: [88.25, 23.8], where: 'West Bengal, India', year: '1757', dates: '23 June 1757', tier: 1, wiki: 'Battle of Plassey',
    note: 'Clive won over the Nawab’s own general, who kept his troops out of the fight. Bengal fell to the East India Company, and two centuries of British rule in India began.',
    battle: { war: 'Seven Years’ War', result: 'East India Company victory', won: 0, sides: [
      side('British East India Company', 'Robert Clive', '750 British, 2,100 Indian sepoys', '27 killed, 50 wounded'),
      side('Bengal and French allies', 'Siraj ud-Daulah', '35,000 infantry, 16,000–18,000 cavalry', '500 killed and wounded'),
    ] },
  },
  {
    name: 'Plains of Abraham', at: [-71.22, 46.802], where: 'Quebec City, Canada', year: '1759', dates: '13 September 1759', tier: 2, wiki: 'Battle of the Plains of Abraham',
    note: 'Both generals were mortally wounded in a fight of under an hour. Quebec fell, and France lost Canada to Britain.',
    battle: { war: 'Seven Years’ War', result: 'British victory', won: 0, sides: [
      side('Great Britain', 'James Wolfe', '4,400', '58 killed, 600 wounded'),
      side('France', 'Marquis de Montcalm', '3,400', '116 killed, 600 wounded, 350 captured'),
    ] },
  },
  {
    name: 'Saratoga', at: [-73.638, 42.999], where: 'New York, United States', year: '1777', dates: '19 September and 7 October 1777', tier: 2, wiki: 'Battles of Saratoga',
    note: 'A whole British army surrendered. The win convinced France to join the war on the American side.',
    battle: { war: 'American Revolutionary War', result: 'American victory', won: 0, sides: [
      side('United States', 'Horatio Gates, Benedict Arnold', '9,000–15,000', '90 killed, 240 wounded'),
      side('Great Britain', 'John Burgoyne', '7,200', '440 killed, 695 wounded, 6,222 captured'),
    ] },
  },
  {
    name: 'Yorktown', at: [-76.503, 37.231], where: 'Virginia, United States', year: '1781', dates: '28 September – 19 October 1781', tier: 1, wiki: 'Siege of Yorktown',
    note: 'Washington and the French trapped Cornwallis against the sea. Britain gave up the war, and the United States won its independence.',
    battle: { war: 'American Revolutionary War', result: 'American and French victory', won: 0, sides: [
      side('United States and France', 'George Washington, Rochambeau', '8,000–9,000 Americans, plus the French', '389 killed and wounded'),
      side('Great Britain', 'Charles Cornwallis', '8,000–9,000', '142–309 killed, 7,416–7,685 captured'),
    ] },
  },
  {
    name: 'Trafalgar', at: [-6.2, 36.25], where: 'Off Cape Trafalgar, Spain', year: '1805', dates: '21 October 1805', tier: 1, wiki: 'Battle of Trafalgar',
    note: 'Nelson died winning the greatest sea battle of the age. Napoleon could never invade Britain, which ruled the waves for a century.',
    battle: { war: 'Napoleonic Wars', result: 'British victory', won: 0, sides: [
      side('Britain', 'Horatio Nelson, Cuthbert Collingwood', '27 ships of the line', '458 killed, 1,208 wounded'),
      side('France and Spain', 'Pierre-Charles Villeneuve, Federico Gravina', '33 ships of the line', '4,395 killed, 2,541 wounded, 7,000–8,000 captured'),
    ] },
  },
  {
    name: 'Austerlitz', at: [16.763, 49.128], where: 'Slavkov u Brna, Czech Republic', year: '1805', dates: '2 December 1805', tier: 1, wiki: 'Battle of Austerlitz',
    note: 'The Battle of the Three Emperors, Napoleon’s masterpiece. Austria made peace, and within a year the thousand-year Holy Roman Empire was gone.',
    battle: { war: 'War of the Third Coalition', result: 'French victory', won: 0, sides: [
      side('France', 'Napoleon', '65,000–75,000', '8,569–9,288'),
      side('Russia and Austria', 'Alexander I, Mikhail Kutuzov', '73,000–89,000', '27,000–36,000, of them 12,000–20,000 captured'),
    ] },
  },
  {
    name: 'Waterloo', at: [4.412, 50.678], where: 'Waterloo, Belgium', year: '1815', dates: '18 June 1815', tier: 1, wiki: 'Battle of Waterloo',
    note: 'Wellington and Blücher ended Napoleon’s rule for good. He died in exile on Saint Helena, and Europe kept a long peace.',
    battle: { war: 'Napoleonic Wars', result: 'Coalition victory', won: 1, sides: [
      side('France', 'Napoleon, Michel Ney', '72,000–73,000', '25,000 killed or wounded, 8,000 captured'),
      side('Britain, Prussia, the Netherlands', 'Duke of Wellington, Blücher', '118,000–120,000', '24,000'),
    ] },
  },
  {
    name: 'Ayacucho', at: [-74.132, -13.043], where: 'Quinua, Peru', year: '1824', dates: '9 December 1824', tier: 1, wiki: 'Battle of Ayacucho',
    note: 'Sucre captured the last Spanish viceroy of Peru. Spain’s rule over South America was over.',
    battle: { war: 'Spanish American wars of independence', result: 'Patriot victory', won: 0, sides: [
      side('Peruvian and Gran Colombian patriots', 'Antonio José de Sucre', '5,780–8,500', '979 killed and wounded'),
      side('Spanish royalists', 'Viceroy José de la Serna', '6,906–9,310', '2,500 killed and wounded, 2,000–3,000 captured'),
    ] },
  },
  // ── Modern ──
  {
    name: 'Gettysburg', at: [-77.226, 39.811], where: 'Pennsylvania, United States', year: '1863', dates: '1–3 July 1863', tier: 1, wiki: 'Battle of Gettysburg',
    note: 'The bloodiest battle of the Civil War and Lee’s last invasion of the North. Lincoln’s Gettysburg Address, given at the new cemetery, said what the war was for.',
    battle: { war: 'American Civil War', result: 'Union victory', won: 0, sides: [
      side('Union', 'George Meade', '93,500–104,256', '23,049'),
      side('Confederacy', 'Robert E. Lee', '65,000–80,000', '23,000–28,000'),
    ] },
  },
  {
    name: 'Sedan', at: [4.946, 49.699], where: 'Ardennes, France', year: '1870', dates: '1–2 September 1870', tier: 2, wiki: 'Battle of Sedan (1870)',
    note: 'Emperor Napoleon III was captured with his whole army. France became a republic, and Germany was united as an empire four months later.',
    battle: { war: 'Franco-Prussian War', result: 'German victory', won: 0, sides: [
      side('Prussia and German states', 'Helmuth von Moltke', '200,000', '1,310 killed, 6,443 wounded'),
      side('France', 'Napoleon III, MacMahon', '120,000–130,000', '3,220 killed, 14,811 wounded, 104,000 captured'),
    ] },
  },
  {
    name: 'Adwa', at: [38.973, 14.019], where: 'Tigray, Ethiopia', year: '1896', dates: '1 March 1896', tier: 1, wiki: 'Battle of Adwa',
    note: 'Ethiopia destroyed an Italian invasion army. It stayed one of only two African states never colonised in the scramble for Africa, a pride for the whole continent.',
    battle: { war: 'First Italo-Ethiopian War', result: 'Ethiopian victory', won: 0, sides: [
      side('Ethiopia', 'Menelik II, Empress Taytu', '73,000–100,000', '3,886–7,000 killed'),
      side('Italy', 'Oreste Baratieri', '14,519–17,770', 'About 6,000 killed, 3,865 captured'),
    ] },
  },
  {
    name: 'Tsushima', at: [130.15, 34.45], where: 'Korea Strait, off Japan', year: '1905', dates: '27–28 May 1905', tier: 2, wiki: 'Battle of Tsushima',
    note: 'Japan sank a Russian fleet that had sailed halfway round the world to meet it. The first defeat of a European great power by an Asian one in modern times.',
    battle: { war: 'Russo-Japanese War', result: 'Japanese victory', won: 0, sides: [
      side('Japan', 'Tōgō Heihachirō', '4 battleships, 29 cruisers', '117 dead, 3 torpedo boats'),
      side('Russia', 'Zinovy Rozhestvensky', '11 battleships, 9 cruisers', '5,045 dead, 6,016 captured'),
    ] },
  },
  {
    name: 'Marne', at: [3.2, 48.95], where: 'East of Paris, France', year: '1914', dates: '5–12 September 1914', tier: 2, wiki: 'First Battle of the Marne',
    note: 'The French and British stopped the German army short of Paris, some troops rushed to the front in Paris taxis. Both sides dug in, and four years of trench war began.',
    battle: { war: 'First World War', result: 'Allied victory', won: 0, sides: [
      side('France and Britain', 'Joseph Joffre, John French', '1,080,000', '262,733 killed or wounded'),
      side('Germany', 'Helmuth von Moltke the Younger', '750,000–900,000', '298,000'),
    ] },
  },
  {
    name: 'Gallipoli', at: [26.278, 40.238], where: 'Gallipoli peninsula, Turkey', year: '1915', dates: '19 February 1915 – 9 January 1916', tier: 2, wiki: 'Gallipoli campaign',
    note: 'The Allies tried to force the Dardanelles and take Constantinople, and failed. It forged the national memory of Australia and New Zealand, and made Mustafa Kemal, later Atatürk, a hero.',
    battle: { war: 'First World War', result: 'Ottoman victory', won: 1, sides: [
      side('British Empire and France', 'Ian Hamilton', '489,000–550,000', '252,000–300,000, of them 43,000–61,398 dead'),
      side('Ottoman Empire and Germany', 'Enver Pasha, Mustafa Kemal', '250,000–315,500', '255,268–289,160, of them 56,938–87,000 dead'),
    ] },
  },
  {
    name: 'Verdun', at: [5.422, 49.208], where: 'Meuse, France', year: '1916', dates: '21 February – 18 December 1916', tier: 2, wiki: 'Battle of Verdun',
    note: 'The longest battle of the First World War: ten months of shellfire for a few kilometres of mud. “They shall not pass” became France’s cry.',
    battle: { war: 'First World War', result: 'French victory', won: 1, sides: [
      side('Germany', 'Erich von Falkenhayn', 'About 50 divisions', '336,000–355,000'),
      side('France', 'Philippe Pétain, Robert Nivelle', '75 divisions', '379,000–400,000'),
    ] },
  },
  {
    name: 'Somme', at: [2.698, 50.016], where: 'Picardy, France', year: '1916', dates: '1 July – 18 November 1916', tier: 2, wiki: 'Battle of the Somme',
    note: 'On its first day the British army suffered 57,470 casualties, the worst day in its history. Tanks went into battle here for the first time.',
    battle: { war: 'First World War', result: 'Inconclusive', sides: [
      side('Britain and France', 'Douglas Haig, Ferdinand Foch', '24 divisions on the first day', 'About 620,000'),
      side('Germany', 'Fritz von Below', '10½ divisions on the first day', '237,159–600,000, by whose count'),
    ] },
  },
  {
    name: 'Midway', at: [-177.37, 28.21], where: 'Midway Atoll, Pacific Ocean', year: '1942', dates: '4–7 June 1942', tier: 1, wiki: 'Battle of Midway',
    note: 'Code-breakers told the Americans where Japan would strike. Japan lost four carriers in a day, and the war in the Pacific turned.',
    battle: { war: 'Second World War', result: 'American victory', won: 0, sides: [
      side('United States', 'Chester Nimitz, Raymond Spruance', '3 carriers', '1 carrier, 1 destroyer'),
      side('Japan', 'Isoroku Yamamoto, Chūichi Nagumo', '4 carriers, 2 battleships', '4 carriers, 1 heavy cruiser'),
    ] },
  },
  {
    name: 'Stalingrad', at: [44.517, 48.7], where: 'Volgograd, Russia', year: '1942', dates: '17 July 1942 – 2 February 1943', tier: 1, wiki: 'Battle of Stalingrad',
    note: 'Among the deadliest battles in history, fought house by house. A whole German army surrendered, and the Red Army began its long march to Berlin.',
    battle: { war: 'Second World War', result: 'Soviet victory', won: 1, sides: [
      side('Germany and allies', 'Friedrich Paulus', '270,000 at the start', '800,000–1,500,000'),
      side('Soviet Union', 'Vasily Chuikov, Georgy Zhukov', '187,000 at the start', '1,129,619'),
    ] },
  },
  {
    name: 'El Alamein', at: [28.943, 30.841], where: 'Matrouh, Egypt', year: '1942', dates: '23 October – 4 November 1942', tier: 2, wiki: 'Second Battle of El Alamein',
    note: 'Montgomery beat Rommel in the Egyptian desert. Churchill said: “Before Alamein we never had a victory. After Alamein we never had a defeat.”',
    battle: { war: 'Second World War', result: 'Allied victory', won: 0, sides: [
      side('British Empire and allies', 'Bernard Montgomery', '195,000, 1,029 tanks', '13,560'),
      side('Germany and Italy', 'Erwin Rommel', '116,000, 547 tanks', '41,800–73,000'),
    ] },
  },
  {
    name: 'Kursk', at: [36.1, 51.7], where: 'Kursk, Russia', year: '1943', dates: '5 July – 23 August 1943', tier: 2, wiki: 'Battle of Kursk',
    note: 'The largest tank battle in history. Germany’s last great offensive in the east failed, and the Red Army kept the upper hand to the end.',
    battle: { war: 'Second World War', result: 'Soviet victory', won: 1, sides: [
      side('Germany', 'Erich von Manstein, Günther von Kluge', '780,900, 2,928 tanks', '54,182 in the German attack'),
      side('Soviet Union', 'Georgy Zhukov, Konstantin Rokossovsky', '1,910,361, 5,128 tanks', '177,847 in the German attack'),
    ] },
  },
  {
    name: 'D-Day', at: [-0.6, 49.34], where: 'Normandy, France', year: '1944', dates: '6 June 1944', tier: 1, wiki: 'Normandy landings',
    note: 'The largest seaborne invasion in history. The Allies opened a second front in the west, and Paris was free within three months.',
    battle: { war: 'Second World War', result: 'Allied victory', won: 0, sides: [
      side('Allies', 'Dwight Eisenhower, Bernard Montgomery', '156,115 landed, 5,000 ships', '10,000+, of them 4,414 killed'),
      side('Germany', 'Erwin Rommel, Gerd von Rundstedt', '50,350+', '4,000–9,000'),
    ] },
  },
  {
    name: 'Berlin', at: [13.38, 52.52], where: 'Berlin, Germany', year: '1945', dates: '16 April – 2 May 1945', tier: 1, wiki: 'Battle of Berlin',
    note: 'The Red Army stormed Hitler’s capital. Hitler killed himself on 30 April, and Germany surrendered within a week of the city’s fall.',
    battle: { war: 'Second World War', result: 'Soviet victory', won: 0, sides: [
      side('Soviet Union and Poland', 'Georgy Zhukov, Ivan Konev', '2,300,000', '361,367, of them 81,116 dead or missing'),
      side('Germany', 'Gotthard Heinrici, Helmuth Weidling', '766,750', '92,000–100,000 dead, 480,000 captured'),
    ] },
  },
  {
    name: 'Dien Bien Phu', at: [103.016, 21.387], where: 'Điện Biên, Vietnam', year: '1954', dates: '13 March – 7 May 1954', tier: 1, wiki: 'Battle of Dien Bien Phu',
    note: 'Giáp’s men hauled guns up the hills by hand and besieged a French fortress in the valley until it fell. France left Indochina, and Vietnam was split in two.',
    battle: { war: 'First Indochina War', result: 'Viet Minh victory', won: 0, sides: [
      side('Viet Minh', 'Võ Nguyên Giáp', '49,500 combat troops', '8,000 dead, 15,000 wounded (Western estimate)'),
      side('France', 'Christian de Castries', '10,800', '1,142–2,293 killed, most of the rest captured'),
    ] },
  },
];

export const BATTLES: Landmark[] = LIST.map(({ year, ...b }) => ({ ...b, kind: 'battle', since: year }));
