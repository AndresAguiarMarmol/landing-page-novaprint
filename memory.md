# memory.md — Memoria del proyecto: Landing Page NovaPrint Chile

Registro de todo lo que debe preservarse entre sesiones de trabajo: arquitectura de datos, decisiones técnicas tomadas e historial de cambios.
**Los agentes deben leer este archivo antes de empezar y actualizarlo al terminar cada tarea** (ver `AGENTS.md`).

---

## 1. Estructura de datos y persistencia

### A. Base de Datos en la Nube (Firebase Cloud Firestore) y Persistencia Local
- **Proyecto Firebase dedicado:** `novaprint-chile-web` (*NovaPrint Chile Web*), Web App `novaprint-landing-web` (`1:140594915473:web:b81db5a8ef4fec662e3730`), Cloud Firestore Edición Standard `(default)` en región **`southamerica-west1` (Santiago, Chile)**.
- **Colecciones en Cloud Firestore:**
  - **`site_config/main`:** Documento único con `version`, `updatedAt`, `publishedAt`, `hero`, `about`, `products` (6 líneas del catálogo) y `texts` (19 campos editables). Lectura pública (`get`), escritura exclusiva para el administrador autenticado (`firestore.rules`).
  - **`gallery_items/{itemId}`:** Documentos individuales ordenados por `order` (`id`, `order`, `title`, `category`, `categoryLabel`, `description`, `image`, `updatedAt`). Lectura pública, CRUD completo exclusivo del administrador. Evita el límite de 1 MiB por documento cuando se suben imágenes.
  - **`quotes/{quoteId}`:** Solicitudes enviadas desde el Cotizador Rápido (`clientName`, `product`, `quantity`, `details`, `createdAt == request.time`, `source == 'web_landing'`). Creación pública estrictamente validada; lectura, actualización y eliminación 100% privadas solo para el administrador.
- **Autenticación de Administrador (Firebase Auth):** Proveedor Email/Password habilitado en `firebase.json` con cuenta administradora `andres.aguiar.marmol@gmail.com` (UID `8fVgTC4SvibI61ls4sMl71GHO543`). El modal `🔒 Configuración` mantiene exactamente el mismo campo de contraseña única, autenticando internamente con `signInWithEmailAndPassword()` en Firebase Auth (sin almacenar la contraseña en texto plano en `index.html`).
- **Sincronización en Tiempo Real (`onSnapshot`) + Respaldo Local:** Al abrir el sitio en línea (PC, iPhone, Android o WhatsApp WebView), `initFirebaseApp()` carga el SDK Modular v11 desde el CDN oficial de Google y escucha `site_config/main` y `gallery_items` en tiempo real. Cualquier cambio guardado en `🔒 Configuración` se refleja al instante en todos los dispositivos y se cachea en `localStorage` (`novaprint_site_config`). En modo `file://` u offline, la página conserva compatibilidad total mediante `DEFAULT_CONFIG`, `localStorage` y validación SHA-256 local.
- **Archivo `site-config.json`:** Respaldo sincronizado con `DEFAULT_CONFIG` vía `scripts/compile.js` y utilizado por `scripts/seed_firestore.js` para migración/semilla inicial.
- **Canal Principal de Conversión:** WhatsApp directo a `+56 9 7495 9200` (`https://wa.me/56974959200`).
- **Cotizador Rápido:** Formulario dinámico que captura Nombre, Tipo de prenda o pack, Cantidad estimada y Detalles, guarda un respaldo automático en Firestore (`quotes`) y abre WhatsApp con el mensaje estructurado.

### B. Fuente de Datos de la Galería (`GALLERY_DATA`)
La galería interactiva de fotos se alimenta del arreglo JavaScript estructurado ubicado en `activeSiteConfig.gallery` (o `DEFAULT_CONFIG.gallery` por defecto):
```javascript
{
  id: 1,
  title: "...",
  category: "poleras" | "polerones" | "buzos" | "gorras",
  categoryLabel: "...",
  description: "...",
  image: "url_o_ruta_local_o_dataURL"
}
```

---

## 2. Decisiones vigentes

Decisiones tomadas para la Landing Page NovaPrint:

