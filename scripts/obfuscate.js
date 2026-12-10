/**
 * scripts/obfuscate.js
 * Pipeline de ofuscación de nivel máximo para NovaPrint SpA.
 * - Ofuscación AST de JavaScript con javascript-obfuscator (RC4 string array,
 *   control flow flattening, dead code injection, self-defending, debug protection,
 *   transformObjectKeys, numbersToExpressions, splitStrings, unicodeEscapeSequence).
 * - Minificación de CSS y eliminación total de comentarios HTML/CSS.
 * - Verificación de sintaxis con Node vm.Script antes de emitir index.html.
 */

const vm = require('vm');
const JavaScriptObfuscator = require('javascript-obfuscator');

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s*([{}:;,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    // Preservar espacios obligatorios alrededor de + y - dentro de calc(...)
    .replace(/calc\(([^)]+)\)/g, (match, expr) => {
      const fixed = expr
        .replace(/\s*([+-])\s*/g, ' $1 ')
        .replace(/\s{2,}/g, ' ')
        .trim();
      return `calc(${fixed})`;
    })
    .trim();
}

function obfuscateJsMax(jsCode) {
  // Envolver todo el script en un IIFE para que TODOS los identificadores y funciones se ofusquen
  const wrapped = `(function(){\n${jsCode}\n})();`;

  const result = JavaScriptObfuscator.obfuscate(wrapped, {
    compact: true,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.75,
    deadCodeInjection: true,
    deadCodeInjectionThreshold: 0.2,
    debugProtection: true,
    debugProtectionInterval: 4000,
    disableConsoleOutput: false,
    identifierNamesGenerator: 'hexadecimal',
    log: false,
    numbersToExpressions: true,
    renameGlobals: false,
    selfDefending: true,
    simplify: true,
    splitStrings: true,
    splitStringsChunkLength: 10,
    stringArray: true,
    stringArrayCallsTransform: true,
    stringArrayCallsTransformThreshold: 0.85,
    stringArrayEncoding: ['rc4'],
    stringArrayIndexShift: true,
    stringArrayRotate: true,
    stringArrayShuffle: true,
    stringArrayWrappersCount: 3,
    stringArrayWrappersChainedCalls: true,
    stringArrayWrappersParametersMaxCount: 4,
    stringArrayWrappersType: 'function',
    stringArrayThreshold: 1,
    transformObjectKeys: true,
    unicodeEscapeSequence: false,
    target: 'browser'
  });

  const code = result.getObfuscatedCode();

  // Validación estricta de sintaxis JS antes de escribir en producción
  new vm.Script(code, { filename: 'index.obfuscated.js' });

  return code;
}

function obfuscateHtml(sourceHtml) {
  const styles = [];
  const scripts = [];

  // 1. Extraer y minificar bloques <style>
  let working = sourceHtml.replace(/<style>([\s\S]*?)<\/style>/gi, (_, cssContent) => {
    const idx = styles.length;
    styles.push(minifyCss(cssContent));
    return `__NP_STYLE_BLOCK_${idx}__`;
  });

  // 2. Extraer y ofuscar al máximo bloques <script> inline
  working = working.replace(/<script>([\s\S]*?)<\/script>/gi, (_, jsContent) => {
    const idx = scripts.length;
    scripts.push(obfuscateJsMax(jsContent));
    return `__NP_SCRIPT_BLOCK_${idx}__`;
  });

  // 3. Eliminar todos los comentarios HTML y compactar espacios entre etiquetas
  working = working
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\r?\n\s*/g, ' ')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // 4. Reinyectar CSS minificado y JS ofuscado
  styles.forEach((css, idx) => {
    working = working.replace(`__NP_STYLE_BLOCK_${idx}__`, () => `<style>${css}</style>`);
  });

  scripts.forEach((js, idx) => {
    working = working.replace(`__NP_SCRIPT_BLOCK_${idx}__`, () => `<script>${js}</script>`);
  });

  return working + '\n';
}

module.exports = {
  minifyCss,
  obfuscateJsMax,
  obfuscateHtml
};
