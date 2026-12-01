/**
 * Canonical Car Cover Size, Model, and Price List
 * Sourced directly from Hi_Life_Car_Cover_Size_and_Price_List.xlsx
 */

const SHARED_GALLERY = [
  "/products/camo-car-shopfront.jpg",
  "/products/camo-car-full-sidefit.jpg",
  "/products/camo-car-daylight.jpg",
  "/products/camo-car-rain-monsoon.jpg",
  "/products/camo-packaging-bag.jpg",
  "/products/camo-packaging-full.jpg"
];

const SHARED_FEATURES = [
  "130 GSM - 3 Layer Non Woven Fabric",
  "Breathable Airflow Technology",
  "3 Level Reinforced Stitching",
  "Tough and tear-resistant",
  "High water resistance with breathable porous texture",
  "Shields against rain, dust, UV rays, scratches"
];

export const EXCEL_SIZE_CHART = [
  { size: "H-0", models: "ZEN, AUTO, MARUTI 800", price: 1600 },
  { size: "H-1", models: "SANTRO-XING, ESTILO, SPARK, BEAT, I-10, A-STAR, ALTO 800, OLD WAGONR 2008, REDIGO, EON, ALTO K-10 (2022)", price: 1700 },
  { size: "H-2", models: "SWIFT (2010-2015-2018, 2022), BRIO, GETZ, INDICA-VISTA, ETIOS-LIVA, PULSE, CELERIO, CELERIO 22, GRAND I-10, NIOS, KWID, KWID 2019, DASTUN-GO, IGNIS, IGNIS-2022, SANTRO 2018, S-PRESSO", price: 1800 },
  { size: "H2XL", models: "PUNTO, POLO, FIGO, OLD-JAZZ, PALIO, FABIA, SAIL-UVA, OLD I20, TATA BOLT, TIAGO, TIAGO 2021", price: 1800 },
  { size: "H2XXL", models: "RITZ, MICRA, NEW-WAGONR (2008-15), STEEN GRAY", price: 1800 },
  { size: "H2XXXL", models: "NEW DZIRE, TATA ZEST, XCENT, ASPIRE, INDIGO, TIGOR, AURA, AMAZE", price: 1800 },
  { size: "H-3(s)", models: "ELITE-I20, I20 (2020-24), NEW BOLENO, BOLENO (2022), NEW JAZZ, VERITO-VIBE, I-20 ACTIVE, DATSUN-GOPLUS, FREESTYLE, GLANZA, ETIOS-CROSS, ALTROZ, I20 (2020), I20 (N LINE), PUNCH, FRONX", price: 1850 },
  { size: "H-3XL", models: "BIG UNIVERSAL (FIESTA, MANZA, LINEA, OLD BALENO, SX4, SUNNY, RAPID, VENTO, AVEO, SAIL, ETIOS, SCALA, CIAZ, AUDI-A3, FLUDIC VERNA (2017-2019-2023), HONDA CITY I-VTEC, I-DTEC (2017, 2019, 2020, 2022), YARIS, SLAVIA, VIRTUS)", price: 1900 },
  { size: "H-4", models: "ACCORD, SONATA, CAMERY, SUBERB, SKODA, LAURA, OPTRA, COROLLA, OCTIVA, CIVIC, JEETA, ELENTRA, CRUZE", price: 2000 },
  { size: "H-5", models: "ECCO", price: 2100 },
  { size: "H-6", models: "SUMO, BOLERO, MARSHAL, GYPSY, TUV-300, JEEP COMPASS, ERTIGA 2018, ERTIGA (2022), KICKS, KIA SELTOS, THAR, THAR (2022), MARUTI XL6, BOLERO NEO, ALCAZAR, GRAND VITARA, TOYOTA HYRYDER, TUCSON, JIMNY", price: 2300 },
  { size: "H-6(s)", models: "ECO SPORT, DUSTER, ERTIGA, S-CROSS, TERRANO, TATA NEXON, BREZZA, BREZZA (2022), CAPTURE, BRV, WRV, NUVA SPORT, XUV-300, VENUE, TRIBER, CRETA, CRETA 2021, SONET, URBAN CRUZER, NISSAN MAGNITE, SKODA KUSHAQ, MG ASTOR, KIGER, TAIGUN, T-ROC, CITROEN C3, HONDA ELEVATE", price: 2200 },
  { size: "H-6XL", models: "INNOVA, TAVERA, QUALIS, SUMO VICTA, SUMO GOLD, SCORPIO, QUANTO", price: 2300 },
  { size: "H-6XXL", models: "SAFARI, SAFARI STORME, SAFARI (2021), XUV-500, BOLERO XL, ENJOY, XYLO, TATA ARIA, SUZUKI VITARA, TATA SIERRA, HARRIER, AUDI Q3, LODGY, MG HECTOR, XUV-700, KIA CARENS, CITROEN C5", price: 2300 },
  { size: "H-7", models: "FORTUNER, NEW FORTUNER, ENDEAVOUR, NEW ENDEAVOUR, PAZERO, PRADO, SANTAFE, CAPTIVA, CRV, INNOVA CRYSTA, AUDI Q7, TATA HEXA, MARAZZO, MG HECTOR (PLUS), SCORPIO-N (2022), INNOVA HYCROSS, INVICTO", price: 2500 },
  { size: "H-7XL", models: "CARNIVAL, GLOTER", price: 2600 },
  { size: "Standard", models: "OLD SWIFT, INDICA", price: 1800 },
  { size: "Standard (Van)", models: "VAN", price: 1700 },
  { size: "Standard (Auto)", models: "AUTO", price: 1700 },
  { size: "Standard (Nano)", models: "NANO", price: 1700 }
];