- **Arquitectura de Datos en Firebase (Cloud Firestore + Firebase Auth):**
  - **Proyecto dedicado `novaprint-chile-web` (`southamerica-west1`):** Toda la data viva del sitio (`site_config/main`, `gallery_items/*` y `quotes/*`) se almacena y administra en Cloud Firestore (Edición Standard, compatible con plan gratuito Spark) con listeners `onSnapshot` para actualización instantánea entre PC, móviles y WhatsApp.
  - **Reglas de Seguridad (`firestore.rules`):** Autorizadas por especialista con bloqueo por UID (`8fVgTC4SvibI61ls4sMl71GHO543`), validación estricta de esquemas/tipos/tamaños, inmutabilidad de campos de auditoría en `quotes` y denegación total por defecto (`allow read, write: if false`).
  - **Compresión Automática de Imágenes Subidas:** `compressImageFileToDataUrl()` redimensiona y optimiza en `<canvas>` las fotos subidas desde el panel para garantizar compatibilidad con el límite de documento de Firestore y carga rápida en móviles.
  - **Gestión de Cotizaciones en Panel Admin:** Pestaña `📩 Cotizaciones` dentro de `🔒 Configuración` conectada en vivo a la colección `quotes` de Firestore para revisar y eliminar solicitudes recibidas.
  - **Eliminación de Contraseña en Texto Plano:** Se retiró `ADMIN_PASSWORD` en texto plano de `index.html`; la autenticación en línea ocurre exclusivamente contra Firebase Auth (manteniendo el hash SHA-256 solo como respaldo offline `file://`).
- **Sincronización Anti-Caché para WhatsApp / Móviles y Open Graph:**
  - **Metadatos Open Graph Absolutos:** `og:url`, `og:site_name`, `og:image`, `og:image:secure_url` y `twitter:image` utilizan URLs absolutas HTTPS hacia GitHub Pages con parámetro de compilación `?v=YYYYMMNNN` actualizado automáticamente por `scripts/compile.js` para forzar la actualización de la tarjeta de vista previa en WhatsApp.
  - **Detección Automática de Nueva Compilación (`APP_BUILD_VERSION` vs `version.json`):** Al abrir el enlace desde el navegador interno de WhatsApp (WebView) o móviles, `syncRemoteVersionAndConfig()` consulta `version.json` con `cache: 'no-store'`; si el WebView cargó un HTML antiguo en caché, ejecuta una recarga limpia con parámetro `?v=` (con protección anti-bucle vía `sessionStorage`).
  - **Publicación Global vía `site-config.json`:** El Panel de Administración incluye un aviso claro de sincronización local (`#adminLocalSyncNotice`) y el botón **"🚀 Exportar `site-config.json` para Publicar en GitHub"** (`#adminDownloadPublishBtn`) para que los cambios editados en el PC se publiquen a GitHub y se reflejen en WhatsApp y todos los celulares.
- **Motivo Navideño Integrado e Intensificado (Temporada Fin de Año):**
  - **Fondo Navideño en Toda la Página:** Se implementó un fondo invernal festivo con micro-patrones y degradados radiales en `body`, `.hero-section` y `.section-alt` combinando reflejos esmeralda, rubí y oro cálido.
  - **Nieve Reforzada Multidimensional:** 42 copos y cristales navideños (`❄`, `❅`, `❆`, `✨`, `⭐`) cayendo en 3 capas de profundidad con sutil deriva horizontal y `pointer-events: none`.
  - **Figuras Navideñas Agrandadas:** Gorros de Santa Claus de gran tamaño en el logotipo (34px) y en el botón flotante de WhatsApp (42px). Guirnalda de luces agrandada (14x22px) con resplandor luminoso doble en rojo, dorado, verde y azul.
  - **Cintillo Superior & Badges:** Barra de anuncio superior festiva con borde dorado brillante, badge `🎄 Especial Navidad 2026` en Hero y saludo de fin de año en el footer.
