const STORAGE_KEY = "element-forge-progress-v1";
const HINT_COOLDOWN_MS = 60_000;

const items = {
  hydrogen: {
    name: "Hydrogen",
    symbol: "H",
    category: "Atoms",
    color: "#2563eb",
    fact: "A very light element and a fuel for stars.",
  },
  oxygen: {
    name: "Oxygen",
    symbol: "O",
    category: "Atoms",
    color: "#0f766e",
    fact: "Many combustion reactions need oxygen.",
  },
  carbon: {
    name: "Carbon",
    symbol: "C",
    category: "Atoms",
    color: "#334155",
    fact: "Carbon is the backbone of organic chemistry.",
  },
  sodium: {
    name: "Sodium",
    symbol: "Na",
    category: "Atoms",
    color: "#b45309",
    fact: "Sodium is a reactive Group 1 metal.",
  },
  chlorine: {
    name: "Chlorine",
    symbol: "Cl",
    category: "Atoms",
    color: "#15803d",
    fact: "Chlorine is a reactive Group 7 halogen.",
  },
  heat: {
    name: "Heat",
    symbol: "kJ",
    category: "Forces",
    color: "#dc2626",
    fact: "Heating can give particles enough energy to react.",
  },
  water: {
    name: "Water",
    symbol: "H2O",
    category: "Molecules",
    color: "#0284c7",
    fact: "Water is made from hydrogen and oxygen.",
  },
  carbonDioxide: {
    name: "Carbon Dioxide",
    symbol: "CO2",
    category: "Molecules",
    color: "#475569",
    fact: "Carbon dioxide turns limewater cloudy.",
  },
  salt: {
    name: "Table Salt",
    symbol: "NaCl",
    category: "Ionic",
    color: "#64748b",
    fact: "Sodium chloride is an ionic compound.",
  },
  flame: {
    name: "Flame",
    symbol: "Fire",
    category: "Energy",
    color: "#ea580c",
    fact: "Combustion releases energy as heat and light.",
  },
  acid: {
    name: "Acid",
    symbol: "H+",
    category: "Solutions",
    color: "#be123c",
    fact: "Acids have a pH below 7.",
  },
  alkali: {
    name: "Alkali",
    symbol: "OH-",
    category: "Solutions",
    color: "#7c3aed",
    fact: "Alkalis are soluble bases.",
  },
  neutralSolution: {
    name: "Neutral Solution",
    symbol: "pH7",
    category: "Reactions",
    color: "#0891b2",
    fact: "Acid plus alkali can make a neutral solution.",
  },
  fizz: {
    name: "Fizz",
    symbol: "CO2",
    category: "Reactions",
    color: "#65a30d",
    fact: "Fizzing is often a gas being produced.",
  },
  crystals: {
    name: "Crystals",
    symbol: "Xtal",
    category: "Materials",
    color: "#0d9488",
    fact: "Slow evaporation can leave crystals behind.",
  },
  brine: {
    name: "Brine",
    symbol: "NaCl aq",
    category: "Solutions",
    color: "#0369a1",
    fact: "Brine is salty water.",
  },
  bleach: {
    name: "Bleach",
    symbol: "ClO-",
    category: "Lab Oddities",
    color: "#84cc16",
    fact: "Bleach chemistry involves chlorine compounds.",
  },
  hydrocarbon: {
    name: "Hydrocarbon",
    symbol: "CxHy",
    category: "Molecules",
    color: "#78350f",
    fact: "Hydrocarbons contain hydrogen and carbon.",
  },
  plastic: {
    name: "Plastic",
    symbol: "Poly",
    category: "Materials",
    color: "#7c2d12",
    fact: "Many plastics are polymers made from small molecules.",
  },
  copperSalt: {
    name: "Copper Salt",
    symbol: "Cu2+",
    category: "Ionic",
    color: "#0f766e",
    fact: "Copper compounds can be blue or green.",
  },
  blueFlame: {
    name: "Blue Flame",
    symbol: "Fire",
    category: "Energy",
    color: "#1d4ed8",
    fact: "A roaring Bunsen flame is hot and blue.",
  },
  greenFire: {
    name: "Green Fire",
    symbol: "Cu",
    category: "Spectacle",
    color: "#16a34a",
    fact: "Some copper salts can colour flames green.",
  },
  slime: {
    name: "Polymer Slime",
    symbol: "Gel",
    category: "Spectacle",
    color: "#22c55e",
    fact: "A polymer network can trap liquid and behave like a gel.",
  },
  cloud: {
    name: "Mystery Cloud",
    symbol: "Vap",
    category: "Spectacle",
    color: "#6b7280",
    fact: "Tiny droplets or particles can scatter light.",
  },
  fireworks: {
    name: "Classroom Fireworks",
    symbol: "Bang",
    category: "Finale",
    color: "#9333ea",
    fact: "Different metal ions can produce different flame colours.",
  },
  steam: {
    name: "Steam",
    symbol: "H2O g",
    category: "States",
    color: "#6b7280",
    fact: "Steam is water in the gas state.",
  },
  ice: {
    name: "Ice",
    symbol: "H2O s",
    category: "States",
    color: "#38bdf8",
    fact: "Cooling water locks molecules into a solid structure.",
  },
  hydrogenPeroxide: {
    name: "Hydrogen Peroxide",
    symbol: "H2O2",
    category: "Molecules",
    color: "#0891b2",
    fact: "Hydrogen peroxide is a reactive oxygen-rich molecule.",
  },
  glowStick: {
    name: "Glow Stick",
    symbol: "Glow",
    category: "Spectacle",
    color: "#a3e635",
    fact: "Chemiluminescence turns chemical energy into light.",
  },
  laser: {
    name: "Laser Beam",
    symbol: "Ray",
    category: "Spectacle",
    color: "#dc2626",
    fact: "A laser is highly organised light rather than ordinary flame.",
  },
  nitrogen: {
    name: "Nitrogen",
    symbol: "N2",
    category: "Gases",
    color: "#4f46e5",
    fact: "Most of the air around us is nitrogen.",
  },
  ammonia: {
    name: "Ammonia",
    symbol: "NH3",
    category: "Molecules",
    color: "#7c3aed",
    fact: "Ammonia contains nitrogen and hydrogen.",
  },
  fertiliser: {
    name: "Fertiliser",
    symbol: "NPK",
    category: "Materials",
    color: "#65a30d",
    fact: "Fertilisers replace mineral ions plants need for growth.",
  },
  algaeBloom: {
    name: "Algae Bloom",
    symbol: "Green",
    category: "Eco",
    color: "#16a34a",
    fact: "Too much fertiliser can cause rapid algae growth in water.",
  },
  biofuel: {
    name: "Biofuel",
    symbol: "Fuel",
    category: "Energy",
    color: "#15803d",
    fact: "Biofuels store energy captured from living material.",
  },
  rocketFuel: {
    name: "Rocket Fuel",
    symbol: "Lift",
    category: "Energy",
    color: "#f97316",
    fact: "Real rockets need fuel and an oxidiser to release energy quickly.",
  },
  sodiumOxide: {
    name: "Sodium Oxide",
    symbol: "Na2O",
    category: "Ionic",
    color: "#b45309",
    fact: "Metal oxides can react with water to form alkaline solutions.",
  },
  hydrochloricAcid: {
    name: "Hydrochloric Acid",
    symbol: "HCl",
    category: "Solutions",
    color: "#be123c",
    fact: "Hydrochloric acid is the acid found in the stomach.",
  },
  charcoal: {
    name: "Charcoal",
    symbol: "C*",
    category: "Materials",
    color: "#1f2937",
    fact: "Charcoal is mostly carbon left after heating plant material.",
  },
  diamond: {
    name: "Diamond",
    symbol: "Dia",
    category: "Materials",
    color: "#60a5fa",
    fact: "Diamond is a giant covalent structure made from carbon atoms.",
  },
  soot: {
    name: "Soot",
    symbol: "C ash",
    category: "Materials",
    color: "#111827",
    fact: "Soot is carbon-rich powder from incomplete combustion.",
  },
  ash: {
    name: "Ash",
    symbol: "Ash",
    category: "Materials",
    color: "#71717a",
    fact: "Ash is the mineral-rich residue left after burning.",
  },
  glass: {
    name: "Glass",
    symbol: "SiO2",
    category: "Materials",
    color: "#0ea5e9",
    fact: "Common glass is based on silica, heated until it flows.",
  },
  moltenGlass: {
    name: "Molten Glass",
    symbol: "Melt",
    category: "States",
    color: "#f97316",
    fact: "Molten glass can be shaped before it cools.",
  },
  fibreOptic: {
    name: "Fibre Optic",
    symbol: "Light",
    category: "Tech",
    color: "#06b6d4",
    fact: "Fibre optics guide light through thin glass strands.",
  },
  battery: {
    name: "Battery",
    symbol: "Cell",
    category: "Tech",
    color: "#ca8a04",
    fact: "Cells use chemical reactions to push electrons around a circuit.",
  },
  electricity: {
    name: "Electricity",
    symbol: "e-",
    category: "Forces",
    color: "#2563eb",
    fact: "Electric current is moving charge.",
  },
  electrolysis: {
    name: "Electrolysis",
    symbol: "Split",
    category: "Reactions",
    color: "#0891b2",
    fact: "Electrolysis uses electricity to break compounds apart.",
  },
  ozone: {
    name: "Ozone",
    symbol: "O3",
    category: "Gases",
    color: "#2563eb",
    fact: "Ozone is a three-oxygen molecule with very different properties from O2.",
  },
  plasma: {
    name: "Plasma",
    symbol: "Ion",
    category: "States",
    color: "#8b5cf6",
    fact: "Plasma is an ionised state of matter found in stars and lightning.",
  },
  neonGlow: {
    name: "Neon Glow",
    symbol: "Ne",
    category: "Spectacle",
    color: "#f43f5e",
    fact: "Excited gas atoms can release colourful light.",
  },
  forceField: {
    name: "Force Field",
    symbol: "Shield",
    category: "Sci-Fi",
    color: "#0f766e",
    fact: "This one is fictional, but fields are a real physics idea.",
  },
  nanotube: {
    name: "Carbon Nanotube",
    symbol: "CNT",
    category: "Tech",
    color: "#334155",
    fact: "Carbon nanotubes are tiny tubes of bonded carbon atoms.",
  },
  graphene: {
    name: "Graphene",
    symbol: "C2D",
    category: "Tech",
    color: "#475569",
    fact: "Graphene is a single-atom-thick sheet of carbon.",
  },
  superconductor: {
    name: "Superconductor",
    symbol: "Zero R",
    category: "Sci-Fi",
    color: "#7c3aed",
    fact: "Superconductors can carry current with no electrical resistance.",
  },
  quantumFoam: {
    name: "Quantum Foam",
    symbol: "QF",
    category: "Sci-Fi",
    color: "#9333ea",
    fact: "A playful nod to strange behaviour at tiny scales.",
  },
  stardust: {
    name: "Stardust",
    symbol: "Star",
    category: "Cosmic",
    color: "#facc15",
    fact: "Many elements heavier than hydrogen were forged in stars.",
  },
  nebula: {
    name: "Nebula",
    symbol: "Neb",
    category: "Cosmic",
    color: "#a855f7",
    fact: "Nebulae are vast clouds of gas and dust in space.",
  },
  planet: {
    name: "Planet",
    symbol: "World",
    category: "Cosmic",
    color: "#0f766e",
    fact: "Planets form as dust and rock gather under gravity.",
  },
  life: {
    name: "Life Spark",
    symbol: "Bio",
    category: "Eco",
    color: "#16a34a",
    fact: "Real life needs complex chemistry, energy, and stable conditions.",
  },
  enzyme: {
    name: "Enzyme",
    symbol: "Cat",
    category: "Bio",
    color: "#84cc16",
    fact: "Enzymes are biological catalysts.",
  },
  dna: {
    name: "DNA",
    symbol: "ATCG",
    category: "Bio",
    color: "#2563eb",
    fact: "DNA stores genetic information using a chemical code.",
  },
  detergent: {
    name: "Detergent",
    symbol: "Soap",
    category: "Materials",
    color: "#0d9488",
    fact: "Detergent molecules help oils mix with water.",
  },
  cleanBubble: {
    name: "Clean Bubble",
    symbol: "Pop",
    category: "Spectacle",
    color: "#38bdf8",
    fact: "Bubbles have thin films held together by surface tension.",
  },
  hologram: {
    name: "Hologram",
    symbol: "3D",
    category: "Sci-Fi",
    color: "#06b6d4",
    fact: "Holograms use light patterns to create a three-dimensional effect.",
  },
  terraformer: {
    name: "Terraformer",
    symbol: "Eco+",
    category: "Sci-Fi",
    color: "#15803d",
    fact: "Terraforming is speculative planetary engineering.",
  },
  spaceProbe: {
    name: "Space Probe",
    symbol: "Probe",
    category: "Cosmic",
    color: "#64748b",
    fact: "Space probes carry instruments to places people cannot easily go.",
  },
  orbitalLab: {
    name: "Orbital Lab",
    symbol: "Lab",
    category: "Cosmic",
    color: "#0369a1",
    fact: "Labs in orbit can study materials and biology in microgravity.",
  },
  biosphere: {
    name: "Biosphere",
    symbol: "Eco",
    category: "Eco",
    color: "#22c55e",
    fact: "A biosphere is the living part of a planet's systems.",
  },
  maglev: {
    name: "Maglev Track",
    symbol: "Float",
    category: "Tech",
    color: "#7c3aed",
    fact: "Maglev transport uses magnetic forces to reduce contact friction.",
  },
  starship: {
    name: "Starship",
    symbol: "Ship",
    category: "Cosmic",
    color: "#334155",
    fact: "This is the game leaving the GCSE syllabus at high speed.",
  },
  timeCrystal: {
    name: "Time Crystal",
    symbol: "Tick",
    category: "Sci-Fi",
    color: "#c026d3",
    fact: "Time crystals are real physics research, but this version is pure game magic.",
  },
  squeakyPop: {
    name: "Squeaky Pop",
    symbol: "Pop",
    category: "Observations",
    color: "#f97316",
    fact: "Hydrogen makes a squeaky pop when tested with a flame.",
  },
  relitSplint: {
    name: "Relit Splint",
    symbol: "Glow",
    category: "Observations",
    color: "#facc15",
    fact: "Oxygen can relight a glowing splint.",
  },
  cloudyLimewater: {
    name: "Cloudy Limewater",
    symbol: "CaCO3",
    category: "Observations",
    color: "#94a3b8",
    fact: "Carbon dioxide turns limewater milky.",
  },
  indicatorRainbow: {
    name: "Indicator Rainbow",
    symbol: "pH",
    category: "Observations",
    color: "#db2777",
    fact: "Universal indicator changes colour with pH.",
  },
  purpleIndicator: {
    name: "Purple Indicator",
    symbol: "pH 7",
    category: "Observations",
    color: "#7c3aed",
    fact: "A neutral solution often gives a greenish universal indicator result, but this game likes purple.",
  },
  yellowFlameTest: {
    name: "Yellow Flame Test",
    symbol: "Na",
    category: "Observations",
    color: "#eab308",
    fact: "Sodium ions give a strong yellow-orange flame test.",
  },
  crackleTest: {
    name: "Crackle Test",
    symbol: "Snap",
    category: "Observations",
    color: "#f59e0b",
    fact: "Heating damp crystals or salts can produce little crackles and spits.",
  },
  sootyFlame: {
    name: "Sooty Flame",
    symbol: "Smoke",
    category: "Observations",
    color: "#1f2937",
    fact: "Hydrocarbons can burn with a smoky flame if combustion is incomplete.",
  },
  blueSolution: {
    name: "Blue Solution",
    symbol: "Cu aq",
    category: "Observations",
    color: "#0284c7",
    fact: "Copper ions often make blue solutions.",
  },
  bluePrecipitate: {
    name: "Blue Precipitate",
    symbol: "Cu(OH)2",
    category: "Observations",
    color: "#2563eb",
    fact: "Copper ions with hydroxide ions can make a blue precipitate.",
  },
  bleachySmell: {
    name: "Bleachy Smell",
    symbol: "Cl",
    category: "Observations",
    color: "#84cc16",
    fact: "Chlorine compounds can have a sharp bleach-like smell.",
  },
  acidRain: {
    name: "Acid Rain",
    symbol: "Rain",
    category: "Eco",
    color: "#64748b",
    fact: "Acidic gases dissolving in water can make rain more acidic.",
  },
  fizzingRocket: {
    name: "Fizzing Rocket",
    symbol: "Foam",
    category: "Spectacle",
    color: "#f97316",
    fact: "Gas production can push a small rocket or film canister upwards.",
  },
  barkingDog: {
    name: "Barking Dog",
    symbol: "Woof",
    category: "Spectacle",
    color: "#dc2626",
    fact: "Some hydrogen and oxygen mixtures can make a sharp barking sound when ignited.",
  },
  silverMirror: {
    name: "Silver Mirror",
    symbol: "Ag",
    category: "Observations",
    color: "#94a3b8",
    fact: "A silver mirror is a classic test-tube coating in some organic chemistry tests.",
  },
  glowingCloud: {
    name: "Glowing Cloud",
    symbol: "Mist",
    category: "Spectacle",
    color: "#a855f7",
    fact: "A cloud of tiny droplets can scatter coloured light dramatically.",
  },
  rustPatch: {
    name: "Rust Patch",
    symbol: "Fe2O3",
    category: "Observations",
    color: "#b45309",
    fact: "Rusting needs oxygen and water, plus iron in the real world.",
  },
  greenPatina: {
    name: "Green Patina",
    symbol: "CuCO3",
    category: "Observations",
    color: "#0f766e",
    fact: "Copper surfaces can slowly form green compounds in air.",
  },
  conductivitySpark: {
    name: "Conductivity Spark",
    symbol: "Zap",
    category: "Tech",
    color: "#2563eb",
    fact: "Conductive materials let charge move more easily.",
  },
  rainbowFlame: {
    name: "Rainbow Flame",
    symbol: "RGB",
    category: "Finale",
    color: "#db2777",
    fact: "Different ions can colour flames, which makes flame tests memorable.",
  },
  cosmicFinale: {
    name: "Cosmic Finale",
    symbol: "Final",
    category: "Finale",
    color: "#db2777",
    fact: "The lab bench has officially become a universe simulator.",
  },
};

