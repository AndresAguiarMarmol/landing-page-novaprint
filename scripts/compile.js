/**
 * scripts/compile.js
 * Script de compilación estática de NovaPrint SpA.
 * Genera y fija en tiempo de compilación el año, mes y consecutivo de compilación
 * en el footer de index.html y en version.json.
 */

const fs = require('fs');
const path = require('path');
const { obfuscateHtml } = require('./obfuscate');

const versionFilePath = path.join(__dirname, '..', 'version.json');
const siteConfigPath = path.join(__dirname, '..', 'site-config.json');
const srcHtmlFilePath = path.join(__dirname, '..', 'src', 'index.src.html');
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

// Leer fuente editable (src/index.src.html si existe, o index.html)
const hasSrcFile = fs.existsSync(srcHtmlFilePath);
let html = fs.readFileSync(hasSrcFile ? srcHtmlFilePath : htmlFilePath, 'utf8');
const compactVersion = formattedVersion.replace(/\s+/g, '');

// 1. Actualizar APP_BUILD_VERSION en index.html (auto-actualización anti-caché en WhatsApp WebView)
const buildVerRegex = /const APP_BUILD_VERSION = "[^"]*";/;
if (buildVerRegex.test(html)) {
  html = html.replace(buildVerRegex, `const APP_BUILD_VERSION = "${formattedVersion}";`);
}

// 2. Actualizar query string ?v=... en Open Graph / Twitter image para refrescar vista previa de WhatsApp
html = html.replace(
  /(property="og:image(?::secure_url)?"|name="twitter:image")(\s+content="https:\/\/andresaguiarmarmol\.github\.io\/landing-page-novaprint\/assets\/img\/logo-novaprint\.jpg)(?:\?v=[0-9]+)?(")/g,
  `$1$2?v=${compactVersion}$3`
);

// 3. Sincronizar site-config.json con DEFAULT_CONFIG en index.html y actualizar publishedAt
if (fs.existsSync(siteConfigPath)) {
  try {
    const siteCfg = JSON.parse(fs.readFileSync(siteConfigPath, 'utf8'));
    siteCfg.version = siteCfg.version || 5;
    siteCfg.publishedAt = now.getTime();
    fs.writeFileSync(siteConfigPath, JSON.stringify(siteCfg, null, 2) + '\n', 'utf8');

    const defaultCfgCopy = {
      version: siteCfg.version,
      publishedAt: siteCfg.publishedAt,
      hero: siteCfg.hero,
      about: siteCfg.about,
      products: siteCfg.products,
      texts: siteCfg.texts,
      gallery: siteCfg.gallery
    };
    const indentedJson = JSON.stringify(defaultCfgCopy, null, 2)
      .split('\n')
      .map((line, idx) => (idx === 0 ? line : '    ' + line))
      .join('\n');
    const defConfigRegex = /const DEFAULT_CONFIG = \{[\s\S]*?\n    \};/;
    if (defConfigRegex.test(html)) {
      html = html.replace(defConfigRegex, `const DEFAULT_CONFIG = ${indentedJson};`);
    }
  } catch (e) {
    console.warn('Advertencia: no se pudo sincronizar site-config.json:', e.message);
  }
}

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

// Guardar versión actualizada en fuente editable local (src/index.src.html)
if (hasSrcFile) {
  fs.writeFileSync(srcHtmlFilePath, html, 'utf8');
}

// Generar build de producción con ofuscación máxima en index.html
const obfuscatedHtml = obfuscateHtml(html);
fs.writeFileSync(htmlFilePath, obfuscatedHtml, 'utf8');

console.log(`[NovaPrint Compilación] Compilación ${formattedVersion} aplicada y OFUSCADA (nivel máximo) exitosamente en index.html.`);
console.log(`[NovaPrint Ofuscación] Fuente: ${(html.length / 1024).toFixed(1)} KB -> Producción ofuscada: ${(obfuscatedHtml.length / 1024).toFixed(1)} KB`);
console.log(`Texto generado: "Análisis/Diseño de Andres Aguiar V", ${formattedVersion}, "Santiago de Chile Contacto +56933395447 - Whatsapp +56933395447"`);