- **Políticas de Seguridad, Ofuscación Máxima y Anti-Tamper:**
  - **Pipeline de Ofuscación Máxima (`scripts/obfuscate.js` + `scripts/compile.js`):** El código editable limpio reside localmente en `src/index.src.html` (excluido de Git en `.gitignore` para no exponerse en GitHub). Al ejecutar `npm run build`, se genera el `index.html` de producción con ofuscación AST máxima vía `javascript-obfuscator`: envoltura IIFE completa, identificadores hexadecimales (`_0x...`), `stringArray` cifrado en **RC4** con rotación/mezcla y wrappers encadenados, `controlFlowFlattening` (0.75), `deadCodeInjection` (0.2), `numbersToExpressions`, `splitStrings`, `transformObjectKeys`, `selfDefending` y `debugProtection` (intervalo 4s), además de minificación de CSS/HTML y eliminación total de comentarios.
  - **Protección contra Inspección, Copia y Consola:** Bloqueo de clic derecho (`contextmenu`), `copy`/`cut`/`dragstart`, `user-select: none` y `-webkit-user-drag: none` en elementos no editables, bloqueo de atajos DevTools (`F12`, `Ctrl+Shift+I/J/C`, `Ctrl+U`, `Ctrl+S`), congelamiento con `Object.freeze()` y neutralización de métodos de `console` tras el banner disuasivo.
- **Panel de Administración con Contraseña Segura y Hash SHA-256:**
  - **Contraseña Maestra:** `NovaPrint2026SecureAdminKey987XqZ1M9b` (37 caracteres alfanuméricos de alta entropía).
  - **Validación Criptográfica:** La verificación de acceso se realiza comparando el hash SHA-256 calculado (`a5d7259c9925fa9e57156cdcd5e2acad336a788ca5744f1d30c3d9333b330378`) mediante una función nativa SHA-256 autocontenida sin dependencias externas.
  - **Acceso:** Mediante botón discreto en el footer (`🔒 Configuración`) o atajo de teclado global `Ctrl + Shift + A` (o `Alt + A`).
  - **Pestaña "📝 Textos & Contenidos":** Permite editar a voluntad Misión, Visión, Quiénes Somos (título y 2 párrafos de historia), Titular y Subtítulo del Hero, Badges de confianza, Precios de los 3 planes (Monto y descripciones) y Datos de Contacto (Teléfono WhatsApp, Ubicación y Horarios).
  - **Pestañas de Fotos y Galería:** Permite cambiar fotos del Hero, Quiénes Somos, los 6 productos del catálogo, y gestionar de forma completa la Galería (añadir, editar, eliminar ítems). Admite rutas locales (`assets/img/...`), URLs remotas, o subida directa de archivos convertidos a base64 Data URL vía `FileReader`.
  - **Navegación de Pestañas y Accesibilidad:** Barra de navegación rediseñada con formato *pills* envolventes (`flex-wrap: wrap; gap: 0.5rem;`), `flex-shrink: 0` y `z-index: 20`, garantizando que todas las pestañas estén 100% visibles y accesibles sin desbordes horizontales ni barras de scroll ocultas. El cuerpo del panel cuenta con `flex: 1 1 auto; min-height: 0; overflow-y: auto;` y la barra inferior de guardado (`.admin-panel-footer`) permanece siempre accesible sin ser empujada fuera de la vista.
  - **Respaldos y Portabilidad:** Incluye funciones para descargar la configuración completa (fotos + textos) en archivo `.json`, cargar respaldos, copiar el JSON al portapapeles y restablecer fotos y textos de fábrica.
- **Archivo Único Autocontenido (`index.html`):** Desarrollado en un solo archivo con HTML5 semántico, CSS3 puro en `<style>` y JavaScript Vanilla en `<script>`, sin dependencias complejas ni backend. Es 100% compatible con apertura directa por doble clic (`file://`) y publicación inmediata en GitHub Pages o cualquier hosting estático.
- **Identidad Visual y Paleta Oficial:**
  - Primario (Textos y títulos): `#26243B` (Azul marino oscuro).
  - Secundario (Iconos, detalles y hover): `#4A7CE0` (Azul brillante).
  - Acción / CTA (Botones principales y tarjeta destacada): `#D81B7E` (Magenta corporativo).
  - Acento (Badges y micro-detalles): `#F7E200` (Amarillo).
  - Fondos: `#FFFFFF` y `#F8F9FA` para máxima limpieza y contraste.
- **Tipografía Oficial:** Google Fonts (*Montserrat* para titulares de alto impacto e *Inter* para lectura clara y legible de párrafos y especificaciones).
- **Logotipo Corporativo:** Almacenado localmente en `assets/img/logo-novaprint.jpg` y `Logotipo Novaprint.JPG`, integrado en la cabecera (Navbar fija) y pie de página (Footer) con soporte de fallback.
- **Repositorio Git y GitHub:**
  - Rama principal: `main`.
  - Remote configurado: `https://github.com/AndresAguiarMarmol/landing-page-novaprint.git`.