const initialIds = [
  "hydrogen",
  "oxygen",
  "carbon",
  "sodium",
  "chlorine",
  "heat",
];

const recipes = [
  recipe(
    "hydrogen",
    "oxygen",
    "water",
    "Hydrogen and oxygen burst into a splash of H2O.",
  ),
  recipe(
    "carbon",
    "oxygen",
    "carbonDioxide",
    "Carbon grabs oxygen to form carbon dioxide.",
  ),
  recipe(
    "sodium",
    "chlorine",
    "salt",
    "A reactive metal and a halogen settle down as an ionic salt.",
  ),
  recipe("oxygen", "heat", "flame", "Oxygen feeds the flame."),
  recipe(
    "hydrogen",
    "water",
    "acid",
    "Extra hydrogen ions turn the water sharp.",
  ),
  recipe(
    "sodium",
    "water",
    "alkali",
    "Sodium in water makes an alkaline solution in this playful lab.",
  ),
  recipe(
    "acid",
    "alkali",
    "neutralSolution",
    "Neutralisation: acid plus alkali makes a calmer solution.",
  ),
  recipe(
    "acid",
    "carbonDioxide",
    "fizz",
    "The flask starts fizzing with gas bubbles.",
  ),
  recipe("salt", "water", "brine", "The salt dissolves into brine."),
  recipe(
    "brine",
    "heat",
    "crystals",
    "Heat drives off water and leaves crunchy crystals.",
  ),
  recipe(
    "chlorine",
    "alkali",
    "bleach",
    "Chlorine chemistry creates a powerful cleaner.",
  ),
  recipe(
    "hydrogen",
    "carbon",
    "hydrocarbon",
    "Carbon chains invite hydrogen to make a fuel-like molecule.",
  ),
  recipe(
    "hydrocarbon",
    "heat",
    "plastic",
    "Tiny molecules link into a fictional polymer.",
  ),
  recipe(
    "carbonDioxide",
    "water",
    "acid",
    "Dissolved carbon dioxide makes a weak acid.",
  ),
  recipe(
    "copperSalt",
    "heat",
    "greenFire",
    "Copper salt colours the flame green.",
  ),
  recipe(
    "flame",
    "water",
    "cloud",
    "Steam and smoke billow into a mystery cloud.",
  ),
  recipe(
    "plastic",
    "water",
    "slime",
    "A polymer network traps water into squishy slime.",
  ),
  recipe(
    "sodium",
    "flame",
    "blueFlame",
    "The burner roars hotter in this arcade version of the lab.",
  ),
  recipe(
    "blueFlame",
    "copperSalt",
    "greenFire",
    "Copper ions hijack the flame colour.",
  ),
  recipe(
    "greenFire",
    "fizz",
    "fireworks",
    "Fizzing fuel and coloured flame make the finale.",
  ),
  recipe(
    "chlorine",
    "copperSalt",
    "greenFire",
    "Copper and chlorine team up for a theatrical flame colour.",
  ),
  recipe(
    "acid",
    "crystals",
    "copperSalt",
    "Acid teases metal ions into a bright copper salt.",
  ),
  recipe(
    "neutralSolution",
    "salt",
    "brine",
    "A neutral salty solution becomes brine.",
  ),
  recipe(
    "cloud",
    "heat",
    "blueFlame",
    "The burner punches through the vapour cloud.",
  ),
  recipe(
    "water",
    "heat",
    "steam",
    "Heating water sends it rushing into steam.",
  ),
  recipe(
    "water",
    "crystals",
    "ice",
    "The crystal pattern freezes water into ice.",
  ),
  recipe(
    "oxygen",
    "water",
    "hydrogenPeroxide",
    "An extra oxygen gives water a reactive cousin.",
  ),
  recipe(
    "hydrogenPeroxide",
    "bleach",
    "glowStick",
    "Reactive liquids flash into chemiluminescent glow.",
  ),
  recipe(
    "glowStick",
    "crystals",
    "laser",
    "The crystal focuses the glow into a neat beam.",
  ),
  recipe(
    "cloud",
    "oxygen",
    "nitrogen",
    "The cloud condenses into a rough sample of air's quiet majority.",
  ),
  recipe(
    "nitrogen",
    "hydrogen",
    "ammonia",
    "Nitrogen and hydrogen combine into sharp-smelling ammonia.",
  ),
  recipe(
    "ammonia",
    "acid",
    "fertiliser",
    "Acid and ammonia form a useful ammonium salt fertiliser.",
  ),
  recipe(
    "fertiliser",
    "water",
    "algaeBloom",
    "Nutrients spill into water and everything turns green.",
  ),
  recipe(
    "algaeBloom",
    "heat",
    "biofuel",
    "The green sludge cooks down into a classroom biofuel.",
  ),
  recipe(
    "biofuel",
    "oxygen",
    "rocketFuel",
    "Fuel plus oxygen becomes something with worrying thrust.",
  ),
  recipe(
    "sodium",
    "oxygen",
    "sodiumOxide",
    "Sodium reacts with oxygen to form a metal oxide.",
  ),
  recipe(
    "sodiumOxide",
    "water",
    "alkali",
    "Metal oxide in water makes the solution alkaline.",
  ),
  recipe(
    "chlorine",
    "hydrogen",
    "hydrochloricAcid",
    "Hydrogen and chlorine form a sharp acid in water.",
  ),
  recipe(
    "hydrochloricAcid",
    "sodium",
    "salt",
    "The reactive metal ends up as familiar sodium chloride.",
  ),
  recipe(
    "carbon",
    "heat",
    "charcoal",
    "Heating carbon-rich matter leaves dark charcoal behind.",
  ),
  recipe(
    "charcoal",
    "heat",
    "diamond",
    "Ridiculous pressure from the game engine makes diamond.",
  ),
  recipe(
    "charcoal",
    "oxygen",
    "soot",
    "Not enough oxygen leaves smoky soot behind.",
  ),
  recipe(
    "soot",
    "heat",
    "ash",
    "More heating burns the soot down to pale ash.",
  ),
  recipe(
    "crystals",
    "heat",
    "glass",
    "The crystals soften into a glassy sheet.",
  ),
  recipe(
    "glass",
    "heat",
    "moltenGlass",
    "More heat turns the glass into a glowing liquid.",
  ),
  recipe(
    "moltenGlass",
    "cloud",
    "fibreOptic",
    "A thin strand of glass catches and guides the light.",
  ),
  recipe(
    "acid",
    "copperSalt",
    "battery",
    "Metal ions and acid become a tiny chemical cell.",
  ),
  recipe(
    "battery",
    "salt",
    "electricity",
    "The salty cell starts pushing charge around.",
  ),
  recipe(
    "electricity",
    "water",
    "electrolysis",
    "Electricity splits water in a fizzing electrolysis rig.",
  ),
  recipe(
    "electricity",
    "oxygen",
    "ozone",
    "Sparks rearrange oxygen into ozone.",
  ),
  recipe(
    "electricity",
    "flame",
    "plasma",
    "The flame ionises into a bright plasma.",
  ),
  recipe(
    "plasma",
    "salt",
    "neonGlow",
    "Excited ions turn the tube into coloured glow.",
  ),
  recipe(
    "laser",
    "ozone",
    "forceField",
    "The beam and ozone snap into a fictional shield.",
  ),
  recipe(
    "carbon",
    "plastic",
    "nanotube",
    "Carbon threads reinforce the polymer into nanotubes.",
  ),
  recipe(
    "diamond",
    "carbon",
    "graphene",
    "The carbon lattice peels into a one-atom-thick sheet.",
  ),
  recipe(
    "graphene",
    "crystals",
    "superconductor",
    "A perfect lattice unlocks impossible classroom conductivity.",
  ),
  recipe(
    "fizz",
    "plasma",
    "quantumFoam",
    "Bubbles and ions froth into quantum-looking foam.",
  ),
  recipe(
    "hydrogen",
    "plasma",
    "stardust",
    "Hydrogen plasma starts acting like a tiny star factory.",
  ),
  recipe(
    "stardust",
    "cloud",
    "nebula",
    "Dust and vapour spread into a glowing nebula.",
  ),
  recipe(
    "nebula",
    "crystals",
    "planet",
    "Dust, ice, and crystals clump into a new planet.",
  ),
  recipe(
    "water",
    "carbon",
    "life",
    "Carbon chemistry and water spark a playful origin story.",
  ),
  recipe(
    "life",
    "acid",
    "enzyme",
    "Life borrows acid chemistry to build a catalyst.",
  ),
  recipe(
    "life",
    "crystals",
    "dna",
    "Ordered chemistry twists into a genetic code.",
  ),
  recipe(
    "alkali",
    "hydrocarbon",
    "detergent",
    "Oil-loving chains and alkali become a cleaner.",
  ),
  recipe(
    "detergent",
    "fizz",
    "cleanBubble",
    "Gas bubbles get wrapped in a soapy skin.",
  ),
  recipe(
    "cleanBubble",
    "laser",
    "hologram",
    "The bubble catches the beam and projects a 3D shimmer.",
  ),
  recipe(
    "hologram",
    "planet",
    "terraformer",
    "The simulation turns into a planetary engineering plan.",
  ),
  recipe(
    "rocketFuel",
    "fireworks",
    "spaceProbe",
    "The fireworks finally get a proper launch vehicle.",
  ),
  recipe(
    "spaceProbe",
    "planet",
    "orbitalLab",
    "The probe parks above the planet as a tiny lab.",
  ),
  recipe(
    "orbitalLab",
    "life",
    "biosphere",
    "The lab grows a sealed living system.",
  ),
  recipe(
    "superconductor",
    "forceField",
    "maglev",
    "Magnetic levitation gets a shielded upgrade.",
  ),
  recipe(
    "maglev",
    "rocketFuel",
    "starship",
    "The track becomes a launch rail for a starship.",
  ),
  recipe(
    "quantumFoam",
    "starship",
    "timeCrystal",
    "The starship skims the foam and brings back a ticking crystal.",
  ),
  recipe(
    "timeCrystal",
    "fireworks",
    "cosmicFinale",
    "The final reaction lights up the whole invented universe.",
  ),
  recipe(
    "hydrogen",
    "flame",
    "squeakyPop",
    "The hydrogen test gives the classic squeaky pop.",
  ),
  recipe(
    "oxygen",
    "blueFlame",
    "relitSplint",
    "Oxygen brings the glowing splint back to life.",
  ),
  recipe(
    "carbonDioxide",
    "alkali",
    "cloudyLimewater",
    "Carbon dioxide makes the alkaline limewater turn cloudy.",
  ),
  recipe(
    "acid",
    "neutralSolution",
    "indicatorRainbow",
    "The indicator strip flashes through a bright pH rainbow.",
  ),
  recipe(
    "alkali",
    "neutralSolution",
    "purpleIndicator",
    "The neutral sample drifts into a bold indicator colour.",
  ),
  recipe(
    "sodium",
    "blueFlame",
    "yellowFlameTest",
    "Sodium overwhelms the burner with a yellow flame test.",
  ),
  recipe(
    "salt",
    "flame",
    "crackleTest",
    "The salt spits and crackles as trapped moisture escapes.",
  ),
  recipe(
    "hydrocarbon",
    "flame",
    "sootyFlame",
    "The fuel burns smoky, leaving a sooty flame behind.",
  ),
  recipe(
    "copperSalt",
    "water",
    "blueSolution",
    "Copper ions dissolve into a bright blue solution.",
  ),
  recipe(
    "copperSalt",
    "alkali",
    "bluePrecipitate",
    "Hydroxide ions make the copper solution form a blue precipitate.",
  ),
  recipe(
    "chlorine",
    "water",
    "bleachySmell",
    "The solution gives off that sharp bleachy swimming-pool smell.",
  ),
  recipe(
    "carbonDioxide",
    "cloud",
    "acidRain",
    "The gas dissolves into droplets and makes acidic rain.",
  ),
  recipe(
    "fizz",
    "rocketFuel",
    "fizzingRocket",
    "Gas bubbles and fuel make a tiny fizz-powered rocket.",
  ),
  recipe(
    "squeakyPop",
    "oxygen",
    "barkingDog",
    "The pop gets louder in oxygen and turns into the barking dog trick.",
  ),
  recipe(
    "glass",
    "alkali",
    "silverMirror",
    "The glassware earns a shiny mirror finish in game-logic chemistry.",
  ),
  recipe(
    "cloud",
    "glowStick",
    "glowingCloud",
    "The mist catches the glow and becomes a luminous cloud.",
  ),
  recipe(
    "water",
    "soot",
    "rustPatch",
    "The damp black residue stands in for a rusty corrosion patch.",
  ),
  recipe(
    "copperSalt",
    "carbonDioxide",
    "greenPatina",
    "Copper chemistry meets carbon dioxide and forms a green patina.",
  ),
  recipe(
    "graphene",
    "electricity",
    "conductivitySpark",
    "A sheet of carbon carries charge with a crisp blue spark.",
  ),
  recipe(
    "yellowFlameTest",
    "greenFire",
    "rainbowFlame",
    "The flame-test colours stack into a showy rainbow flame.",
  ),
  recipe(
    "rainbowFlame",
    "cosmicFinale",
    "cosmicFinale",
    "The finale repeats with even louder colours.",
  ),
];

