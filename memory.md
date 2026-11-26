# memory.md — Memoria del proyecto: Landing Page NovaPrint Chile

Registro de todo lo que debe preservarse entre sesiones de trabajo: arquitectura de datos, decisiones técnicas tomadas e historial de cambios.
**Los agentes deben leer este archivo antes de empezar y actualizarlo al terminar cada tarea** (ver `AGENTS.md`).

---

## 1. Estructura de datos y persistencia

### A. Persistencia y Canales de Contacto
- **Canal Principal de Conversión:** WhatsApp directo a `+56 9 7495 9200` (`https://wa.me/56974959200`).
- **Cotizador Rápido:** Formulario dinámico que captura Nombre, Tipo de prenda o pack, Cantidad estimada y Detalles, generando un mensaje estructurado con codificación URI para WhatsApp.
- **Botones de Catálogo y Packs:** Enlaces preconfigurados con parámetros `text` específicos para cada producto (Poleras, Polerones, Buzos, Gorras, Bolsas, Corporativo, Planes por mayor y al detalle).

### B. Fuente de Datos de la Galería (`GALLERY_DATA`)
La galería interactiva de fotos se alimenta de un arreglo JavaScript estructurado ubicado al inicio del script en `index.html`:
```javascript
const GALLERY_DATA = [
  {
    id: 1,
    title: "...",
    category: "poleras" | "polerones" | "buzos" | "gorras",
    categoryLabel: "...",
    description: "...",
    image: "url_o_ruta_local"
  },
  ...
];
```
Esto permite al usuario o desarrollador agregar, editar o reemplazar fotos reales sin modificar la estructura del DOM en HTML.

---

## 2. Decisiones vigentes

Decisiones tomadas para la Landing Page NovaPrint:

- **Archivo Único Autocontenido (`index.html`):** Desarrollado en un solo archivo con HTML5 semántico, CSS3 puro en `<style>` y JavaScript Vanilla en `<script>`, sin dependencias complejas ni backend. Es 100% compatible con apertura directa por doble clic (`file://`) y publicación inmediata en GitHub Pages o cualquier hosting estático.
- **Identidad Visual y Paleta Oficial:**
  - Primario (Textos y títulos): `#26243B` (Azul marino oscuro).
  - Secundario (Iconos, detalles y hover): `#4A7CE0` (Azul brillante).
  - Acción / CTA (Botones principales y tarjeta destacada): `#D81B7E` (Magenta corporativo).
  - Acento (Badges y micro-detalles): `#F7E200` (Amarillo).
  - Fondos: `#FFFFFF` y `#F8F9FA` para máxima limpieza y contraste.
- **Tipografía Oficial:** Google Fonts (*Montserrat* para titulares de alto impacto e *Inter* para lectura clara y legible de párrafos y especificaciones).
- **Logotipo Corporativo:** Almacenado localmente en `assets/img/logo-novaprint.jpg` y `Logotipo Novaprint.JPG`, integrado en la cabecera (Navbar fija) y pie de página (Footer) con soporte de fallback.
- **Lightbox / Visor Modal:** Implementado en JavaScript puro con navegación previa/siguiente, cierre por botón ✕, clic exterior y teclas de acceso rápido (Escape, Flechas).
- **Acordeón FAQ Accesible:** Comportamiento toggle que calcula dinámicamente `maxHeight` para transiciones fluidas.
- **Botón Flotante Fijo:** Botón de WhatsApp permanente en la esquina inferior derecha con animación pulsante y tooltip informativo.

---

## 3. Historial de cambios

- **2026-11-26:** Creación e implementación completa de la Landing Page para **NovaPrint SpA** (`index.html`) conforme a la especificación oficial:
  - 11 secciones obligatorias: Navbar fija con menú hamburguesa móvil, Hero de alta conversión, Quiénes Somos / Misión / Visión, Catálogo de 6 productos clave con cotización directa, Precios referenciales y packs (destacando Poleras por Mayor a $10.000 CLP), Galería interactiva con filtros y visor Lightbox, Proceso de pedido en 4 pasos, Propuesta de valor, Preguntas frecuentes con acordeón interactivo, Cotizador rápido con generación automática de WhatsApp y Footer completo con botón flotante fijo.
  - Integración del logotipo oficial `assets/img/logo-novaprint.jpg` y `Logotipo Novaprint.JPG`.
  - Configuración de metadatos SEO y etiquetas Open Graph para previsualización al compartir por WhatsApp.
  - Validación automatizada con script Node (`tests/validate_landing.js`) verificando 16 enlaces de WhatsApp, IDs y componentes clave.