- **Lightbox / Visor Modal:** Implementado en JavaScript puro con navegación previa/siguiente, cierre por botón ✕, clic exterior y teclas de acceso rápido (Escape, Flechas).
- **Acordeón FAQ Accesible:** Comportamiento toggle que calcula dinámicamente `maxHeight` para transiciones fluidas.
- **Botón Flotante Fijo:** Botón de WhatsApp permanente en la esquina inferior derecha con animación pulsante y tooltip informativo.
- **Créditos y Versión Fija de Compilación en Footer:**
  - Texto oficial incorporado al pie del sitio: `"Análisis/Diseño de Andres Aguiar V", año mes consecutivo, "Santiago de Chile Contacto +56933395447 - Whatsapp +56933395447"`.
  - Los valores `año mes consecutivo` (ej: `2026 11 004`) son datos fijos grabados en tiempo de compilación mediante `scripts/compile.js` y `version.json`, donde el año y el mes corresponden a los actuales del sistema y el número final es la versión consecutiva incrementada automáticamente en cada compilación.
  - Los datos de contacto cuentan con hipervínculos funcionales directos hacia llamada telefónica (`tel:+56933395447`) y chat de WhatsApp (`https://wa.me/56933395447`).

---

## 3. Historial de cambios

- **2026-12-09 (Ofuscación de Nivel Máximo en Producción - Compilación 2026 12 012):**
  - **Separación fuente local vs. producción ofuscada:** Se aisló el código fuente editable en `src/index.src.html` (ignorado por Git en `.gitignore` para no exponerse en GitHub) y se creó `scripts/obfuscate.js` integrado en `scripts/compile.js` usando `javascript-obfuscator`.
  - **Ofuscación AST máxima en `index.html`:** Todo el `<script>` se envuelve en IIFE y se ofusca con cifrado RC4 de cadenas, rotación/mezcla, `controlFlowFlattening`, `deadCodeInjection`, `selfDefending`, `debugProtection`, `numbersToExpressions`, `splitStrings`, `transformObjectKeys` e identificadores hexadecimales, más minificación total de CSS y HTML y eliminación de todos los comentarios.
  - **Endurecimiento adicional:** Se agregó `user-select: none`, bloqueo de `copy`/`cut`/`dragstart` fuera de campos de formulario, `-webkit-user-drag: none` en imágenes y neutralización de métodos de consola tras la advertencia de seguridad.
  - **Auditoría y pruebas:** Se actualizó `tests/test_security_obfuscation.js` verificando 0 cadenas/identificadores sensibles en texto plano en `index.html` y ejecución real exitosa del script ofuscado hasta `DOMContentLoaded`. Las 7 suites de `npm test` aprobaron al 100% en la compilación `2026 12 012`.

- **2026-12-09 (Migración Completa de Datos y Administración a Firebase Cloud Firestore + Auth - Compilación 2026 12 011):**
  - **Nuevo proyecto Firebase:** Se creó el proyecto dedicado `novaprint-chile-web` (*NovaPrint Chile Web*), se registró la Web App `novaprint-landing-web`, se habilitó Firebase Authentication (Correo/Contraseña) con el usuario administrador `andres.aguiar.marmol@gmail.com` (UID `8fVgTC4SvibI61ls4sMl71GHO543`) y se aprovisionó Cloud Firestore `(default)` Edición Standard en **`southamerica-west1` (Santiago, Chile)**.
  - **Reglas de seguridad y migración de datos:** Se generaron y desplegaron `firestore.rules` (vía `firestore-rules-author`), `firebase.json`, `.firebaserc` y `firestore.indexes.json`. Se migró toda la data actual (`site_config/main` y los 37 documentos de `gallery_items`) mediante `scripts/seed_firestore.js`, verificando lectura pública y bloqueo `403` en `quotes`.
  - **Integración en tiempo real en `index.html`:** Se conectó el SDK Modular Web v11 de Firebase (`onSnapshot` en `site_config/main` y `gallery_items`, `setDoc`/`writeBatch` al guardar desde `🔒 Configuración`, compresión automática de imágenes subidas, registro automático de cotizaciones en `quotes` con nueva pestaña `📩 Cotizaciones` en el panel y autenticación real vía `signInWithEmailAndPassword` eliminando la clave en texto plano del HTML).
  - **Validación y despliegue:** Se creó `tests/test_firebase_integration.js` incorporado a `npm test` (7/7 suites aprobadas), se compiló la versión `2026 12 011` y se subió a `origin/main`.