const recipeMap = new Map(recipes.map((entry) => [entry.key, entry]));
const categories = [
  ...new Set(Object.values(items).map((item) => item.category)),
].sort();

const state = loadState();
const elements = {
  grid: document.querySelector("#inventory-grid"),
  log: document.querySelector("#reaction-log"),
  search: document.querySelector("#search-input"),
  dropZone: document.querySelector("#drop-zone"),
  slotA: document.querySelector("#slot-a"),
  slotB: document.querySelector("#slot-b"),
  combine: document.querySelector("#combine-button"),
  message: document.querySelector("#reaction-message"),
  discovered: document.querySelector("#discovered-count"),
  reactionCount: document.querySelector("#reaction-count"),
  categoryCount: document.querySelector("#category-count"),
  hint: document.querySelector("#hint-button"),
  hintCooldown: document.querySelector("#hint-cooldown"),
  reset: document.querySelector("#reset-button"),
  allView: document.querySelector("#all-view-button"),
  groupedView: document.querySelector("#grouped-view-button"),
  tabElements: document.querySelector("#tab-elements"),
  tabReactions: document.querySelector("#tab-reactions"),
  toast: document.querySelector("#toast"),
  canvas: document.querySelector("#particle-canvas"),
};

let selected = [];
let toastTimer = 0;
let particles = [];
let animationHandle = 0;
let recentlyUnlockedId = "";
let unlockGlowTimer = 0;

