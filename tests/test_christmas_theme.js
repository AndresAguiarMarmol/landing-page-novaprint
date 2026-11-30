const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

console.log('Testing Christmas Theme Integration...');

let failed = false;

// 1. Verificar presencia de nieve CSS
if (!html.includes('class="christmas-snow"') || !html.includes('class="snowflake"')) {
  console.error('FAILED: Christmas snow container or snowflakes missing');
  failed = true;
}

// 2. Verificar cintillo superior navideño
if (!html.includes('id="christmasTopBar"') || !html.includes('christmas-pill')) {
  console.error('FAILED: Christmas top announcement bar missing');
  failed = true;
}

// 3. Verificar guirnalda de luces
if (!html.includes('class="christmas-lights"') || !html.includes('class="c-bulb c-red"')) {
  console.error('FAILED: Christmas lights garland missing');
  failed = true;
}

// 4. Verificar gorrito de santa y badges
if (!html.includes('.logo-container::before') || !html.includes('.whatsapp-floating::after')) {
  console.error('FAILED: Santa hat CSS styles missing');
  failed = true;
}

if (!html.includes('badge-holiday')) {
  console.error('FAILED: Hero holiday badge missing');
  failed = true;
}

// 5. Verificar saludo navideño en el footer
if (!html.includes('footer-holiday-box') || !html.includes('¡NovaPrint les desea una Feliz Navidad')) {
  console.error('FAILED: Footer Christmas greeting missing');
  failed = true;
}

if (failed) {
  console.error('CHRISTMAS THEME TESTS FAILED');
  process.exit(1);
} else {
  console.log('ALL CHRISTMAS THEME TESTS PASSED SUCCESSFULLY!');
}
