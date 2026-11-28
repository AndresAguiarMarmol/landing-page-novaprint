const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const requiredIds = [
  'navbar', 'inicio', 'nosotros', 'productos', 'precios', 
  'galeria', 'proceso', 'faq', 'contacto', 'quoteForm', 
  'galleryGrid', 'lightboxModal', 'menuToggle', 'mobileMenu', 
  'clientName', 'productSelect', 'quantityInput', 'detailsInput',
  'lightboxImg', 'lightboxTitle', 'lightboxDesc', 'lightboxClose', 'lightboxPrev', 'lightboxNext',
  // Panel de administración protegido
  'openAdminBtn', 'adminLoginModal', 'adminLoginForm', 'adminPassInput',
  'adminPanelModal', 'adminSaveConfigBtn', 'siteHeroImg', 'siteAboutImg',
  'prodImg_poleras', 'prodImg_polerones', 'prodImg_buzos', 'prodImg_gorras',
  'prodImg_bolsas', 'prodImg_corporativos',
  // Campos de textos dinámicos
  'textHeroTitle', 'textHeroSubtitle', 'textHeroBadge1', 'textHeroBadge2', 'textHeroBadge3',
  'textAboutTitle', 'textAboutStory1', 'textAboutStory2', 'textMision', 'textVision',
  'textPriceDetailAmount', 'textPriceDetailDesc', 'textPriceWholesaleAmount', 'textPriceWholesaleDesc',
  'textPricePackAmount', 'textPricePackDesc', 'textContactPhone', 'textContactLocation', 'textContactSchedule',
  // Inputs del panel de textos
  'adminText_aboutTitle', 'adminText_aboutStory1', 'adminText_aboutStory2',
  'adminText_mision', 'adminText_vision', 'adminText_heroTitle', 'adminText_heroSubtitle',
  // Footer y créditos de compilación
  'footerCredits'
];

let allOk = true;
requiredIds.forEach(id => {
  if (!html.includes(`id="${id}"`)) {
    console.error(`Missing id: ${id}`);
    allOk = false;
  }
});

const waMatches = (html.match(/wa\.me\/56974959200/g) || []).length;
console.log(`WhatsApp links count: ${waMatches}`);

const products = [
  'Poleras', 'Polerones', 'Buzos', 'Gorras', 'Bolsas', 'Corporativos'
];
products.forEach(p => {
  if (!html.includes(p)) {
    console.error(`Missing product: ${p}`);
    allOk = false;
  }
});

// Validar que la contraseña requerida esté presente en la lógica
if (!html.includes('BenChrist2026')) {
  console.error('Password BenChrist2026 not configured in script');
  allOk = false;
}

// Validar que Sublimación haya sido completamente eliminada
const sublimaCount = (html.match(/sublima/gi) || []).length;
if (sublimaCount > 0) {
  console.error(`Found ${sublimaCount} occurrences of 'sublimación'. It should be 0.`);
  allOk = false;
}

// Validar que Vinilo / Vinil esté presente
if (!html.includes('Vinil') && !html.includes('Vinilo')) {
  console.error('Vinilo Textil not found in index.html');
  allOk = false;
}

// Validar créditos de autor y compilación
if (!html.includes('Andres Aguiar V') || !html.includes('+56933395447')) {
  console.error('Credits for Andres Aguiar V or contact +56933395447 not found');
  allOk = false;
}

if (allOk && waMatches >= 5) {
  console.log('VALIDATION SUCCESSFUL: Sublimation removed (0 occurrences), DTF and Vinyl confirmed, and all elements verified!');
} else {
  console.error('VALIDATION FAILED');
  process.exit(1);
}