export const EXCEL_BRANDS = [
  {
    id: "maruti-suzuki",
    name: "Maruti Suzuki",
    country: "India / Japan",
    tagline: "Everyday reliability needs everyday protection",
    description: "Custom-measured Hi-Life car covers for Maruti Suzuki vehicles across all official cover sizes from H-0 to H-7.",
    models: [
      { id: "zen", name: "Zen", size: "H-0", price: 1600, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "maruti-800", name: "Maruti 800", size: "H-0", price: 1600, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "estilo", name: "Estilo", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "a-star", name: "A-Star", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "alto-800", name: "Alto 800", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "alto-k10-2022", name: "Alto K-10 (2022)", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "old-wagonr-2008", name: "Old WagonR 2008", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "new-wagonr-2008-15", name: "New WagonR (2008-15)", size: "H2XXL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "steen-gray", name: "Steen Gray (Stingray)", size: "H2XXL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "old-swift", name: "Old Swift", size: "Standard", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-street-profile.jpg" },
      { id: "swift-2010-2022", name: "Swift (2010-2015-2018, 2022)", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-street-profile.jpg" },
      { id: "celerio", name: "Celerio", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "celerio-22", name: "Celerio 22", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "ignis", name: "Ignis", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "ignis-2022", name: "Ignis-2022", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "s-presso", name: "S-Presso", size: "H-2", price: 1800, bodyType: "Mini SUV", image: "/products/camo-car-daylight.jpg" },
      { id: "ritz", name: "Ritz", size: "H2XXL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "new-dzire", name: "New Dzire", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "old-baleno", name: "Old Baleno", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "new-baleno", name: "New Boleno", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "baleno-2022", name: "Boleno (2022)", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "fronx", name: "Fronx", size: "H-3(s)", price: 1850, bodyType: "Crossover", image: "/products/camo-car-daylight.jpg" },
      { id: "sx4", name: "SX4", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "ciaz", name: "Ciaz", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "ecco", name: "Ecco (Eeco)", size: "H-5", price: 2100, bodyType: "MPV / Van", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "s-cross", name: "S-Cross", size: "H-6(s)", price: 2200, bodyType: "Crossover", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "brezza", name: "Brezza", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "brezza-2022", name: "Brezza (2022)", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "ertiga", name: "Ertiga", size: "H-6(s)", price: 2200, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "ertiga-2018", name: "Ertiga 2018", size: "H-6", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "ertiga-2022", name: "Ertiga (2022)", size: "H-6", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "gypsy", name: "Gypsy", size: "H-6", price: 2300, bodyType: "4x4 SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "maruti-xl6", name: "Maruti XL6", size: "H-6", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "grand-vitara", name: "Grand Vitara", size: "H-6", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "suzuki-vitara", name: "Suzuki Vitara", size: "H-6XXL", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "jimny", name: "Jimny", size: "H-6", price: 2300, bodyType: "4x4 SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "invicto", name: "Invicto", size: "H-7", price: 2500, bodyType: "Full-Size MPV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "hyundai",
    name: "Hyundai",
    country: "South Korea",
    tagline: "Precision-tailored Hyundai protection across all generations",
    description: "Custom-fitted Hi-Life covers for Hyundai hatchbacks, sedans, and SUVs priced strictly by official size grade.",
    models: [
      { id: "santro-xing", name: "Santro-Xing", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "i-10", name: "i-10", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "eon", name: "Eon", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "getz", name: "Getz", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "grand-i10", name: "Grand i-10", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "nios", name: "Nios", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "santro-2018", name: "Santro 2018", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "old-i20", name: "Old i20", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "xcent", name: "Xcent", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "aura", name: "Aura", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "elite-i20", name: "Elite-i20", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "i20-active", name: "i-20 Active", size: "H-3(s)", price: 1850, bodyType: "Crossover", image: "/products/camo-car-daylight.jpg" },
      { id: "i20-2020", name: "i20 (2020)", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "i20-2020-24", name: "i20 (2020-24)", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "i20-n-line", name: "i20 (N Line)", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "fludic-verna", name: "Fludic Verna (2017-2019-2023)", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "sonata", name: "Sonata", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "elantra", name: "Elentra (Elantra)", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "venue", name: "Venue", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "creta", name: "Creta", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "creta-2021", name: "Creta 2021", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "alcazar", name: "Alcazar", size: "H-6", price: 2300, bodyType: "6/7-Seater SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "tucson", name: "Tucson", size: "H-6", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "santafe", name: "Santafe (Santa Fe)", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "tata",
    name: "Tata Motors",
    country: "India",
    tagline: "Built tough in India, shielded by Hi-Life armor",
    description: "Official size-matched covers for Tata Nano, Tiago, Altroz, Punch, Nexon, Harrier, and Safari.",
    models: [
      { id: "nano", name: "Nano", size: "Standard", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "indica", name: "Indica", size: "Standard", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "indica-vista", name: "Indica-Vista", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "tata-bolt", name: "Tata Bolt", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "tiago", name: "Tiago", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "tiago-2021", name: "Tiago 2021", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "tata-zest", name: "Tata Zest", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "indigo", name: "Indigo", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "tigor", name: "Tigor", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "altroz", name: "Altroz", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "punch", name: "Punch", size: "H-3(s)", price: 1850, bodyType: "Micro SUV", image: "/products/camo-car-daylight.jpg" },
      { id: "manza", name: "Manza", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "tata-nexon", name: "Tata Nexon", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "sumo", name: "Sumo", size: "H-6", price: 2300, bodyType: "SUV / MUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "sumo-victa", name: "Sumo Victa", size: "H-6XL", price: 2300, bodyType: "SUV / MUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "sumo-gold", name: "Sumo Gold", size: "H-6XL", price: 2300, bodyType: "SUV / MUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "safari", name: "Safari", size: "H-6XXL", price: 2300, bodyType: "Full-Size SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "safari-storme", name: "Safari Storme", size: "H-6XXL", price: 2300, bodyType: "Full-Size SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "safari-2021", name: "Safari (2021)", size: "H-6XXL", price: 2300, bodyType: "Full-Size SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "tata-aria", name: "Tata Aria", size: "H-6XXL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "tata-sierra", name: "Tata Sierra", size: "H-6XXL", price: 2300, bodyType: "SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "harrier", name: "Harrier", size: "H-6XXL", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "tata-hexa", name: "Tata Hexa", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "mahindra",
    name: "Mahindra",
    country: "India",
    tagline: "Rugged SUV protection tailored to Mahindra contours",
    description: "Heavy-duty 3-layer covers for Thar, Scorpio, Bolero, XUV300, XUV500, XUV700, and Marazzo.",
    models: [
      { id: "verito-vibe", name: "Verito-Vibe", size: "H-3(s)", price: 1850, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "nuva-sport", name: "Nuva Sport", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "xuv-300", name: "XUV-300", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "bolero", name: "Bolero", size: "H-6", price: 2300, bodyType: "Rugged SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "bolero-neo", name: "Bolero Neo", size: "H-6", price: 2300, bodyType: "Rugged SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "bolero-xl", name: "Bolero XL", size: "H-6XXL", price: 2300, bodyType: "Rugged SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "marshal", name: "Marshal", size: "H-6", price: 2300, bodyType: "Rugged SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "tuv-300", name: "TUV-300", size: "H-6", price: 2300, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "thar", name: "Thar", size: "H-6", price: 2300, bodyType: "4x4 SUV", image: "/products/camo-car-daylight.jpg" },
      { id: "thar-2022", name: "Thar (2022)", size: "H-6", price: 2300, bodyType: "4x4 SUV", image: "/products/camo-car-daylight.jpg" },
      { id: "scorpio", name: "Scorpio", size: "H-6XL", price: 2300, bodyType: "Rugged SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "quanto", name: "Quanto", size: "H-6XL", price: 2300, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "xuv-500", name: "XUV-500", size: "H-6XXL", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "xylo", name: "Xylo", size: "H-6XXL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "xuv-700", name: "XUV-700", size: "H-6XXL", price: 2300, bodyType: "Premium SUV", image: "/products/camo-car-shopfront.jpg" },
      { id: "marazzo", name: "Marazzo", size: "H-7", price: 2500, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "scorpio-n-2022", name: "Scorpio-N (2022)", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-night-view.jpg" }
    ]
  },
  {
    id: "toyota",
    name: "Toyota",
    country: "Japan",
    tagline: "Legendary reliability preserved by Hi-Life precision",
    description: "Custom-fit covers for Etios, Glanza, Urban Cruiser, Hyryder, Innova, Crysta, Hycross, and Fortuner.",
    models: [
      { id: "etios-liva", name: "Etios-Liva", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "glanza", name: "Glanza", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "etios-cross", name: "Etios-Cross", size: "H-3(s)", price: 1850, bodyType: "Crossover", image: "/products/camo-car-daylight.jpg" },
      { id: "etios", name: "Etios", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "yaris", name: "Yaris", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "camery", name: "Camery (Camry)", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "corolla", name: "Corolla", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "urban-cruzer", name: "Urban Cruzer", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "toyota-hyryder", name: "Toyota Hyryder", size: "H-6", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "innova", name: "Innova", size: "H-6XL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "qualis", name: "Qualis", size: "H-6XL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "innova-crysta", name: "Innova Crysta", size: "H-7", price: 2500, bodyType: "Full-Size MPV", image: "/products/camo-car-shopfront.jpg" },
      { id: "innova-hycross", name: "Innova Hycross", size: "H-7", price: 2500, bodyType: "Full-Size MPV", image: "/products/camo-car-shopfront.jpg" },
      { id: "fortuner", name: "Fortuner", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" },
      { id: "new-fortuner", name: "New Fortuner", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" },
      { id: "prado", name: "Prado", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "honda",
    name: "Honda",
    country: "Japan",
    tagline: "Showroom-fresh protection for every Honda model",
    description: "Tailored covers for Brio, Jazz, Amaze, City, WR-V, BR-V, Elevate, Civic, Accord, and CR-V.",
    models: [
      { id: "brio", name: "Brio", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "old-jazz", name: "Old-Jazz", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "amaze", name: "Amaze", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "new-jazz", name: "New Jazz", size: "H-3(s)", price: 1850, bodyType: "Premium Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "honda-city", name: "Honda City i-VTEC / i-DTEC (2017-2022)", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "accord", name: "Accord", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "civic", name: "Civic", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "brv", name: "BRV", size: "H-6(s)", price: 2200, bodyType: "SUV / MPV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "wrv", name: "WRV", size: "H-6(s)", price: 2200, bodyType: "Crossover", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "honda-elevate", name: "Honda Elevate", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "crv", name: "CRV", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "kia",
    name: "Kia",
    country: "South Korea",
    tagline: "Precision-patterned protection for Kia SUVs & MPVs",
    description: "Official size-matched covers for Sonet, Seltos, Carens, and Carnival.",
    models: [
      { id: "sonet", name: "Sonet", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-daylight.jpg" },
      { id: "kia-seltos", name: "Kia Seltos", size: "H-6", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "kia-carens", name: "Kia Carens", size: "H-6XXL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "carnival", name: "Carnival", size: "H-7XL", price: 2600, bodyType: "Luxury MPV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "ford",
    name: "Ford",
    country: "USA",
    tagline: "Heavy-duty Hi-Life protection built Ford tough",
    description: "Custom covers for Figo, Aspire, Freestyle, Fiesta, EcoSport, and Endeavour.",
    models: [
      { id: "figo", name: "Figo", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "aspire", name: "Aspire", size: "H2XXXL", price: 1800, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "freestyle", name: "Freestyle", size: "H-3(s)", price: 1850, bodyType: "Crossover", image: "/products/camo-car-daylight.jpg" },
      { id: "fiesta", name: "Fiesta", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "eco-sport", name: "Eco Sport", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "endeavour", name: "Endeavour", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" },
      { id: "new-endeavour", name: "New Endeavour", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "renault",
    name: "Renault",
    country: "France",
    tagline: "Weatherproof protection for every Renault model",
    description: "Exact-size covers for Kwid, Pulse, Scala, Triber, Kiger, Duster, Captur, and Lodgy.",
    models: [
      { id: "kwid", name: "Kwid", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "kwid-2019", name: "Kwid 2019", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "pulse", name: "Pulse", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "scala", name: "Scala", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "duster", name: "Duster", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "capture", name: "Capture", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "triber", name: "Triber", size: "H-6(s)", price: 2200, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "kiger", name: "Kiger", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "lodgy", name: "Lodgy", size: "H-6XXL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" }
    ]
  },
  {
    id: "nissan-datsun",
    name: "Nissan & Datsun",
    country: "Japan",
    tagline: "Tailored protection for Nissan and Datsun vehicles",
    description: "Official size-matched covers for RediGO, Datsun GO/GO+, Micra, Sunny, Magnite, Terrano, and Kicks.",
    models: [
      { id: "redigo", name: "RediGO", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "datsun-go", name: "Datsun-GO", size: "H-2", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "micra", name: "Micra", size: "H2XXL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "datsun-goplus", name: "Datsun-GOPlus", size: "H-3(s)", price: 1850, bodyType: "MPV / MUV", image: "/products/camo-car-daylight.jpg" },
      { id: "sunny", name: "Sunny", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "terrano", name: "Terrano", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "nissan-magnite", name: "Nissan Magnite", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "kicks", name: "Kicks", size: "H-6", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" }
    ]
  },
  {
    id: "volkswagen-skoda",
    name: "Volkswagen & Skoda",
    country: "Germany / Czech",
    tagline: "Precision European fitment across VW & Skoda models",
    description: "Official size-matched covers for Polo, Fabia, Vento, Rapid, Virtus, Slavia, Taigun, Kushaq, T-Roc, Laura, Octavia, Jetta, and Superb.",
    models: [
      { id: "polo", name: "Polo", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "fabia", name: "Fabia", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "rapid", name: "Rapid", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "vento", name: "Vento", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "slavia", name: "Slavia", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "virtus", name: "Virtus", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "superb", name: "Suberb (Superb)", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "skoda", name: "Skoda", size: "H-4", price: 2000, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "laura", name: "Laura", size: "H-4", price: 2000, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "octavia", name: "Octiva (Octavia)", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "jetta", name: "Jeeta (Jetta)", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "skoda-kushaq", name: "Skoda Kushaq", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "taigun", name: "Taigun", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "t-roc", name: "T-Roc", size: "H-6(s)", price: 2200, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" }
    ]
  },
  {
    id: "mg",
    name: "MG Motor",
    country: "UK / India",
    tagline: "All-weather armor for MG Astor, Hector, Hector Plus, and Gloster",
    description: "Official size-matched covers for MG Motor SUVs.",
    models: [
      { id: "mg-astor", name: "MG Astor", size: "H-6(s)", price: 2200, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "mg-hector", name: "MG Hector", size: "H-6XXL", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "mg-hector-plus", name: "MG Hector (Plus)", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" },
      { id: "gloster", name: "Gloter (Gloster)", size: "H-7XL", price: 2600, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "chevrolet",
    name: "Chevrolet",
    country: "USA",
    tagline: "Durable all-weather protection for Chevrolet models",
    description: "Exact-size covers for Spark, Beat, Sail-UVA, Aveo, Sail, Optra, Cruze, Tavera, Enjoy, and Captiva.",
    models: [
      { id: "spark", name: "Spark", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "beat", name: "Beat", size: "H-1", price: 1700, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "sail-uva", name: "Sail-UVA", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "aveo", name: "Aveo", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "sail", name: "Sail", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "optra", name: "Optra", size: "H-4", price: 2000, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "cruze", name: "Cruze", size: "H-4", price: 2000, bodyType: "Executive Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "tavera", name: "Tavera", size: "H-6XL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "enjoy", name: "Enjoy", size: "H-6XXL", price: 2300, bodyType: "MPV / MUV", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "captiva", name: "Captiva", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "audi",
    name: "Audi",
    country: "Germany",
    tagline: "Precision protection for Audi A3, Q3, and Q7",
    description: "Official size-matched covers for Audi sedans and SUVs.",
    models: [
      { id: "audi-a3", name: "Audi-A3", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" },
      { id: "audi-q3", name: "Audi Q3", size: "H-6XXL", price: 2300, bodyType: "Compact SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "audi-q7", name: "Audi Q7", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "citroen",
    name: "Citroen",
    country: "France",
    tagline: "Custom protection for Citroen C3 and C5",
    description: "Official size-matched covers for Citroen models.",
    models: [
      { id: "citroen-c3", name: "Citroen C3", size: "H-6(s)", price: 2200, bodyType: "Hatchback / SUV", image: "/products/camo-car-daylight.jpg" },
      { id: "citroen-c5", name: "Citroen C5", size: "H-6XXL", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" }
    ]
  },
  {
    id: "fiat",
    name: "Fiat",
    country: "Italy",
    tagline: "Tailored protection for Punto, Palio, and Linea",
    description: "Official size-matched covers for Fiat models.",
    models: [
      { id: "punto", name: "Punto", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "palio", name: "Palio", size: "H2XL", price: 1800, bodyType: "Hatchback", image: "/products/camo-car-daylight.jpg" },
      { id: "linea", name: "Linea", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" }
    ]
  },
  {
    id: "jeep-mitsubishi",
    name: "Jeep & Mitsubishi",
    country: "USA / Japan",
    tagline: "Rugged 4x4 protection for Compass and Pajero",
    description: "Official size-matched covers for Jeep Compass and Mitsubishi Pajero.",
    models: [
      { id: "jeep-compass", name: "Jeep Compass", size: "H-6", price: 2300, bodyType: "Mid SUV", image: "/products/camo-car-rain-monsoon.jpg" },
      { id: "pazero", name: "Pazero (Pajero)", size: "H-7", price: 2500, bodyType: "Full-Size SUV", image: "/products/camo-car-shopfront.jpg" }
    ]
  },
  {
    id: "special-utility",
    name: "Auto, Van & Universal",
    country: "India",
    tagline: "Standard & Universal covers for Auto, Van, and Big Universal sedans",
    description: "Official size-matched covers for Auto, Van, and Big Universal sedans.",
    models: [
      { id: "auto-h0", name: "Auto (H-0)", size: "H-0", price: 1600, bodyType: "Three-Wheeler", image: "/products/camo-car-daylight.jpg" },
      { id: "auto-std", name: "Auto (Standard)", size: "Standard", price: 1700, bodyType: "Three-Wheeler", image: "/products/camo-car-daylight.jpg" },
      { id: "van-std", name: "Van", size: "Standard", price: 1700, bodyType: "Van", image: "/products/camo-car-full-sidefit.jpg" },
      { id: "big-universal", name: "Big Universal (Sedan)", size: "H-3XL", price: 1900, bodyType: "Sedan", image: "/products/camo-car-night-view.jpg" }
    ]
  }
];

export const EXCEL_CATALOG_PRODUCTS = EXCEL_BRANDS.flatMap((brand) =>
  brand.models.map((model) => ({
    id: `hilife-${brand.id}-${model.id}`,
    slug: `hilife-${brand.id}-${model.id}-car-cover`,
    name: `Hi-Life Car Cover for ${brand.name} ${model.name}`,
    brand: brand.name,
    brandId: brand.id,
    model: model.name,
    size: model.size,
    bodyType: model.bodyType,
    series: "Hi-Life Camouflage",
    price: model.price,
    sale: false,
    rating: 4.9,
    reviewsCount: 120,
    image: model.image,
    gallery: SHARED_GALLERY,
    features: SHARED_FEATURES,
    specs: {
      fit: `Size ${model.size} custom pattern for ${brand.name} ${model.name}`,
      weather: "Made for Indian weather: intense sun, monsoon rain, and dust",
      water: "Strongly resists rain. Fabric tested under IS 390:1975 standards",
      air: "Breathable fabric prevents heat and moisture buildup",
      lining: "Soft scratch-free inner lining safe for vehicle paint",
      handling: "Lightweight enough for single-person fitting with storage bag"
    }
  }))
);
