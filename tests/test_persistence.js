const fs = require('fs');
const html = fs.existsSync('src/index.src.html') ? fs.readFileSync('src/index.src.html', 'utf8') : fs.readFileSync('index.html', 'utf8');

// Mock localStorage
const store = {};
const mockLocalStorage = {
  getItem: (k) => store[k] || null,
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: (k) => { delete store[k]; }
};

// Extract DEFAULT_CONFIG
const defConfigMatch = html.match(/const DEFAULT_CONFIG = (\{[\s\S]*?\n    \};)/);
if (!defConfigMatch) {
  console.error('Failed to extract DEFAULT_CONFIG');
  process.exit(1);
}
let DEFAULT_CONFIG;
eval('DEFAULT_CONFIG = ' + defConfigMatch[1]);

// Extract loadSiteConfig and saveSiteConfig
const loadMatch = html.match(/function loadSiteConfig\(\) \{[\s\S]*?\n    \}/);
const saveMatch = html.match(/function saveSiteConfig\(config\) \{[\s\S]*?\n    \}/);

let activeSiteConfig;
let GALLERY_DATA;
function applyConfigToDOM() {}

let loadSiteConfig;
let saveSiteConfig;
const localStorage = mockLocalStorage;

eval('loadSiteConfig = ' + loadMatch[0]);
eval('saveSiteConfig = ' + saveMatch[0]);

console.log('Testing persistence logic...');

// Test 1: Empty storage returns DEFAULT_CONFIG
const initConfig = loadSiteConfig();
if (initConfig.hero !== DEFAULT_CONFIG.hero) {
  console.error('Test 1 Failed: initial hero should match DEFAULT_CONFIG');
  process.exit(1);
}
console.log('Test 1 Passed: default config loaded when storage is empty');

// Test 2: User saves custom designs
const customConfig = {
  version: DEFAULT_CONFIG.version,
  hero: "assets/img/Polera_001.webp",
  about: "assets/img/Polera_002.webp",
  products: {
    poleras: "assets/img/Polera_003.webp",
    polerones: "assets/img/Polera_004.webp",
    buzos: "assets/img/Polera_005.webp",
    gorras: "assets/img/Polera_006.webp",
    bolsas: "assets/img/Polera_007.webp",
    corporativos: "assets/img/Polera_008.webp"
  },
  gallery: [
    {
      id: 9999,
      title: "Mi Polera Personalizada",
      category: "poleras",
      categoryLabel: "Poleras",
      description: "Diseño propio del cliente",
      image: "assets/img/Polera_010.webp"
    }
  ],
  texts: DEFAULT_CONFIG.texts
};

saveSiteConfig(customConfig);

// Test 3: Page is refreshed (loadSiteConfig is called afresh)
const reloadedConfig = loadSiteConfig();

if (reloadedConfig.hero !== "assets/img/Polera_001.webp") {
  console.error('Test 3 Failed: Hero image was reverted to default! Expected custom, got:', reloadedConfig.hero);
  process.exit(1);
}

if (reloadedConfig.products.poleras !== "assets/img/Polera_003.webp") {
  console.error('Test 3 Failed: Product image was reverted to default! Expected custom, got:', reloadedConfig.products.poleras);
  process.exit(1);
}

if (reloadedConfig.gallery.length !== 1 || reloadedConfig.gallery[0].title !== "Mi Polera Personalizada") {
  console.error('Test 3 Failed: Gallery was reverted to default 18 items! Expected 1 custom item, got:', reloadedConfig.gallery.length);
  process.exit(1);
}

// Test 4: Check if config saved without explicit version still loads properly
delete customConfig.version;
mockLocalStorage.setItem('novaprint_site_config', JSON.stringify(customConfig));
const reloadedLegacy = loadSiteConfig();
if (reloadedLegacy.hero !== "assets/img/Polera_001.webp" || reloadedLegacy.gallery.length !== 1) {
  console.error('Test 4 Failed: Legacy saved data without version property failed to load!');
  process.exit(1);
}
console.log('Test 4 Passed: Config without version property loaded correctly without resurrecting defaults');

console.log('ALL PERSISTENCE TESTS PASSED SUCCESSFULLY! No defaults resurrected.');