const categoryIcons = {
  Atoms: "atom",
  Bio: "dna",
  Cosmic: "orbit",
  Eco: "leaf",
  Energy: "flame",
  Finale: "trophy",
  Forces: "zap",
  Gases: "cloud",
  Ionic: "circle-dot",
  "Lab Oddities": "biohazard",
  Materials: "gem",
  Molecules: "hexagon",
  Observations: "eye",
  Reactions: "refresh-cw",
  "Sci-Fi": "radar",
  Solutions: "flask-conical",
  Spectacle: "sparkles",
  States: "thermometer",
  Tech: "cpu",
};

render();
resizeCanvas();
updateHintButton();
window.addEventListener("resize", resizeCanvas);
window.setInterval(updateHintButton, 1000);

elements.search.addEventListener("input", renderInventory);
elements.combine.addEventListener("click", combineSelected);
elements.slotA.addEventListener("click", () => clearSlot(0));
elements.slotB.addEventListener("click", () => clearSlot(1));
elements.hint.addEventListener("click", showHint);
elements.reset.addEventListener("click", resetProgress);
elements.allView.addEventListener("click", () => setShelfView("all"));
elements.groupedView.addEventListener("click", () => setShelfView("grouped"));
elements.tabElements.addEventListener("click", () => setTab("elements"));
elements.tabReactions.addEventListener("click", () => setTab("reactions"));

