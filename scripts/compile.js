/**
 * scripts/compile.js
 * Script de compilación estática de NovaPrint SpA.
 * Genera y fija en tiempo de compilación el año, mes y consecutivo de compilación
 * en el footer de index.html y en version.json.
 */

const fs = require('fs');
const path = require('path');

const versionFilePath = path.join(__dirname, '..', 'version.json');
const htmlFilePath = path.join(__dirname, '..', 'index.html');

let versionData = {
  year: 2026,
  month: '11',
  consecutive: '001',
  formatted: '2026,11,001',
  lastCompiled: ''
};

if (fs.existsSync(versionFilePath)) {
  try {
    versionData = JSON.parse(fs.readFileSync(versionFilePath, 'utf8'));
  } catch (e) {
    console.warn('Advertencia: no se pudo leer version.json, usando valores base.');
  }
}

const now = new Date();
const currentYear = now.getFullYear();
const currentMonth = String(now.getMonth() + 1).padStart(2, '0');

let nextConsecutiveNum = parseInt(versionData.consecutive || '0', 10);
// Por cada compilación se incrementa la versión consecutiva (salvo que explícitamente se pase --no-increment)
if (!process.argv.includes('--no-increment')) {
  nextConsecutiveNum += 1;
}

const consecutiveStr = String(nextConsecutiveNum).padStart(3, '0');
// Formato requerido: año mes consecutivo (separados por espacio)
const formattedVersion = `${currentYear} ${currentMonth} ${consecutiveStr}`;

versionData.year = currentYear;
versionData.month = currentMonth;
versionData.consecutive = consecutiveStr;
versionData.formatted = formattedVersion;
versionData.lastCompiled = now.toISOString();

// Guardar version.json
fs.writeFileSync(versionFilePath, JSON.stringify(versionData, null, 2) + '\n', 'utf8');

// Leer index.html
let html = fs.readFileSync(htmlFilePath, 'utf8');

// Generar el bloque del footer
const devCreditHtml = `<div class="footer-credits" id="footerCredits">"Análisis/Diseño de Andres Aguiar V", ${formattedVersion}, "Santiago de Chile Contacto <a href="tel:+56933395447" class="dev-link">+56933395447</a> - Whatsapp <a href="https://wa.me/56933395447" target="_blank" rel="noopener noreferrer" class="dev-link">+56933395447</a>"</div>`;

const creditRegex = /<div class="footer-credits" id="footerCredits">[\s\S]*?<\/div>/;

if (creditRegex.test(html)) {
  html = html.replace(creditRegex, devCreditHtml);
} else {
  // Inserción inicial dentro de <footer class="footer">...</div> justo después de footer-bottom
  const bottomTarget = '</div>\n      </div>\n    </div>\n  </footer>';
  const replacement = `</div>\n      </div>\n      ${devCreditHtml}\n    </div>\n  </footer>`;
  if (html.includes(bottomTarget)) {
    html = html.replace(bottomTarget, replacement);
  } else {
    // Alternativa: buscar antes de </footer>
    html = html.replace('</footer>', `  ${devCreditHtml}\n  </footer>`);
  }
}

fs.writeFileSync(htmlFilePath, html, 'utf8');

console.log(`[NovaPrint Compilación] Compilación ${formattedVersion} aplicada exitosamente en index.html.`);
console.log(`Texto generado: "Análisis/Diseño de Andres Aguiar V", ${formattedVersion}, "Santiago de Chile Contacto +56933395447 - Whatsapp +56933395447"`);