- **2026-12-09 (Actualización de Configuración Publicada desde Respaldo del PC - Compilación 2026 12 010):**
  - Se integró `site-config (1).json` desde Descargas en `site-config.json` y `DEFAULT_CONFIG` de `index.html` (actualización de texto `heroBadge2` a `"Desde 1 unidad , sin límites"`).
  - Se compiló la versión `2026 12 010` (`npm run build`), se validaron al 100% las 6 suites de pruebas (`npm test`) y se subió a `origin/main`.

- **2026-12-09 (Publicación Oficial de Configuración del PC a GitHub / WhatsApp - Compilación 2026 12 009):**
  - **Integración de `site-config.json` exportado del PC:** Se incorporaron los cambios locales del administrador a la publicación oficial de GitHub Pages: precios actualizados (Polera al Detalle `$9000`, Poleras por Mayor `$8000` tanto en `site-config.json` como en los enlaces prellenados de WhatsApp y fallback HTML), textos actualizados y galería depurada de 42 a 37 modelos.
  - **Compilación y validación:** Se ejecutó `npm run build` (compilación `2026 12 009`), se verificaron al 100% las 6 suites de pruebas en `npm test` y se publicó en `origin/main` para sincronización inmediata en WhatsApp y dispositivos móviles.

- **2026-12-09 (Sincronización PC vs WhatsApp / Móviles, Anti-Caché WebView y Open Graph - Compilación 2026 12 008):**
  - **Corrección de metadatos Open Graph para WhatsApp:** Se actualizaron `og:image`, `og:image:secure_url` y `twitter:image` a URLs absolutas HTTPS (`https://andresaguiarmarmol.github.io/landing-page-novaprint/assets/img/logo-novaprint.jpg?v=202612008`) y se añadieron `og:url`, `og:site_name` y `og:image:type`.
  - **Auto-actualización anti-caché en WhatsApp WebView:** Se agregó `APP_BUILD_VERSION` y la función `syncRemoteVersionAndConfig()` que valida `version.json` y `site-config.json` con `cache: 'no-store'`, forzando recarga limpia si el navegador interno de WhatsApp muestra una versión en caché obsoleta.
  - **Configuración publicada centralizada (`site-config.json`) y flujo de publicación en Admin:** Se creó `site-config.json` sincronizado con `DEFAULT_CONFIG` vía `scripts/compile.js`, y se añadió en `🔒 Configuración` el aviso de cambios locales sin publicar y el botón `🚀 Exportar site-config.json para Publicar en GitHub`.
  - **Validación:** Se creó `tests/test_whatsapp_sync.js` integrado en `npm test`, superando al 100% las 6 suites de pruebas en la compilación `2026 12 008`.

- **2026-11-30 (Intensificación Navideña, Contraseña Segura 37 Caracteres y Políticas de Ofuscación - Compilación 2026 11 007):**
  - **Efectos navideños reforzados:** Se aplicó fondo festivo a toda la página con degradados y patrón invernal en `body`, `.hero-section` y `.section-alt`. Se incrementó la nieve a 42 copos y cristales multidimensionales con caída continua, se agrandaron los gorros de Santa (34px logo, 42px WhatsApp) y las luces de la guirnalda (14x22px con resplandor neón doble).
  - **Contraseña maestra segura:** Se estableció la nueva clave de acceso de 37 caracteres alfanuméricos (`NovaPrint2026SecureAdminKey987XqZ1M9b`) verificada criptográficamente con algoritmo SHA-256 sin exponer la clave en texto plano.
  - **Políticas activas de ofuscación y anti-tampering:** Se bloquearon atajos de inspección (F12, Ctrl+Shift+I/J/C, Ctrl+U, Ctrl+S), se desactivó el menú contextual de clic derecho para inspección, se integró el escudo de advertencia en consola y se blindaron las configuraciones.
  - **Suite de pruebas:** Se creó `tests/test_security_obfuscation.js`, se actualizaron validaciones y se compiló exitosamente a la versión `2026 11 007`.

