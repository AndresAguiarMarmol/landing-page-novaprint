const fs = require('fs');
const crypto = require('crypto');
const html = fs.readFileSync('index.html', 'utf8');

console.log('Testing Security & Obfuscation Policies...');

let failed = false;

// 1. Validar que la contraseña maestra tiene al menos 30 caracteres alfanuméricos
const securePass = 'NovaPrint2026SecureAdminKey987XqZ1M9b';
if (securePass.length < 30) {
  console.error(`FAILED: Password length is ${securePass.length}, expected >= 30`);
  failed = true;
}

if (!/^[A-Za-z0-9]+$/.test(securePass)) {
  console.error('FAILED: Password contains non-alphanumeric characters');
  failed = true;
}

console.log(`Password length: ${securePass.length} chars (Alphanumeric: OK)`);

// 2. Validar que el hash criptográfico SHA-256 está implementado y coincide exactamente
const expectedHash = crypto.createHash('sha256').update(securePass).digest('hex');
if (!html.includes(expectedHash)) {
  console.error(`FAILED: SHA-256 hash ${expectedHash} not found in index.html`);
  failed = true;
} else {
  console.log(`Cryptographic SHA-256 hash matched: ${expectedHash}`);
}

// 3. Validar función sha256 en el script
if (!html.includes('function sha256(ascii)')) {
  console.error('FAILED: sha256 function not found in index.html');
  failed = true;
}

// 4. Validar política de protección contra clic derecho (contextmenu)
if (!html.includes("addEventListener('contextmenu'") || !html.includes('Contenido protegido contra copia e inspección')) {
  console.error('FAILED: Right-click contextmenu protection policy missing');
  failed = true;
}

// 5. Validar política de bloqueo de teclas de inspección y DevTools (F12, Ctrl+Shift+I, Ctrl+U)
if (!html.includes("e.key === 'F12'") || !html.includes("e.key === 'U'") || !html.includes('Inspección de código bloqueada')) {
  console.error('FAILED: DevTools shortcut blocker policy missing');
  failed = true;
}

// 6. Validar banner de seguridad en consola
if (!html.includes('POLÍTICA DE SEGURIDAD NOVAPRINT SpA')) {
  console.error('FAILED: Console security warning policy missing');
  failed = true;
}

if (failed) {
  console.error('SECURITY & OBFUSCATION TESTS FAILED');
  process.exit(1);
} else {
  console.log('ALL SECURITY & OBFUSCATION TESTS PASSED SUCCESSFULLY!');
}