elements.dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  elements.dropZone.classList.add("is-dragging");
});

elements.dropZone.addEventListener("dragleave", () => {
  elements.dropZone.classList.remove("is-dragging");
});

elements.dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  elements.dropZone.classList.remove("is-dragging");
  const id = event.dataTransfer.getData("text/plain");
  if (state.discovered.includes(id)) {
    addSelection(id);
  }
});

function recipe(first, second, result, note) {
  return {
    first,
    second,
    result,
    note,
    key: makeKey(first, second),
  };
}

function makeKey(first, second) {
  return [first, second].sort().join("|");
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.discovered) && Array.isArray(saved.log)) {
      return {
        discovered: [...new Set([...initialIds, ...saved.discovered])],
        log: saved.log,
        nextHintAt: Number.isFinite(saved.nextHintAt) ? saved.nextHintAt : 0,
        shelfView:
          saved.shelfView === "grouped" || saved.shelfView === "list"
            ? "grouped"
            : "all",
      };
    }
  } catch (error) {
    console.warn("Could not load progress", error);
  }

  return {
    discovered: [...initialIds],
    log: [],
    nextHintAt: 0,
    shelfView: "all",
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  renderInventory();
  renderLog();
  renderSlots();
  renderStats();
  refreshIcons();
}

function renderInventory() {
  const query = elements.search.value.trim().toLowerCase();
  const discovered = state.discovered
    .map((id) => ({ id, ...items[id] }))
    .filter((item) => {
      return (
        item.name.toLowerCase().includes(query) ||
        item.symbol.toLowerCase().includes(query) ||
        item.fact.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });

  elements.grid.classList.toggle(
    "is-grouped-view",
    state.shelfView === "grouped",
  );
  elements.grid.classList.toggle("is-all-view", state.shelfView !== "grouped");
  updateShelfViewButtons();

  if (state.shelfView === "grouped") {
    renderInventoryGrouped(
      [...discovered].sort(
        (a, b) =>
          a.category.localeCompare(b.category) || a.name.localeCompare(b.name),
      ),
    );
  } else {
    const alphabetical = [...discovered].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    elements.grid.replaceChildren(...alphabetical.map(createItemCard));
  }

  refreshIcons();
}

function renderInventoryGrouped(discovered) {
  const groups = new Map();
  for (const item of discovered) {
    if (!groups.has(item.category)) {
      groups.set(item.category, []);
    }
    groups.get(item.category).push(item);
  }

  const sections = [...groups.entries()].map(([category, groupItems]) => {
    const section = document.createElement("section");
    section.className = "category-group";

    const heading = document.createElement("h2");
    heading.className = "category-heading";

    const icon = document.createElement("i");
    icon.dataset.lucide = categoryIcons[category] || "sparkle";
    icon.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = category;

    const count = document.createElement("span");
    count.className = "category-count";
    count.textContent = String(groupItems.length);

    heading.append(icon, label, count);

    const list = document.createElement("div");
    list.className = "category-grid";
    list.append(...groupItems.map(createItemCard));

    section.append(heading, list);
    return section;
  });

  if (!sections.length) {
    const empty = document.createElement("p");
    empty.className = "log-note";
    empty.textContent = "No discoveries match this search.";
    elements.grid.replaceChildren(empty);
    return;
  }

  elements.grid.replaceChildren(...sections);
}

function createItemCard(item) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "item-card";
  card.draggable = true;
  card.dataset.id = item.id;
  card.setAttribute("aria-label", `${item.name}. ${item.fact}`);
  if (selected.includes(item.id)) {
    card.classList.add("is-selected");
  }
  if (recentlyUnlockedId === item.id) {
    card.classList.add("is-new-unlock");
  }

  const symbol = document.createElement("span");
  symbol.className = "item-symbol";
  symbol.textContent = item.symbol;
  symbol.style.background = item.color;

  const info = document.createElement("span");
  info.className = "item-info";

  const name = document.createElement("span");
  name.className = "item-name";
  name.textContent = item.name;

  const meta = document.createElement("span");
  meta.className = "item-category";

  const categoryIcon = document.createElement("i");
  categoryIcon.className = "item-category-icon";
  categoryIcon.dataset.lucide = categoryIcons[item.category] || "sparkle";
  categoryIcon.setAttribute("aria-hidden", "true");

  const categoryText = document.createElement("span");
  categoryText.textContent = item.category;
  meta.append(categoryIcon, categoryText);

  const fact = document.createElement("span");
  fact.className = "item-fact";
  fact.textContent = item.fact;

  info.append(name, meta, fact);
  card.append(symbol, info);
  card.addEventListener("click", () => addSelection(item.id));
  card.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", item.id);
    event.dataTransfer.effectAllowed = "copy";
  });

  return card;
}