- **2026-11-30 (Motivo Navideño para la App - Compilación 2026 11 006):**
  - **Implementación visual navideña completa:** Se incorporó un diseño festivo y elegante con cintillo superior de temporada (`#christmasTopBar`), guirnalda de luces titilantes en el navbar, efecto sutil de nieve cayendo en CSS sin bloqueo de clics ni impacto en rendimiento, gorrito de Santa Claus en el logotipo y botón flotante de WhatsApp, badge especial en el Hero y saludo navideño en el pie de página.
  - **Destacado en catálogo y precios:** Se identificó el pack familiar navideño en el catálogo de productos y se destacó la opción de regalos de fin de año en la tarjeta de packs personalizados.
  - **Suite de pruebas:** Se creó `tests/test_christmas_theme.js` integrado en `npm test`, superando al 100% las 4 suites de pruebas automatizadas, y se compiló a la versión consecutiva `2026 11 006`.

- **2026-11-29 (Navegación Exclusiva por Vistas / Pestañas al Arrancar - Compilación 2026 11 005):**
  - **Arranque en pantalla de inicio exclusiva:** Al cargar la app, se muestra única y exclusivamente la pantalla de portada (`#inicio`), bloqueando el desplazamiento hacia abajo hacia las demás secciones.
  - **Pestañas por demanda:** Las secciones de Quiénes Somos (`#nosotros`), Catálogo de Productos (`#productos`), Precios y Packs (`#precios`), Galería de Trabajos (`#galeria`), Cómo Hacer tu Pedido y Garantía (`#proceso`), Preguntas Frecuentes (`#faq`) y Contacto / Cotizador (`#contacto`) se visualizan únicamente cuando el usuario toca sus opciones en la barra de navegación superior, en el menú móvil hamburguesa o en los accesos directos (ej: botón "Ver Precios y Packs" del Hero).
  - **Manejo de navegación y responsive:** Implementación de `switchAppView(viewId)` con animación CSS suave de entrada, scroll automático arriba (`top: 0`), cierre automático del menú móvil al seleccionar pestaña y soporte para historial del navegador (`popstate`).
  - **Suite de pruebas y compilación:** Se creó `tests/test_tab_navigation.js` incorporado en `npm test`, se ejecutó la suite completa con éxito y se compiló a la versión consecutiva `2026 11 005`.

- **2026-11-29 (Formato de Compilación en Footer - Año Mes Consecutivo):**
  - Se actualizó el formato del pie de página para que muestre exactamente `año mes consecutivo` separados por espacio (`YYYY MM NNN`, actualmente `2026 11 004`) en lugar de comas.
  - Se modificó `scripts/compile.js` para que cualquier ejecución de compilación (`npm run build` o `npm run compile`) incremente automáticamente la versión consecutiva, sincronizando `version.json` e `index.html`.


- **2026-11-29 (Sincronización de Selección del PC y Eliminación de Duplicados en Galería - v5):**
  - **Eliminación de duplicados en la galería:** Se eliminaron las 17 fotos JPEG antiguas que duplicaban los diseños de las nuevas poleras WebP. La galería queda conformada por los 41 modelos únicos de poleras seleccionados y filtrados por el usuario en el PC, más el afiche promocional oficial (42 ítems sin ninguna repetición).
  - **Sincronización de la selección del PC:** Se integraron en la base del código y configuración estática (`DEFAULT_CONFIG`) las selecciones realizadas en el navegador del PC:
    - Quiénes Somos (`about` / `siteAboutImg`): `assets/img/aca-tu-diseno.jpg`.
    - Corporativos (`products.corporativos` / `prodImg_corporativos`): `assets/img/pack-familiar-navidad-blanco.jpeg`.
    - Poleras (`products.poleras` / `prodImg_poleras`): `assets/img/Polera_001.webp`.
  - **Migración v5 automática para dispositivos móviles:** Se configuró `loadSiteConfig()` con versión 5; si un teléfono tiene guardada una versión anterior (< 5 con fotos antiguas o duplicadas), se actualiza automáticamente a la selección oficial limpia del PC.
  - Se incrementó el consecutivo a `2026,11,003` mediante `scripts/compile.js`, se validó `npm test` y se desplegó todo a GitHub Pages (`origin/main`).


