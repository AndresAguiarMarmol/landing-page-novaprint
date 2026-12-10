const fs = require('fs');

console.log('Testing Firebase Cloud Firestore & Auth Integration...');

let failed = false;

// 1. Verificar archivos de configuración Firebase
const requiredFiles = ['firebase.json', '.firebaserc', 'firestore.rules', 'firestore.indexes.json', 'scripts/seed_firestore.js'];
requiredFiles.forEach(f => {
  if (!fs.existsSync(f)) {
    console.error(`FAILED: Missing Firebase project file: ${f}`);
    failed = true;
  }
});

const firebaserc = JSON.parse(fs.readFileSync('.firebaserc', 'utf8'));
if (!firebaserc.projects || firebaserc.projects.default !== 'novaprint-chile-web') {
  console.error('FAILED: .firebaserc default project must be novaprint-chile-web');
  failed = true;
}

const firebaseJson = JSON.parse(fs.readFileSync('firebase.json', 'utf8'));
if (!firebaseJson.firestore || firebaseJson.firestore.location !== 'southamerica-west1') {
  console.error('FAILED: firebase.json firestore location must be southamerica-west1');
  failed = true;
}
if (!firebaseJson.auth || !firebaseJson.auth.providers || firebaseJson.auth.providers.emailPassword !== true) {
  console.error('FAILED: firebase.json auth emailPassword provider must be enabled');
  failed = true;
}

// 2. Verificar reglas de seguridad
const rules = fs.readFileSync('firestore.rules', 'utf8');
if (!rules.includes("request.auth.uid == '8fVgTC4SvibI61ls4sMl71GHO543'") || !rules.includes('allow read, write: if false;')) {
  console.error('FAILED: firestore.rules missing admin UID guard or default deny rule');
  failed = true;
}

// 3. Verificar integración en fuente y elementos DOM en producción
const html = fs.readFileSync('index.html', 'utf8');
const srcHtml = fs.existsSync('src/index.src.html') ? fs.readFileSync('src/index.src.html', 'utf8') : html;

const requiredDomSnippets = [
  'id="adminFirebaseStatus"',
  'id="tab-quotes"'
];
requiredDomSnippets.forEach(s => {
  if (!html.includes(s)) {
    console.error(`FAILED: production index.html missing DOM snippet: ${s}`);
    failed = true;
  }
});

const requiredSrcSnippets = [
  'projectId: "novaprint-chile-web"',
  'firebase-app.js',
  'firebase-auth.js',
  'firebase-firestore.js',
  'signInWithEmailAndPassword',
  "doc(fb.db, 'site_config', 'main')",
  "collection(fb.db, 'gallery_items')",
  "collection(fb.db, 'quotes')",
  'async function saveConfigToFirestore'
];
requiredSrcSnippets.forEach(s => {
  if (!srcHtml.includes(s)) {
    console.error(`FAILED: source HTML missing Firebase integration snippet: ${s}`);
    failed = true;
  }
});

// 4. Verificar que la contraseña maestra en texto plano fue eliminada tanto de fuente como de producción
if (html.includes('NovaPrint2026SecureAdminKey987XqZ1M9b') || srcHtml.includes('NovaPrint2026SecureAdminKey987XqZ1M9b')) {
  console.error('FAILED: Plaintext admin password should NOT be embedded in HTML');
  failed = true;
}

if (failed) {
  console.error('FIREBASE INTEGRATION TESTS FAILED');
  process.exit(1);
} else {
  console.log('ALL FIREBASE INTEGRATION TESTS PASSED SUCCESSFULLY!');
}
