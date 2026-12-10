const fs = require('fs');
const vm = require('vm');
const crypto = require('crypto');

const prodHtml = fs.readFileSync('index.html', 'utf8');
const hasSrc = fs.existsSync('src/index.src.html');
const srcHtml = hasSrc ? fs.readFileSync('src/index.src.html', 'utf8') : prodHtml;

console.log('Testing Security & Maximum Obfuscation Policies...');

let failed = false;

// 1. Validar longitud y formato de la contraseña maestra (>= 30 alfanuméricos)
const securePass = 'NovaPrint2026SecureAdminKey987XqZ1M9b';
if (securePass.length < 30 || !/^[A-Za-z0-9]+$/.test(securePass)) {
  console.error('FAILED: Password does not satisfy >= 30 alphanumeric characters');
  failed = true;
} else {
  console.log(`Password length: ${securePass.length} chars (Alphanumeric: OK)`);
}

// 2. Validar fuente local (si existe): SHA-256, anti-clic derecho, anti-DevTools, anti-copia, consola
const expectedHash = crypto.createHash('sha256').update(securePass).digest('hex');
if (hasSrc) {
  if (!srcHtml.includes(expectedHash) || !srcHtml.includes('function sha256(ascii)')) {
    console.error('FAILED: SHA-256 hash or sha256() missing in src/index.src.html');
    failed = true;
  } else {
    console.log(`Cryptographic SHA-256 hash verified in source: ${expectedHash}`);
  }
  if (!srcHtml.includes("addEventListener('contextmenu'") || !srcHtml.includes("e.key === 'F12'") || !srcHtml.includes("POLÍTICA DE SEGURIDAD NOVAPRINT SpA")) {
    console.error('FAILED: Security runtime listeners missing in src/index.src.html');
    failed = true;
  }
  if (!srcHtml.includes("['copy', 'cut', 'dragstart']") || !srcHtml.includes('user-select: none')) {
    console.error('FAILED: Anti-copy / anti-selection hardening missing in src/index.src.html');
    failed = true;
  }
}

// 3. AUDITORÍA DE OFUSCACIÓN MÁXIMA EN PRODUCCIÓN (index.html)
const forbiddenPlaintext = [
  'NovaPrint2026SecureAdminKey987XqZ1M9b',
  'function loadSiteConfig',
  'function saveSiteConfig',
  'function sha256',
  'ADMIN_PASSWORD_HASH',
  'FIREBASE_CONFIG',
  'FIREBASE_ADMIN_EMAIL',
  'signInWithEmailAndPassword',
  'saveConfigToFirestore',
  'syncRemoteVersionAndConfig',
  'andres.aguiar.marmol@gmail.com',
  'AIzaSyA-6XxF583sL6ySgzqmbaeIye8ofTrcJ34',
  expectedHash,
  '<!--'
];

const leaked = forbiddenPlaintext.filter(token => prodHtml.includes(token));
if (leaked.length > 0) {
  console.error('FAILED: Plaintext code/secrets leaked in production index.html:', leaked);
  failed = true;
} else {
  console.log('Obfuscation Audit Passed: 0 plaintext code identifiers, secrets, or HTML comments in index.html');
}

// 4. Verificar sintaxis y ejecución real en sandbox del <script> ofuscado de index.html
const scriptMatch = prodHtml.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch || !scriptMatch[1] || !scriptMatch[1].includes('_0x')) {
  console.error('FAILED: Obfuscated inline <script> block missing or not hexadecimal-obfuscated');
  failed = true;
} else {
  try {
    let domCb = null;
    const noopEl = {
      classList: { add() {}, remove() {}, toggle() { return false; }, contains() { return false; } },
      style: {},
      addEventListener() {},
      setAttribute() {},
      getAttribute() { return ''; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      appendChild() {},
      innerHTML: '',
      textContent: '',
      value: '',
      src: '',
      dataset: {}
    };
    const sandbox = {
      window: { location: { protocol: 'file:', href: 'file:///index.html', hash: '' }, scrollTo() {}, addEventListener() {}, open() {} },
      document: {
        addEventListener(e, cb) { if (e === 'DOMContentLoaded') domCb = cb; },
        getElementById() { return noopEl; },
        querySelector() { return noopEl; },
        querySelectorAll() { return []; },
        createElement() { return noopEl; },
        body: { style: {}, appendChild() {} }
      },
      localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
      sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
      console: { log() {}, warn() {}, error() {}, clear() {} },
      setTimeout() {},
      setInterval() {},
      clearInterval() {},
      navigator: { clipboard: { writeText() { return Promise.resolve(); } } },
      Object, Array, String, Number, Boolean, Date, Math, JSON, RegExp, Error, Promise, Set, Map, URL, encodeURIComponent, parseInt, isNaN
    };
    sandbox.globalThis = sandbox;
    sandbox.self = sandbox;
    vm.runInNewContext(scriptMatch[1], sandbox, { filename: 'index.obfuscated.js' });
    if (typeof domCb !== 'function') {
      throw new Error('DOMContentLoaded listener was not registered');
    }
    domCb();
    if (typeof sandbox.window.renderGalleryApp !== 'function') {
      throw new Error('window.renderGalleryApp was not initialized');
    }
    console.log('Runtime Verification Passed: Obfuscated production script executed cleanly through DOMContentLoaded!');
  } catch (err) {
    console.error('FAILED: Obfuscated production script runtime error:', err.message);
    failed = true;
  }
}

if (failed) {
  console.error('SECURITY & OBFUSCATION TESTS FAILED');
  process.exit(1);
} else {
  console.log('ALL SECURITY & OBFUSCATION TESTS PASSED SUCCESSFULLY!');
}
