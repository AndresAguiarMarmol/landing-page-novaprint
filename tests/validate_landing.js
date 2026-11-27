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
  'adminText_mision', 'adminText_vision', 'adminText_heroTitle', 'adminText_heroSubtitle'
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

if (allOk && waMatches >= 5) {
  console.log('VALIDATION SUCCESSFUL: All sections, text configuration IDs, admin panel, password protection, and WhatsApp links are verified!');
} else {
  console.error('VALIDATION FAILED');
  process.exit(1);
}
