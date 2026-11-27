# AGENTS.md — Landing Page NovaPrint Chile

Guía para agentes de IA que trabajen en este proyecto.

## Memoria del proyecto (`memory.md`) — OBLIGATORIO
`memory.md` guarda todo lo que debe preservarse entre sesiones: la estructura de datos (`GALLERY_DATA`), las decisiones de diseño/arquitectura vigentes y el historial de cambios.

1. **Al empezar cualquier tarea:** leer `memory.md` completo antes de tocar código.
2. **Durante la tarea:** respetar la estructura y diseño oficial de NovaPrint (paleta de colores, contacto directo a WhatsApp, catálogo, precios, galería y cotizador).
3. **Al terminar cualquier tarea que cambie algo:** actualizar `memory.md`:
   - Sección 1 si cambia la estructura de datos o flujos de contacto.
   - Sección 2 si se toma, cambia o elimina una decisión arquitectónica o de diseño.
   - Sección 3: añadir arriba una entrada con la fecha y un resumen breve del cambio.
4. Si `memory.md` y el código no coinciden, avisar al usuario antes de seguir.

---

## Descripción del proyecto
Landing page comercial de alta conversión para **NovaPrint SpA** (Santiago, Chile), empresa de personalización textil, estampados DTF y vinilo textil para empresas, eventos, colegios y público particular.

---

## Stack y restricciones técnicas
- **HTML5 semántico:** `index.html` con estructura accesible, microformatos y metadatos SEO / Open Graph completos para WhatsApp y redes sociales.
- **CSS3 integrado y autocontenido:** Desarrollado dentro de la etiqueta `<style>` con variables CSS de marca (`--color-primary`, `--color-secondary`, `--color-cta`, etc.), diseño *Mobile-First*, flexbox y CSS grid responsivo.
- **JavaScript Vanilla puro:**
  - Sin frameworks ni dependencias de backend.
  - Arreglo `GALLERY_DATA` al inicio del script para facilitar el reemplazo y adición de trabajos reales.
  - Visor Lightbox nativo con navegación previa/siguiente y teclado.
  - Filtro por categorías dinámico en tiempo real.
  - Acordeón FAQ accesible.
  - Generador de mensaje estructurado hacia la API de WhatsApp (`wa.me/56974959200`).
- **Compatibilidad directa:** Debe poder visualizarse abriendo `index.html` con doble clic (`file://`) o mediante un servidor estático ligero (`python -m http.server`, GitHub Pages).

---

## Cómo probar
1. **Navegación general:** Abrir `index.html` en el navegador y verificar que la consola no tenga errores ni advertencias.
2. **Enlaces de WhatsApp:** Probar los botones de cotización en el Hero, Catálogo de Productos y Tarjetas de Precios.
3. **Galería interactiva:** Probar los filtros por categoría y abrir el visor modal Lightbox.
4. **Formulario Cotizador:** Llenar el formulario al pie y hacer clic en enviar para validar que el texto se transfiera a WhatsApp.
5. **Responsividad:** Probar en vista móvil (375px / 390px) para verificar el menú hamburguesa desplegable y el botón flotante.
6. **Validación automatizada:** Ejecutar `node tests/validate_landing.js` para asegurar que todos los IDs y enlaces estén íntegros.

---

## Formato de respuesta al terminar una tarea
- Resumen de 3-4 líneas de lo creado o cambiado.
- Pasos para probarlo.
- Decisiones tomadas por cuenta propia que el usuario deba revisar.
- Confirmar que `memory.md` se ha actualizado.