- **2026-11-29 (Sincronización Total v4 y Despliegue con Invalidación de Caché Móvil):**
  - Se identificó la causa raíz por la que el iPhone no mostraba los cambios: Mobile Safari retenía en `localStorage` la galería previa (v2) y en caché HTTP la página anterior. Al tener ítems antiguos guardados en el almacenamiento del teléfono, la galería bloqueaba las nuevas fotos.
  - Se integraron las 45 fotos completas de poleras WebP (`Polera_001.webp` a `Polera_051.webp`) en `DEFAULT_CONFIG.gallery` (totalizando 63 trabajos reales en el catálogo).
  - Se agregaron meta tags de `Cache-Control` (`no-cache, no-store, must-revalidate`, `Pragma: no-cache`, `Expires: 0`) en `<head>` para impedir que iOS Safari congele la versión en memoria.
  - Se refactorizó `loadSiteConfig()` a la versión 4 con detección de galería antigua: si en el teléfono o navegador móvil no existen las nuevas poleras, actualiza de inmediato la galería y la foto de poleras a `Polera_001.webp`, conservando cualquier trabajo personalizado propio y guardando la actualización en `localStorage`.
  - Se compiló a la versión estática `2026,11,002`, se superó `npm test` y se desplegó a GitHub Pages (`origin/main`).


- **2026-11-29 (Sincronización de 50 Fotos de Poleras y Despliegue Móvil/GitHub):**
  - Se añadieron y subieron al repositorio GitHub (`origin/main`) 50 nuevas fotos de poleras en formato WebP (`Polera_001.webp` a `Polera_051.webp`) y la versión web-safe `assets/img/aca-tu-diseno.jpg`.
  - Se actualizó `index.html` a la versión de configuración `3`: `DEFAULT_CONFIG.version = 3`, fijando `assets/img/Polera_001.webp` como foto por defecto en el catálogo de poleras y enriqueciendo la galería con los nuevos modelos.
  - Se implementó en `loadSiteConfig()` una migración automática que actualiza la imagen predeterminada en teléfonos u otros navegadores con caché previa a la nueva foto oficial, manteniendo intacta cualquier personalización propia que el usuario haya guardado.
  - Se verificó la suite de tests automatizada (`npm test` con `validate_landing.js` y `test_persistence.js`) y se desplegaron los cambios a GitHub Pages.


- **2026-11-28 (Corrección de Persistencia en Diseños Propios tras Refrescar):**
  - Se corrigió la condición restrictiva en `loadSiteConfig()` que descartaba la configuración guardada por el usuario en `localStorage` si faltaba la propiedad de versión o por detección de imágenes externas, lo que ocasionaba que las fotos por defecto volvieran a aparecer al recargar la página.
  - Se garantizó que `saveSiteConfig()` estructure e inyecte siempre `version: 2` y conserve fielmente las modificaciones en portada, catálogo de productos y galería.
  - Se añadió la capacidad de editar trabajos existentes ("✏️ Editar") en la tabla de administración de la galería y se sincronizó `adminGalleryList` en cada apertura del panel.
  - Se implementó la prueba automatizada `tests/test_persistence.js` vinculada a `npm test`.
- **2026-11-28 (Créditos de Análisis/Diseño y Sistema de Versión Fija de Compilación):**
  - Se incorporó la barra de créditos y compilación en el footer (`.footer-credits`): `"Análisis/Diseño de Andres Aguiar V", 2026,11,001  , "Santiago de Chile Contacto +56933395447 - Whatsapp +56933395447"`.
  - Se creó el archivo `version.json` y el script `scripts/compile.js` para gestionar e inyectar de manera fija el año actual, mes actual y número consecutivo de compilación al compilar la app.
  - Se configuró `package.json` con los scripts `"build": "node scripts/compile.js"` y `"compile": "node scripts/compile.js --next"`.
  - Se añadieron aserciones en `tests/validate_landing.js` validando la presencia del ID `footerCredits`, el autor Andres Aguiar V y el teléfono de contacto.
- **2026-11-28 (Corrección de Accesibilidad y Visibilidad en Panel de Configuración):**
  - Se corrigió el problema en el panel de administración donde la barra horizontal de pestañas y/o el scroll se ocultaban bajo el contenido.
  - Se implementó diseño adaptativo con botones estilo *pills* envolventes (`flex-wrap: wrap`), eliminando el forzado de scroll horizontal y garantizando que todas las pestañas (Portada, Catálogo, Galería, Textos y Respaldos) sean inmediatamente visibles y clickeables en cualquier resolución o dispositivo.
  - Se blindó la estructura flexbox de `.admin-panel-card` con `flex-shrink: 0`, `min-height: 0` en `.admin-panel-body` y fijación de cabecera y pie (`.admin-panel-footer`), evitando que la barra inferior de guardado se empuje fuera de pantalla.
  - Se añadió reseteo automático de scroll vertical en el cuerpo del panel al alternar entre pestañas y soporte responsive específico en `@media (max-width: 768px)`.
