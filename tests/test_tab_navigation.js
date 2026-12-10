const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const srcHtml = fs.existsSync('src/index.src.html') ? fs.readFileSync('src/index.src.html', 'utf8') : html;

console.log('Testing App-View Tab Navigation...');

const expectedViews = [
  'inicio',
  'nosotros',
  'productos',
  'precios',
  'galeria',
  'proceso',
  'faq',
  'contacto'
];

let failed = false;

// 1. Verificar que cada sección esperada tiene la clase app-view
expectedViews.forEach(viewId => {
  const regex = new RegExp(`<section[^>]*id="${viewId}"[^>]*class="[^"]*app-view[^"]*"|<section[^>]*class="[^"]*app-view[^"]*"[^>]*id="${viewId}"`);
  if (!regex.test(html)) {
    console.error(`FAILED: Section #${viewId} does not have the 'app-view' class`);
    failed = true;
  }
});

// 2. Verificar que la propuesta de valor tiene app-view y data-view-group="proceso"
if (!html.includes('class="section app-view" data-view-group="proceso"')) {
  console.error('FAILED: Value proposition section is missing app-view or data-view-group="proceso"');
  failed = true;
}

// 3. Verificar reglas CSS requeridas para ocultar y mostrar vistas (soporta CSS minificado y sin minificar)
if (!html.includes('.app-view') || (!html.includes('display: none !important') && !html.includes('display:none !important'))) {
  console.error('FAILED: CSS rule for .app-view hiding is missing');
  failed = true;
}
if (!html.includes('.app-view.active') || (!html.includes('display: block !important') && !html.includes('display:block !important'))) {
  console.error('FAILED: CSS rule for .app-view.active is missing');
  failed = true;
}

// 4. Verificar función switchAppView y su llamada inicial con 'inicio' en código fuente
if (!srcHtml.includes('function switchAppView(targetId') && !srcHtml.includes('switchAppView(')) {
  console.error('FAILED: switchAppView function not found');
  failed = true;
}
if (!srcHtml.includes("switchAppView('inicio', false);")) {
  console.error("FAILED: Initial call switchAppView('inicio', false) not found");
  failed = true;
}

// 5. Verificar que los enlaces del navbar apuntan a las vistas
expectedViews.forEach(viewId => {
  if (!html.includes(`href="#${viewId}"`)) {
    console.error(`FAILED: No link found pointing to href="#${viewId}"`);
    failed = true;
  }
});

if (failed) {
  console.error('TAB NAVIGATION TESTS FAILED');
  process.exit(1);
} else {
  console.log('ALL TAB NAVIGATION TESTS PASSED SUCCESSFULLY!');
}