function renderLog() {
  const entries = state.log.map((entry) => {
    const row = document.createElement("article");
    row.className = "log-entry";

    const formula = document.createElement("div");
    formula.className = "log-formula";
    formula.textContent = `${items[entry.first].name} + ${items[entry.second].name} = ${items[entry.result].name}`;

    const note = document.createElement("div");
    note.className = "log-note";
    note.textContent = entry.note;

    row.append(formula, note);
    return row;
  });

  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "log-note";
    empty.textContent = "Successful reactions will appear here.";
    elements.log.replaceChildren(empty);
    return;
  }

  elements.log.replaceChildren(...entries.reverse());
}

function renderSlots() {
  updateSlot(elements.slotA, selected[0], "A", "Pick one");
  updateSlot(elements.slotB, selected[1], "B", "Pick another");
  elements.combine.disabled = selected.length !== 2;
  renderInventory();
}

function updateSlot(slot, id, fallbackSymbol, fallbackName) {
  const symbol = slot.querySelector(".slot-symbol");
  const name = slot.querySelector(".slot-name");

  if (!id) {
    slot.classList.remove("has-item");
    symbol.textContent = fallbackSymbol;
    symbol.style.background = "";
    name.textContent = fallbackName;
    return;
  }

  slot.classList.add("has-item");
  symbol.textContent = items[id].symbol;
  symbol.style.background = items[id].color;
  name.textContent = items[id].name;
}