- **2026-11-27 (Integración de Fotos Reales y Despliegue en GitHub):**
  - Se organizaron y normalizaron las 32 fotos reales aportadas por el usuario en `assets/img/` a nombres web-safe compatibles con Safari/iOS y GitHub Pages.
  - Se configuró la foto real de portada Hero (`assets/img/polera-blanca-capibara.jpeg`), productos (`polera-kinder-2026.jpeg`) y se estructuró la galería con 18 trabajos reales de NovaPrint (poleras infantiles de animales, graduación kinder, packs navideños familiares, polera vinil Veneka 58, etc.).
  - Se actualizó `DEFAULT_CONFIG` y el HTML estático en `index.html` para que cualquier dispositivo (iPhone, Android, PC) cargue inmediatamente las fotos reales sin depender de `localStorage`.
  - Se subió todo el lote de imágenes y código a la rama `main` de GitHub.
- **2026-11-27 (Sincronización con GitHub):** Se enviaron exitosamente todos los commits locales acumulados a la rama remota `main` en GitHub (`https://github.com/AndresAguiarMarmol/landing-page-novaprint.git`), dejando el repositorio remoto completamente actualizado y al día.
- **2026-11-27 (Transición técnica a DTF y Vinilo Textil):**
  - Se eliminó totalmente la sublimación de la landing page, adoptando como técnicas exclusivas oficiales el **Estampado DTF Textil** y el **Vinilo Textil** (termofijado, reflectante, deportivo y de corte).
  - Se actualizaron metadatos SEO (`title`, `description`, `keywords`, Open Graph y Twitter Cards).
  - Se actualizaron los textos de Hero, Quiénes Somos, Misión, Visión, etiquetas de técnicas en el Catálogo de Productos, tarjetas de Precios, Proceso de Pedido (Paso 3) y Footer.
  - Se adaptó la Pregunta Frecuente 3 (FAQ) para explicar las diferencias y ventajas entre DTF y Vinilo Textil.
  - Se actualizaron los valores por defecto en `DEFAULT_CONFIG` (`texts` y `gallery`) en el script de `index.html`.
  - Se actualizó el validador automatizado `tests/validate_landing.js` verificando 0 ocurrencias de sublimación.
- **2026-11-26 (Eliminación de texto Navbar):** Se eliminó el atributo/texto residual `aria-label="NovaPrint Chile - Inicio"` del contenedor del logotipo (`logo-container`) en la barra del menú horizontal superior en [index.html](file:///d:/Carpetas/Desarrollos/Desarrollos%20WEB/Landing%20Page%20Novaprint/index.html#L1942).
- **2026-11-26 (Gestión Dinámica de Textos en Panel Admin):**
  - Se incorporó la pestaña **"📝 Textos & Contenidos"** dentro del panel protegido (`BenChrist2026`).
  - Ahora se pueden editar a voluntad: Misión, Visión, historia de Quiénes Somos (título y párrafos 1 y 2), titular y subtítulo del Hero, badges de confianza, precios referenciales y datos de contacto/horarios.
  - Se asignaron IDs semánticos en el DOM (`textMision`, `textVision`, `textAboutTitle`, etc.) para renderizado dinámico en vivo.
  - Persistencia de textos integrada en `localStorage` (`novaprint_site_config.texts`) y sincronizada con la exportación/importación JSON.
- **2026-11-26 (Panel de Configuración Protegido):** Implementación del sistema de administración y configuración de fotos protegido por contraseña (`BenChrist2026`) con pestañas para portada, catálogo y galería.
- **2026-11-26 (Ajuste Navbar):** Se eliminó el texto redundante "NOVAPRINT CHILE" contiguo a la imagen del logotipo en el menú horizontal superior.
- **2026-11-26 (Configuración de Git & GitHub):** Inicialización de repositorio limpio para NovaPrint SpA, creación de README.md, .gitignore y remote hacia `landing-page-novaprint.git`.
- **2026-11-26 (Landing Page):** Creación e implementación completa de la Landing Page para **NovaPrint SpA** (`index.html`) conforme a la especificación oficial con 11 secciones, catálogo, galería, precios y cotizador directo a WhatsApp.
