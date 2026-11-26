const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const requiredIds = [
  'navbar', 'inicio', 'nosotros', 'productos', 'precios', 
  'galeria', 'proceso', 'faq', 'contacto', 'quoteForm', 
  'galleryGrid', 'lightboxModal', 'menuToggle', 'mobileMenu', 
  'clientName', 'productSelect', 'quantityInput', 'detailsInput',
  'lightboxImg', 'lightboxTitle', 'lightboxDesc', 'lightboxClose', 'lightboxPrev', 'lightboxNext'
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

const pricingPlans = [
  'Polera al Detalle', 'Poleras por Mayor', 'Packs Personalizados'
];
pricingPlans.forEach(p => {
  if (!html.includes(p)) {
    console.error(`Missing pricing plan: ${p}`);
    allOk = false;
  }
});

if (allOk && waMatches >= 5) {
  console.log('VALIDATION SUCCESSFUL: All required sections, IDs, products and pricing are present and correctly linked!');
} else {
  console.error('VALIDATION FAILED');
  process.exit(1);
}