function renderStats() {
  elements.discovered.textContent = `${state.discovered.length}/${Object.keys(items).length}`;
  elements.reactionCount.textContent = state.log.length;
  elements.categoryCount.textContent = new Set(
    state.discovered.map((id) => items[id].category),
  ).size;
}

function setShelfView(view) {
  state.shelfView = view === "grouped" ? "grouped" : "all";
  saveState();
  renderInventory();
}

function updateShelfViewButtons() {
  const isGrouped = state.shelfView === "grouped";
  elements.allView.classList.toggle("is-active", !isGrouped);
  elements.groupedView.classList.toggle("is-active", isGrouped);
  elements.allView.setAttribute("aria-pressed", String(!isGrouped));
  elements.groupedView.setAttribute("aria-pressed", String(isGrouped));
}

function addSelection(id) {
  if (!state.discovered.includes(id)) {
    return;
  }

  if (selected.includes(id) && selected.length === 1) {
    selected = [];
  } else if (selected.includes(id)) {
    selected = selected.filter((selectedId) => selectedId !== id);
  } else if (selected.length < 2) {
    selected.push(id);
  } else {
    selected = [selected[1], id];
  }

  setMessage("Ready when the two slots look interesting.", "");
  renderSlots();
}

function clearSlot(index) {
  selected.splice(index, 1);
  renderSlots();
}

