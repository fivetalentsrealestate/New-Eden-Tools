// Mining Guide data. Mineral contents per refine batch come from CCP's static data (via EVE Ref, Dec 2026).
// Locations come from EVE University's ore, ice and gas pages, CCP news posts and the in-game Bulwark/Empire Ore notes.
// sec flags: hs = highsec, ls = lowsec, ns = nullsec, wh = wormhole space, pv = Pochven.
window.MINING = (function () {
  'use strict';
  const MAT = {
    34: ['Tritanium', 3.95], 35: ['Pyerite', 16.25], 36: ['Mexallon', 54.37], 37: ['Isogen', 202.98], 38: ['Nocxium', 745.38],
    39: ['Zydrine', 1055.05], 40: ['Megacyte', 1987.8], 11399: ['Morphite', 18166.17],
    16272: ['Heavy Water', 105.23], 16273: ['Liquid Ozone', 82.77], 16274: ['Helium Isotopes', 741.62], 16275: ['Strontium Clathrates', 4657.2],
    17887: ['Oxygen Isotopes', 613.13], 17888: ['Nitrogen Isotopes', 607.85], 17889: ['Hydrogen Isotopes', 591.2],
    16633: ['Hydrocarbons', 387.82], 16634: ['Atmospheric Gases', 166.09], 16635: ['Evaporite Deposits', 208.97], 16636: ['Silicates', 378.28],
    16637: ['Tungsten', 1448.13], 16638: ['Titanium', 614.72], 16639: ['Scandium', 450.85], 16640: ['Cobalt', 663.96],
    16641: ['Chromium', 5510.01], 16642: ['Vanadium', 3104.31], 16643: ['Cadmium', 5272.14], 16644: ['Platinum', 7385.52],
    16646: ['Mercury', 3346.95], 16647: ['Caesium', 5311.36], 16648: ['Hafnium', 8823.2], 16649: ['Technetium', 13020.39],
    16650: ['Dysprosium', 50341.77], 16651: ['Neodymium', 61413.41], 16652: ['Promethium', 51892.88], 16653: ['Thulium', 25483.72],
    97512: ['Aberrant Raspite', 402.67], 97513: ['Aberrant Polycrase', 453.54], 97514: ['Aberrant Moissanite', 380.7], 97515: ['Aberrant Kangite', 372.53]
  };
  const PRICE_ASOF = '2026-12-04';

  // [name, typeId, category, group, m3 per unit, units per refine batch, minerals [[id, qty]], sec flags, where text, crystal group]
  const R = [
    // ---- standard asteroid ore
    ['Veldspar', 1230, 'Asteroid', 'Simple', 0.1, 100, [[34, 400]], 'hs ns', 'Highsec belts in every empire (1.0–0.5). Also nullsec belts in some areas and Veldspar Prospecting Array sites in sovereign nullsec.', 'Simple'],
    ['Scordite', 1228, 'Asteroid', 'Simple', 0.15, 100, [[34, 150], [35, 110]], 'hs', 'Highsec belts (1.0–0.5).', 'Simple'],
    ['Pyroxeres', 1224, 'Asteroid', 'Simple', 0.3, 100, [[35, 90], [36, 30]], 'hs ls ns wh', 'Highsec belts 0.9–0.5 in Amarr and Caldari space; lowsec belts in Amarr and Caldari space; nullsec belts (most security classes); wormhole ore sites.', 'Simple'],
    ['Plagioclase', 18, 'Asteroid', 'Simple', 0.35, 100, [[34, 175], [36, 70]], 'hs', 'Highsec belts 0.9–0.5 in Gallente and Minmatar space, and Caldari space at 0.7 and below.', 'Simple'],
    ['Omber', 1227, 'Asteroid', 'Coherent', 0.6, 100, [[35, 90], [37, 75]], 'ls wh', 'Lowsec belts (0.4–0.1) in Gallente and Minmatar space; lowsec Omber/Dark Ochre/Gneiss anomalies; wormhole ore sites.', 'Coherent'],
    ['Kernite', 20, 'Asteroid', 'Coherent', 1.2, 100, [[36, 60], [37, 120]], 'ls ns wh', 'Lowsec belts in Amarr, Caldari and Minmatar space; nullsec belts (several security classes); wormhole ore sites.', 'Coherent'],
    ['Jaspet', 1226, 'Asteroid', 'Coherent', 2, 100, [[36, 150], [38, 50]], 'ls', 'Lowsec belts in Amarr and Gallente space; lowsec Jaspet and Hedbergite/Hemorphite/Jaspet anomalies.', 'Coherent'],
    ['Hemorphite', 1231, 'Asteroid', 'Coherent', 3, 100, [[37, 240], [38, 90]], 'ls', 'Lowsec belts at 0.2–0.1 in Amarr and Gallente space; lowsec Hedbergite/Hemorphite/Jaspet anomalies.', 'Coherent'],
    ['Hedbergite', 21, 'Asteroid', 'Coherent', 3, 100, [[35, 450], [38, 120]], 'ls', 'Lowsec belts at 0.2–0.1 in Caldari and Minmatar space; lowsec Hedbergite/Hemorphite/Jaspet anomalies.', 'Coherent'],
    ['Gneiss', 1229, 'Asteroid', 'Variegated', 5, 100, [[35, 2000], [36, 1500], [37, 800]], 'ls ns wh', 'Lowsec ore anomalies (Gneiss; Dark Ochre and Gneiss; Crokite, Dark Ochre and Gneiss); some nullsec belts; wormhole ore sites.', 'Variegated'],
    ['Dark Ochre', 1232, 'Asteroid', 'Variegated', 8, 100, [[36, 1360], [37, 1200], [38, 320]], 'ls ns', 'Lowsec ore anomalies (Dark Ochre and Gneiss; Crokite and Dark Ochre; Spodumain, Crokite and Dark Ochre); some nullsec belts.', 'Variegated'],
    ['Crokite', 1225, 'Asteroid', 'Variegated', 16, 100, [[35, 800], [36, 2000], [38, 800]], 'ls ns', 'Lowsec ore anomalies (Crokite and Dark Ochre; Spodumain, Crokite and Dark Ochre); Nullsec Border Rare Asteroids sites.', 'Variegated'],
    ['Bistot', 1223, 'Asteroid', 'Complex', 16, 100, [[35, 3200], [36, 1200], [39, 160]], 'ns wh', 'Nullsec belts at lower true security (about −0.5 and below, depending on region); drone regions; nullsec Bistot and Arkonor/Bistot anomalies; wormhole ore sites.', 'Complex'],
    ['Arkonor', 22, 'Asteroid', 'Complex', 16, 100, [[35, 3200], [36, 1200], [40, 120]], 'ns wh', 'Nullsec belts at low true security (about −0.6 and below, depending on region); drone regions; nullsec Arkonor/Bistot anomalies; wormhole ore sites.', 'Complex'],
    ['Spodumain', 19, 'Asteroid', 'Complex', 16, 100, [[34, 48000], [37, 1000], [38, 160], [39, 80], [40, 40]], 'ls pv', 'Lowsec Spodumain, Crokite and Dark Ochre Deposits; Pochven.', 'Complex'],
    ['Mercoxit', 11396, 'Asteroid', 'Mercoxit', 40, 100, [[11399, 140]], 'ns pv', 'Nullsec belts at −0.8 true security and below in some regions; all drone regions; nullsec Mercoxit deposits; Pochven home systems. Needs Deep Core Mining and a deep core miner or strip miner.', 'Mercoxit'],
    ['Bezdnacine', 52316, 'Pochven', 'Pochven', 16, 100, [[34, 40000], [37, 4800], [40, 128]], 'pv', 'Pochven only (Triglavian space), belts and ore sites.', 'Pochven'],
    ['Rakovene', 52315, 'Pochven', 'Pochven', 16, 100, [[34, 40000], [37, 3200], [39, 200]], 'pv', 'Pochven only (Triglavian space), belts and ore sites.', 'Pochven'],
    ['Talassonite', 52306, 'Pochven', 'Pochven', 16, 100, [[34, 40000], [38, 960], [40, 32]], 'pv', 'Pochven only (Triglavian space), belts and ore sites.', 'Pochven'],
    // ---- border / A0 ores
    ['Mordunium', 74521, 'Border', 'Border', 0.1, 100, [[35, 97]], 'hs ls ns', 'Lowsec Mordunium Deposits (non-Faction-Warfare systems only), highsec systems on the lowsec border (Empire Border Rare Asteroids), and Mordunium Prospecting Array sites in sovereign nullsec.', null],
    ['Ytirium', 74525, 'Border', 'Border', 0.6, 100, [[37, 240]], 'hs ns', 'Empire Border Rare Asteroids (highsec systems bordering lowsec) and Nullsec Border Rare Asteroids (nullsec bordering lowsec).', null],
    ['Eifyrium', 74529, 'Border', 'Border', 16, 100, [[39, 266]], 'hs ns wh', 'Border and Blue A0 rare asteroid sites: empire border, nullsec border, and Blue A0 star systems in nullsec and wormhole space.', null],
    ['Ducinium', 74533, 'Border', 'Border', 16, 100, [[40, 170]], 'hs ns wh', 'Border and Blue A0 rare asteroid sites: empire border, nullsec border, and Blue A0 star systems in nullsec and wormhole space.', null],
    // ---- sovereignty prospecting array ores (player sov nullsec)
    ['Griemeer', 81975, 'Prospecting', 'Sov upgrade', 0.8, 100, [[34, 250], [37, 80]], 'ns', 'Sovereign nullsec only: Griemeer sites spawned by an Isogen Prospecting Array.', null],
    ['Kylixium', 81900, 'Prospecting', 'Sov upgrade', 1.2, 100, [[34, 300], [35, 200], [36, 550]], 'ns', 'Sovereign nullsec only: Kylixium sites spawned by a Mexallon Prospecting Array.', null],
    ['Nocxite', 82016, 'Prospecting', 'Sov upgrade', 4, 100, [[34, 900], [35, 150], [38, 105]], 'ns', 'Sovereign nullsec only: Nocxite sites spawned by a Nocxium Prospecting Array.', null],
    ['Hezorime', 82163, 'Prospecting', 'Sov upgrade', 5, 100, [[34, 2000], [37, 120], [39, 60]], 'ns', 'Sovereign nullsec only: Hezorime sites spawned by a Zydrine Prospecting Array.', null],
    ['Ueganite', 82205, 'Prospecting', 'Sov upgrade', 5, 100, [[34, 800], [40, 40]], 'ns', 'Sovereign nullsec only: Ueganite sites spawned by a Megacyte Prospecting Array.', null],
    // ---- Empire ores (Cradle of War, June 2026)
    ['Raspite X-Grade', 97559, 'Empire', 'Empire', 1, 100, [[34, 1000], [35, 750], [97512, 90]], 'hs', 'Amarr highsec Bulwark systems only (star map: Bulwark Mining filter). Trade Crystalline Raspite in Mehatoor (0.7).', null],
    ['Polycrase X-Grade', 97560, 'Empire', 'Empire', 1, 100, [[34, 1000], [35, 750], [97513, 90]], 'hs', 'Caldari highsec Bulwark systems only (star map: Bulwark Mining filter). Trade Crystalline Polycrase in Onnamon (0.6).', null],
    ['Moissanite X-Grade', 97561, 'Empire', 'Empire', 1, 100, [[34, 1000], [35, 750], [97514, 90]], 'hs', 'Gallente highsec Bulwark systems only (star map: Bulwark Mining filter). Trade Crystalline Moissanite in Intaki (0.6).', null],
    ['Kangite X-Grade', 97562, 'Empire', 'Empire', 1, 100, [[34, 1000], [35, 750], [97515, 90]], 'hs', 'Minmatar highsec Bulwark systems only (star map: Bulwark Mining filter). Trade Crystalline Kangite in Amo (0.5).', null],
    // ---- moon ore
    ['Bitumens', 45492, 'Moon', 'R4 Ubiquitous', 10, 100, [[35, 6000], [36, 400], [16633, 65]], 'hs ls ns wh', 'Moons in every kind of space, including highsec and wormholes. Mined from a moon drill chunk (Athanor/Tatara) or a Metenox.', 'Ubiquitous Moon'],
    ['Coesite', 45493, 'Moon', 'R4 Ubiquitous', 10, 100, [[35, 2000], [36, 400], [16636, 65]], 'hs ls ns wh', 'Moons in every kind of space, including highsec and wormholes.', 'Ubiquitous Moon'],
    ['Sylvite', 45491, 'Moon', 'R4 Ubiquitous', 10, 100, [[35, 4000], [36, 400], [16635, 65]], 'hs ls ns wh', 'Moons in every kind of space, including highsec and wormholes.', 'Ubiquitous Moon'],
    ['Zeolites', 45490, 'Moon', 'R4 Ubiquitous', 10, 100, [[35, 8000], [36, 400], [16634, 65]], 'hs ls ns wh', 'Moons in every kind of space, including highsec and wormholes.', 'Ubiquitous Moon'],
    ['Cobaltite', 45494, 'Moon', 'R8 Common', 10, 100, [[16640, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Common Moon'],
    ['Euxenite', 45495, 'Moon', 'R8 Common', 10, 100, [[16639, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Common Moon'],
    ['Scheelite', 45497, 'Moon', 'R8 Common', 10, 100, [[16637, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Common Moon'],
    ['Titanite', 45496, 'Moon', 'R8 Common', 10, 100, [[16638, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Common Moon'],
    ['Chromite', 45501, 'Moon', 'R16 Uncommon', 10, 100, [[16633, 10], [16641, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Uncommon Moon'],
    ['Otavite', 45498, 'Moon', 'R16 Uncommon', 10, 100, [[16634, 10], [16643, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Uncommon Moon'],
    ['Sperrylite', 45499, 'Moon', 'R16 Uncommon', 10, 100, [[16635, 10], [16644, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Uncommon Moon'],
    ['Vanadinite', 45500, 'Moon', 'R16 Uncommon', 10, 100, [[16636, 10], [16642, 40]], 'ls ns', 'Lowsec and nullsec moons.', 'Uncommon Moon'],
    ['Carnotite', 45502, 'Moon', 'R32 Rare', 10, 100, [[16634, 15], [16640, 10], [16649, 50]], 'ls ns', 'Lowsec and nullsec moons.', 'Rare Moon'],
    ['Cinnabar', 45506, 'Moon', 'R32 Rare', 10, 100, [[16635, 15], [16637, 10], [16646, 50]], 'ls ns', 'Lowsec and nullsec moons.', 'Rare Moon'],
    ['Pollucite', 45504, 'Moon', 'R32 Rare', 10, 100, [[16633, 15], [16639, 10], [16647, 50]], 'ls ns', 'Lowsec and nullsec moons.', 'Rare Moon'],
    ['Zircon', 45503, 'Moon', 'R32 Rare', 10, 100, [[16636, 15], [16638, 10], [16648, 50]], 'ls ns', 'Lowsec and nullsec moons.', 'Rare Moon'],
    ['Loparite', 45512, 'Moon', 'R64 Exceptional', 10, 100, [[16633, 20], [16639, 20], [16644, 10], [16652, 22]], 'ls ns', 'Lowsec and nullsec moons (rarest tier).', 'Exceptional Moon'],
    ['Monazite', 45511, 'Moon', 'R64 Exceptional', 10, 100, [[16635, 20], [16637, 20], [16641, 10], [16651, 22]], 'ls ns', 'Lowsec and nullsec moons (rarest tier).', 'Exceptional Moon'],
    ['Xenotime', 45510, 'Moon', 'R64 Exceptional', 10, 100, [[16634, 20], [16640, 20], [16642, 10], [16650, 22]], 'ls ns', 'Lowsec and nullsec moons (rarest tier).', 'Exceptional Moon'],
    ['Ytterbite', 45513, 'Moon', 'R64 Exceptional', 10, 100, [[16636, 20], [16638, 20], [16643, 10], [16653, 22]], 'ls ns', 'Lowsec and nullsec moons (rarest tier).', 'Exceptional Moon'],
    // ---- ice (1 block = 1,000 m³; refines 1 block at a time)
    ['Clear Icicle', 16262, 'Ice', 'Faction ice', 1000, 1, [[16272, 69], [16273, 35], [16274, 414], [16275, 1]], 'hs ls ns', 'Ice belts in Amarr space at any security, in the systems that have ice. Helium Isotopes (Amarr jump fuel).', null],
    ['White Glaze', 16265, 'Ice', 'Faction ice', 1000, 1, [[16272, 69], [16273, 35], [16275, 1], [17888, 414]], 'hs ls ns', 'Ice belts in Caldari space at any security, in the systems that have ice. Nitrogen Isotopes (Caldari jump fuel).', null],
    ['Blue Ice', 16264, 'Ice', 'Faction ice', 1000, 1, [[16272, 69], [16273, 35], [16275, 1], [17887, 414]], 'hs ls ns', 'Ice belts in Gallente space at any security, in the systems that have ice. Oxygen Isotopes (Gallente jump fuel).', null],
    ['Glacial Mass', 16263, 'Ice', 'Faction ice', 1000, 1, [[16272, 69], [16273, 35], [16275, 1], [17889, 414]], 'hs ls ns', 'Ice belts in Minmatar space at any security, in the systems that have ice. Hydrogen Isotopes (Minmatar jump fuel).', null],
    ['Enriched Clear Icicle', 0, 'Ice', 'Enriched ice', 1000, 1, [[16272, 104], [16273, 55], [16274, 483], [16275, 1]], 'ns wh', 'Amarr-quarter nullsec ice belts, or Shattered Ice Fields in shattered wormholes. (Also Anath, Feshur and Pemsah in Aridia lowsec.)', null],
    ['Pristine White Glaze', 0, 'Ice', 'Enriched ice', 1000, 1, [[16272, 104], [16273, 55], [16275, 1], [17888, 483]], 'ns wh', 'Caldari-quarter nullsec ice belts, or Shattered Ice Fields in shattered wormholes.', null],
    ['Thick Blue Ice', 0, 'Ice', 'Enriched ice', 1000, 1, [[16272, 104], [16273, 55], [16275, 1], [17887, 483]], 'ns wh', 'Gallente-quarter nullsec ice belts, or Shattered Ice Fields in shattered wormholes.', null],
    ['Smooth Glacial Mass', 0, 'Ice', 'Enriched ice', 1000, 1, [[16272, 104], [16273, 55], [16275, 1], [17889, 483]], 'ns wh', 'Minmatar-quarter nullsec ice belts, or Shattered Ice Fields in shattered wormholes.', null],
    ['Glare Crust', 16266, 'Ice', 'Standard ice', 1000, 1, [[16272, 1381], [16273, 691], [16275, 35]], 'ls ns wh', 'Lowsec and nullsec ice belts (0.4 and below), or Shattered Ice Fields.', null],
    ['Dark Glitter', 16267, 'Ice', 'Standard ice', 1000, 1, [[16272, 691], [16273, 1381], [16275, 69]], 'ls ns wh', 'Ice belts at 0.1 and below, or Shattered Ice Fields.', null],
    ['Gelidus', 16268, 'Ice', 'Standard ice', 1000, 1, [[16272, 345], [16273, 691], [16275, 104]], 'ns wh', 'Nullsec ice belts (0.0 and below), or Shattered Ice Fields.', null],
    ['Krystallos', 16269, 'Ice', 'Standard ice', 1000, 1, [[16272, 173], [16273, 691], [16275, 173]], 'ns wh', 'Nullsec ice belts (0.0 and below), or Shattered Ice Fields.', null]
  ];

  // Gas: no refining. [name, typeId, kind, m³/unit, avg price, sec, where]
  const GAS = [
    ['Celadon Mykoserocin', 28696, 'Mykoserocin', 10, 79472, 'hs ls ns', 'Calabash and Glass Nebula: Domain, Genesis, Placid, Solitude, Essence, Pure Blind, Fountain. Unguarded. Used for Exile boosters.'],
    ['Viridian Mykoserocin', 28701, 'Mykoserocin', 10, 89725, 'hs ls ns', 'Bright and Sparking Nebula: Essence, Fountain, Placid, Tenal, Venal, Domain, Genesis, Pure Blind. Unguarded. Used for Drop boosters.'],
    ['Amber Mykoserocin', 28694, 'Mykoserocin', 10, 83550, 'hs ls ns', 'Sunspark and Diablo Nebula: Black Rise, Lonetrek, Outer Passage, Sinq Laison, The Citadel, The Forge, The Spire, Everyshore, Vale of the Silent.'],
    ['Golden Mykoserocin', 28697, 'Mykoserocin', 10, 93056, 'hs ls ns', 'Smoking and Ring Nebula: Black Rise, Etherium Reach, Everyshore, Lonetrek, Outer Passage, Perrigen Falls, Sinq Laison, The Citadel, The Spire, Malpais.'],
    ['Lime Mykoserocin', 28698, 'Mykoserocin', 10, 80398, 'hs ls ns', 'Sister and Helix Nebula: Aridia, Curse, Derelik, Kador, Khanid, Kor-Azor, Omist, Solitude, Wicked Creek.'],
    ['Malachite Mykoserocin', 28699, 'Mykoserocin', 10, 87105, 'hs ls ns', 'Wild and Blackeye Nebula: Aridia, Insmother, Kor-Azor, Curse, Omist, Solitude, Tash-Murkon, Scalding Pass.'],
    ['Azure Mykoserocin', 28695, 'Mykoserocin', 10, 51856, 'hs ls ns', 'Ghost and Eagle Nebula: Curse, Derelik, Devoid, The Bleak Lands, Heimatar, Molden Heath, Insmother, Metropolis, Tenerifis. Also unlimited tiny clouds in Career Agent gas training sites.'],
    ['Vermillion Mykoserocin', 28700, 'Mykoserocin', 10, 78546, 'hs ls ns', 'Flame and Pipe Nebula: Curse, Derelik, Devoid, The Bleak Lands, Great Wildlands, Detorid, Heimatar, Insmother, Metropolis, Omist, Tenerifis, Immensea.'],
    ['Viridian Cytoserocin', 25274, 'Cytoserocin', 10, 80779, 'ls ns', 'Placid lowsec (Forgotten Nebula, no cloud damage) and Cloud Ring nullsec nebulae (some explode, some have NPCs).'],
    ['Celadon Cytoserocin', 25275, 'Cytoserocin', 10, 24923, 'ls ns', 'Solitude lowsec (Phoenix Nebula) and Fountain nullsec nebulae.'],
    ['Amber Cytoserocin', 25268, 'Cytoserocin', 10, 40274, 'ls ns', 'The Forge lowsec (Bandit Nebula) and Vale of the Silent nullsec nebulae.'],
    ['Golden Cytoserocin', 25273, 'Cytoserocin', 10, 36182, 'ls ns', 'Lonetrek lowsec (Profiteer Nebula) and Tenal nullsec nebulae.'],
    ['Lime Cytoserocin', 25277, 'Cytoserocin', 10, 45617, 'ls ns', 'Derelik lowsec (Emerald Nebula) and Catch nullsec nebulae.'],
    ['Malachite Cytoserocin', 25276, 'Cytoserocin', 10, 137669, 'ls ns', 'Aridia lowsec (Crimson Nebula) and Delve nullsec nebulae.'],
    ['Azure Cytoserocin', 25279, 'Cytoserocin', 10, 30775, 'ls ns', 'Molden Heath lowsec (Rapture Nebula) and Wicked Creek nullsec nebulae.'],
    ['Vermillion Cytoserocin', 25278, 'Cytoserocin', 10, 32800, 'ls ns', 'Heimatar lowsec (Saintly Nebula) and Feythabolis nullsec nebulae.'],
    ['Fullerite-C50', 30370, 'Fullerite', 1, 6556, 'wh', 'Wormhole gas sites only. Sleepers arrive about 15–20 minutes after you start.'],
    ['Fullerite-C60', 30371, 'Fullerite', 1, 5435, 'wh', 'Wormhole gas sites only.'],
    ['Fullerite-C70', 30372, 'Fullerite', 1, 9133, 'wh', 'Wormhole gas sites only.'],
    ['Fullerite-C72', 30373, 'Fullerite', 2, 6253, 'wh', 'Wormhole gas sites only.'],
    ['Fullerite-C84', 30374, 'Fullerite', 2, 8743, 'wh', 'Wormhole gas sites only.'],
    ['Fullerite-C28', 30375, 'Fullerite', 2, 12469, 'wh', 'Wormhole gas sites only.'],
    ['Fullerite-C32', 30376, 'Fullerite', 5, 20275, 'wh', 'Wormhole gas sites only.'],
    ['Fullerite-C320', 30377, 'Fullerite', 5, 35293, 'wh', 'Wormhole gas sites only (Instrumental/Vital Core reservoirs in C5, C6 and shattered holes).'],
    ['Fullerite-C540', 30378, 'Fullerite', 10, 51995, 'wh', 'Wormhole gas sites only (Instrumental/Vital Core reservoirs in C5, C6 and shattered holes).']
  ];

  const ores = R.map(([name, id, cat, group, vol, ps, m, sec, where, crystal]) => ({ name, id, cat, group, vol, ps, m, sec: sec.split(' '), where, crystal }));
  const gas = GAS.map(([name, id, kind, vol, price, sec, where]) => ({ name, id, cat: 'Gas', group: kind, vol, price, sec: sec.split(' '), where }));

  // Knowledge base for the question box. Each entry: title, keywords, answer (plain text, short paragraphs).
  const KB = [
    ['Where ore spawns by security', 'where ore highsec lowsec nullsec security belts quarter faction which ores',
      'Belt ore depends on the system\'s security and which empire\'s quarter of space it is in. Highsec belts hold Veldspar and Scordite everywhere, plus Pyroxeres (Amarr, Caldari) or Plagioclase (Gallente, Minmatar, Caldari at 0.7 and below). Lowsec belts add Kernite, Omber, Jaspet, and at 0.2–0.1 Hemorphite or Hedbergite. Nullsec belts hold Bistot, Arkonor and Mercoxit at low true security. Rarer ore (Gneiss, Dark Ochre, Crokite, Spodumain) mostly comes from ore anomalies.'],
    ['Ore anomalies and how to find them', 'anomaly anomalies ore site deposit find scanner probe agency resource harvesting respawn',
      'Ore anomalies are temporary asteroid sites you can warp to straight from the probe scanner (no probes needed), or find through Agency → Resource Harvesting. They vanish once mined out or after their timer. Lowsec has Jaspet, Gneiss, Dark Ochre, Crokite and Spodumain deposits; nullsec has Arkonor/Bistot deposits, asteroid clusters and Mercoxit deposits; wormholes have their own sites guarded by Sleepers. Highsec mostly has belts only, apart from border-ore sites.'],
    ['Asteroid belts respawn', 'belt respawn downtime empty depleted reset',
      'Normal asteroid belts refill at daily downtime (11:00 UTC). If a belt is empty, try another system or an ore anomaly.'],
    ['Ice harvesting', 'ice harvest belt isotopes heavy water liquid ozone strontium ice harvester fuel blocks',
      'Ice belts are anomalies found only in certain systems (1–3 belts each). Each cycle harvests one 1,000 m³ block, so shorter cycles mean more ice. Mined-out ice belts respawn about 6 hours later. Faction ice (Clear Icicle, White Glaze, Blue Ice, Glacial Mass) gives isotopes for jump fuel and fuel blocks; Glare Crust, Dark Glitter, Gelidus and Krystallos (low and null) give heavy water, liquid ozone and strontium. Ice harvesters fit only barges and exhumers; the Orca, Porpoise and Rorqual can use ice harvesting drones.'],
    ['Gas harvesting', 'gas huffing nebula mykoserocin cytoserocin fullerite booster harvester scoop cloud',
      'Mykoserocin nebulae (high, low and null) are unguarded and feed synth boosters. Cytoserocin sits in one lowsec site per region plus nullsec constellations; many of those clouds explode and some have NPCs. Fullerite is wormhole-only, used for Tech 3 and capital parts, and Sleepers show up after about 15–20 minutes. Ventures and Prospects use Gas Cloud Scoops; barges and exhumers use Gas Cloud Harvesters (one per Gas Cloud Harvesting level). Turn on the "Harvestable Clouds" overview filter to see clouds. Placid (around Orvolle) has Celadon and Viridian Mykoserocin, plus Viridian Cytoserocin in its lowsec.'],
    ['Moon mining', 'moon mining athanor tatara refinery moon drill chunk extraction fracture metenox moon ore',
      'Moon ore comes from a refinery (Athanor or Tatara) with a moon drill: it pulls a chunk for at least about 6 days, you fracture it into an asteroid field, then mine it with normal strip miners for a couple of days. A Metenox Moon Drill instead mines on its own and stores moon materials, burning fuel blocks and Magmatic Gas. Highsec and wormhole moons give only R4 (Ubiquitous) moon ore; R8 to R64 need lowsec or nullsec. A Metenox only tends to pay for itself on R32/R64 moons, or strong R16 moons.'],
    ['Moon surveys', 'survey probe moon scan gaze discovery quest launcher moon probe analysis',
      'Fit a Survey Probe Launcher I (220 CPU) and load Gaze, Discovery or Quest Survey Probes. Warp near the moon, launch, and the Moon Probe and Analysis window shows each ore and its percentage when the timer ends. Probes are single-use. On a cloaky ship, launch then cloak again; the probe keeps flying.'],
    ['Moon ore tiers', 'r4 r8 r16 r32 r64 ubiquitous common uncommon rare exceptional moon goo tier',
      'R4 Ubiquitous: Bitumens, Coesite, Sylvite, Zeolites (also give lots of Pyerite and Mexallon). R8 Common: Cobaltite, Euxenite, Scheelite, Titanite. R16 Uncommon: Chromite, Otavite, Sperrylite, Vanadinite. R32 Rare: Carnotite, Cinnabar, Pollucite, Zircon. R64 Exceptional: Loparite, Monazite, Xenotime, Ytterbite. Each tier is rarer and worth more than the one before.'],
    ['Mercoxit', 'mercoxit morphite deep core gas cloud',
      'Mercoxit refines into Morphite. It needs the Deep Core Mining skill and a Deep Core miner or Modulated Deep Core Strip Miner II (which mines about a third less on normal ore). It spawns in deep nullsec belts (−0.8 and below in some regions), drone regions, Mercoxit deposits and Pochven home systems. Depleting Mercoxit can release a harmful gas cloud; Deep Core Mining reduces the chance.'],
    ['Mining crystals', 'crystal crystals type a b c simple coherent variegated complex t2 strip miner ore processing',
      'Tech 2 strip miners and modulated lasers take mining crystals cut for one ore group: Simple, Coherent, Variegated, Complex, Mercoxit, and the moon tiers. Each comes as Type A, B or C (different trade-offs between yield, waste and crystal wear), in T1 and T2. To use a group\'s crystals you need that group\'s Ore Processing skill. Crystals wear out, so carry spares.'],
    ['Compression', 'compress compression compressed ore orca rorqual industrial core compressor haul',
      'Compressed ore takes a fraction of the space and refines the same. An Orca or Rorqual can compress in space with a compressor module while its Industrial Core is running, and Upwell structures with a reprocessing service compress too. Compressed ice is 100 m³ per block instead of 1,000.'],
    ['Reprocessing', 'refine refining reprocess reprocessing yield minerals skills structure tax',
      'Ore is refined in batches (100 units of ore, 1 block of ice). The mineral numbers in this guide assume perfect refining; real yield depends on your Reprocessing skills, the ore\'s processing skill, implants and the station or structure (with rigs and taxes). Upwell refineries with good rigs give the best yields.'],
    ['Orca boosts and Industrial Core', 'orca porpoise boost burst foreman mining laser optimization field enhancement equipment preservation industrial core',
      'An Orca or Porpoise boosts the whole fleet with Mining Foreman Bursts: Mining Laser Optimization (shorter cycles, more yield), Field Enhancement (more range) and Equipment Preservation (slower crystal wear). Ships must be in the same fleet and in range. The Large Industrial Core on an Orca makes bursts stronger and lets it compress, but it can\'t move while the core cycles. Core II needs Industrial Reconfiguration V and burns twice the Heavy Water.'],
    ['Which mining ship', 'ship barge exhumer hulk mackinaw skiff covetor retriever procurer venture pioneer prospect endurance best yield',
      'Every barge and exhumer now has two high slots. With an Orca to take the ore, the Hulk has the highest yield (about 17 m³/s per character with maxed skills before crystals and boosts). The Mackinaw mines less but holds far more, so it needs less babysitting; the Skiff and Procurer are the toughest. In low and null, the Pioneer (mining destroyer) or Prospect survives better because it aligns and warps fast. Ventures are the cheap starter.'],
    ['Phased Asteroid Fields', 'phased field prismaticite phased asteroid fracture site',
      'Phased Asteroid Fields are high-value mining sites that spawn in lowsec and nullsec and must first be probed down. A field lasts about 40 hours and has four phased asteroids plus normal ones; once it goes public on the map, hunters know where the miners are. Fractured Skies (November 2026) added a Phased Fields instance in Minmatar highsec.'],
    ['Empire Ores and Bulwark mining', 'empire ore x-grade bulwark moissanite kangite polycrase raspite military campaign crystalline',
      'Raspite, Polycrase, Moissanite and Kangite X-Grade spawn only in their empire\'s highsec Bulwark systems (use the star map\'s Bulwark Mining filter). Mining them counts toward Military Campaign objectives. Their Crystalline minerals are traded in at Mehatoor (Amarr), Onnamon (Caldari), Intaki (Gallente) and Amo (Minmatar). Public mining fleets are listed in the Fleet Finder.'],
    ['Border and Blue A0 ores', 'border a0 blue star mordunium ytirium eifyrium ducinium rare asteroids',
      'Border ores give one valuable mineral each: Mordunium (Pyerite), Ytirium (Isogen), Eifyrium (Zydrine) and Ducinium (Megacyte). They appear in Empire Border Rare Asteroids (highsec next to lowsec), Nullsec Border Rare Asteroids, and Blue A0 star sites in nullsec and wormholes. These are a highsec-reachable source of minerals you otherwise only get deeper out.'],
    ['Sovereignty Prospecting Arrays', 'prospecting array sov hub upgrade griemeer kylixium nocxite hezorime ueganite',
      'In player-owned nullsec, a Sovereignty Hub upgrade (Prospecting Array) spawns ore sites for one mineral: Isogen (Griemeer), Mexallon (Kylixium), Megacyte (Ueganite), Nocxium (Nocxite), Pyerite (Mordunium), Tritanium (Veldspar) or Zydrine (Hezorime).'],
    ['Pochven ore', 'pochven triglavian bezdnacine rakovene talassonite filament',
      'Bezdnacine, Rakovene and Talassonite exist only in Pochven, reached through filaments or C729 wormholes. Spodumain also spawns there, and Mercoxit in home systems. They are rich in Tritanium plus Isogen, Nocxium, Zydrine or Megacyte.'],
    ['Security classes and drone regions', 'true sec security class drone regions dronelands cobalt edge malpais oasa',
      'Nullsec belt ore follows each system\'s true security and its region\'s security class: richer ore appears below about −0.5. The drone regions (Cobalt Edge, Perrigen Falls, Malpais, Oasa, Kalevala Expanse, Outer Passage, Etherium Reach, The Spire) all hold Arkonor, Bistot and Mercoxit.'],
    ['Mining safety', 'gank safe safety suicide ganker tank align local dscan web',
      'In highsec, gankers pick fragile, valuable targets: fit some shield tank, stay aligned to a station or safe spot, and keep an eye on local. In low and null, watch local and D-scan, warp out when an unknown shows up, and prefer ships that align fast. Check recent kills on the Gate Planner\'s danger tags before choosing a system.'],
    ['Mining crits and faster cycles', 'crit critical success faster cycle catalyst surveyor mutaplasmid',
      'Since the Catalyst changes, mining cycles are about four times faster with smaller yields per cycle, and lasers can land critical hits that give bonus ore without using up the rock. Mining modules and drones can be mutated with mining mutaplasmids, and mining ships have built-in surveyors.'],
    ['Exordium Grade 0 ore', 'exordium grade 0 new player starter',
      'In the Exordium starter region (Cradle of War), ore is a "Grade 0" type with lower mineral yield than the standard variants.'],
    ['Mining missions', 'mining mission agent',
      'Mining agents give missions where you mine a set amount in a mission pocket and bring it back. Some gates only let small ships through. Level 1–2 mining mission rewards were raised by 50% in the Catalyst changes.']
  ];

  return { MAT, PRICE_ASOF, ores, gas, KB };
})();
