const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const srcHtml = fs.existsSync('src/index.src.html') ? fs.readFileSync('src/index.src.html', 'utf8') : html;
const versionData = JSON.parse(fs.readFileSync('version.json', 'utf8'));
const siteConfig = JSON.parse(fs.readFileSync('site-config.json', 'utf8'));

console.log('Testing WhatsApp Preview & Cross-Device Sync...');

let failed = false;

// 1. Validar Open Graph con URLs absolutas HTTPS para WhatsApp
const requiredOgTags = [
  'property="og:url" content="https://andresaguiarmarmol.github.io/landing-page-novaprint/"',
  'property="og:site_name" content="NovaPrint Chile"',
  'property="og:image" content="https://andresaguiarmarmol.github.io/landing-page-novaprint/assets/img/logo-novaprint.jpg',
  'property="og:image:secure_url" content="https://andresaguiarmarmol.github.io/landing-page-novaprint/assets/img/logo-novaprint.jpg',
  'name="twitter:image" content="https://andresaguiarmarmol.github.io/landing-page-novaprint/assets/img/logo-novaprint.jpg'
];

requiredOgTags.forEach(tag => {
  if (!html.includes(tag)) {
    console.error(`FAILED: Missing absolute Open Graph / Twitter tag: ${tag}`);
    failed = true;
  }
});

// 2. Validar coincidencia entre APP_BUILD_VERSION y version.json (en código fuente y footer de producción)
const expectedBuildConst = `const APP_BUILD_VERSION = "${versionData.formatted}";`;
if (!srcHtml.includes(expectedBuildConst) || !html.includes(versionData.formatted)) {
  console.error(`FAILED: Build version does not match version.json (${versionData.formatted})`);
  failed = true;
}

// 3. Validar estructura de site-config.json
if (!siteConfig.publishedAt || !siteConfig.products || !Array.isArray(siteConfig.gallery) || siteConfig.gallery.length === 0) {
  console.error('FAILED: site-config.json is missing required fields (publishedAt, products, gallery)');
  failed = true;
}

// 4. Validar lógica de auto-sincronización anti-caché en código fuente
if (!srcHtml.includes('async function syncRemoteVersionAndConfig()') || !srcHtml.includes("cache: 'no-store'")) {
  console.error('FAILED: Anti-cache syncRemoteVersionAndConfig logic missing');
  failed = true;
}

if (!srcHtml.includes('version.json?cb=') || !srcHtml.includes('site-config.json?cb=')) {
  console.error('FAILED: Cache-busting fetches for version.json or site-config.json missing');
  failed = true;
}

// 5. Validar controles de publicación en Panel Admin
if (!html.includes('id="adminDownloadPublishBtn"') || !html.includes('id="adminLocalSyncNotice"')) {
  console.error('FAILED: Admin panel publish controls missing');
  failed = true;
}

if (failed) {
  console.error('WHATSAPP SYNC TESTS FAILED');
  process.exit(1);
} else {
  console.log(`ALL WHATSAPP SYNC TESTS PASSED SUCCESSFULLY! (Build ${versionData.formatted}, ${siteConfig.gallery.length} gallery items)`);
}