function combineSelected() {
  if (selected.length !== 2) {
    return;
  }

  const [first, second] = selected;
  const match = recipeMap.get(makeKey(first, second));
  if (!match) {
    setMessage("Nothing stable formed. Try a different pairing.", "fail");
    burst([items[first].color, items[second].color], 26);
    selected = [];
    renderSlots();
    return;
  }

  const alreadyKnown = state.discovered.includes(match.result);
  if (!alreadyKnown) {
    state.discovered.push(match.result);
    prepareUnlockSpotlight(match.result);
  }

  state.log.push({
    first,
    second,
    result: match.result,
    note: match.note,
  });

  saveState();
  setMessage(`${items[match.result].name}. ${match.note}`, "success");
  showToast(
    alreadyKnown ? "Reaction repeated" : `Unlocked ${items[match.result].name}`,
  );
  burst(
    [items[first].color, items[second].color, items[match.result].color],
    alreadyKnown ? 56 : 88,
  );
  selected = [];
  render();
  if (!alreadyKnown) {
    spotlightUnlockedItem(match.result);
  }
}

function showHint() {
  if (!canUseHint()) {
    const remaining = Math.ceil((state.nextHintAt - Date.now()) / 1000);
    showToast(`Next hint in ${formatCooldown(remaining)}`);
    return;
  }

  const possible = recipes.find((entry) => {
    const hasFirst = state.discovered.includes(entry.first);
    const hasSecond = state.discovered.includes(entry.second);
    const missingResult = !state.discovered.includes(entry.result);
    return hasFirst && hasSecond && missingResult;
  });

  if (!possible) {
    setMessage(
      "No obvious hints left. Revisit the reaction log for finale routes.",
      "",
    );
    showToast("All current hints are exhausted");
    return;
  }

  setMessage(
    `Hint: try ${items[possible.first].name} with ${items[possible.second].name}.`,
    "",
  );
  state.nextHintAt = Date.now() + HINT_COOLDOWN_MS;
  saveState();
  updateHintButton();
}

function resetProgress() {
  const confirmed = window.confirm("Reset all Element Forge progress?");
  if (!confirmed) {
    return;
  }

  state.discovered = [...initialIds];
  state.log = [];
  state.nextHintAt = 0;
  selected = [];
  saveState();
  setMessage(
    "Progress reset. Fresh lab bench, same questionable supervision.",
    "",
  );
  render();
}

function prepareUnlockSpotlight(id) {
  recentlyUnlockedId = id;
  window.clearTimeout(unlockGlowTimer);
  elements.search.value = "";
  setTab("elements");
}

function spotlightUnlockedItem(id) {
  const card = elements.grid.querySelector(`.item-card[data-id="${id}"]`);
  if (!card) {
    return;
  }

  card.scrollIntoView({
    block: "nearest",
    inline: "nearest",
    behavior: "smooth",
  });

  unlockGlowTimer = window.setTimeout(() => {
    if (recentlyUnlockedId === id) {
      recentlyUnlockedId = "";
      renderInventory();
    }
  }, 1200);
}

function canUseHint() {
  return Date.now() >= state.nextHintAt;
}

function updateHintButton() {
  const remainingMs = Math.max(0, state.nextHintAt - Date.now());
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const isCoolingDown = remainingSeconds > 0;

  elements.hint.disabled = isCoolingDown;
  elements.hint.classList.toggle("is-cooling-down", isCoolingDown);
  elements.hint.setAttribute(
    "aria-label",
    isCoolingDown
      ? `Hint available in ${formatCooldown(remainingSeconds)}`
      : "Show a hint",
  );
  elements.hint.title = isCoolingDown
    ? `Hint available in ${formatCooldown(remainingSeconds)}`
    : "Hint";
  elements.hintCooldown.textContent = isCoolingDown
    ? formatCooldown(remainingSeconds)
    : "";
}

function formatCooldown(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function refreshIcons() {
  if (window.lucide?.createIcons) {
    window.lucide.createIcons({
      attrs: {
        "stroke-width": 2.4,
      },
    });
  }
}

function setTab(tab) {
  const showElements = tab === "elements";
  elements.tabElements.classList.toggle("is-active", showElements);
  elements.tabReactions.classList.toggle("is-active", !showElements);
  elements.tabElements.setAttribute("aria-selected", String(showElements));
  elements.tabReactions.setAttribute("aria-selected", String(!showElements));
  elements.grid.classList.toggle("is-hidden", !showElements);
  elements.log.classList.toggle("is-hidden", showElements);
}

function setMessage(text, type) {
  elements.message.textContent = text;
  elements.message.classList.toggle("success", type === "success");
  elements.message.classList.toggle("fail", type === "fail");
}

function showToast(text) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = text;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2200);
}

function resizeCanvas() {
  const rect = elements.dropZone.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  elements.canvas.width = Math.max(1, Math.floor(rect.width * scale));
  elements.canvas.height = Math.max(1, Math.floor(rect.height * scale));
  elements.canvas.style.width = `${rect.width}px`;
  elements.canvas.style.height = `${rect.height}px`;
  const context = elements.canvas.getContext("2d");
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function burst(colors, count) {
  resizeCanvas();
  const rect = elements.dropZone.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 7;
    particles.push({
      x: centerX,
      y: centerY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      life: 46 + Math.random() * 32,
      maxLife: 78,
      size: 3 + Math.random() * 8,
      color: colors[index % colors.length],
    });
  }

  if (!animationHandle) {
    animateParticles();
  }
}

function animateParticles() {
  const context = elements.canvas.getContext("2d");
  const rect = elements.dropZone.getBoundingClientRect();
  context.clearRect(0, 0, rect.width, rect.height);

  particles = particles
    .map((particle) => ({
      ...particle,
      x: particle.x + particle.vx,
      y: particle.y + particle.vy,
      vy: particle.vy + 0.11,
      vx: particle.vx * 0.985,
      life: particle.life - 1,
    }))
    .filter((particle) => particle.life > 0);

  for (const particle of particles) {
    const alpha = Math.max(0, particle.life / particle.maxLife);
    context.globalAlpha = alpha;
    context.fillStyle = particle.color;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
    context.fill();
  }

  context.globalAlpha = 1;

  if (particles.length) {
    animationHandle = window.requestAnimationFrame(animateParticles);
  } else {
    window.cancelAnimationFrame(animationHandle);
    animationHandle = 0;
    context.clearRect(0, 0, rect.width, rect.height);
  }
}
