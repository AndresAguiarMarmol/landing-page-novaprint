# memory.md — Memoria del proyecto: Landing Page NovaPrint Chile

Registro de todo lo que debe preservarse entre sesiones de trabajo: arquitectura de datos, decisiones técnicas tomadas e historial de cambios.
**Los agentes deben leer este archivo antes de empezar y actualizarlo al terminar cada tarea** (ver `AGENTS.md`).

---

## 1. Estructura de datos y persistencia

### A. Persistencia y Configuración Dinámica de Fotos
- **Clave `localStorage` (`novaprint_site_config`):** Guarda la configuración de fotografías personalizada por el usuario administrador (hero, about, los 6 productos y el arreglo de la galería de trabajos). Si no existe, se cargan automáticamente los valores por defecto de `DEFAULT_CONFIG`.
- **Clave `sessionStorage` (`novaprint_admin_auth`):** Almacena el estado de autenticación de la sesión del administrador (`"true"` tras ingresar la clave correcta).
- **Canal Principal de Conversión:** WhatsApp directo a `+56 9 7495 9200` (`https://wa.me/56974959200`).
- **Cotizador Rápido:** Formulario dinámico que captura Nombre, Tipo de prenda o pack, Cantidad estimada y Detalles, generando un mensaje estructurado con codificación URI para WhatsApp.
- **Botones de Catálogo y Packs:** Enlaces preconfigurados con parámetros `text` específicos para cada producto (Poleras, Polerones, Buzos, Gorras, Bolsas, Corporativo, Planes por mayor y al detalle).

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
Esto permite al usuario o desarrollador agregar, editar o reemplazar fotos reales tanto desde el código fuente como desde el Panel de Configuración protegido.

---

## 2. Decisiones vigentes

Decisiones tomadas para la Landing Page NovaPrint:

- **Panel de Administración Protegido por Contraseña:**
  - **Contraseña:** `BenChrist2026`.
  - **Acceso:** Mediante botón discreto en el footer (`🔒 Configuración`) o atajo de teclado global `Ctrl + Shift + A` (o `Alt + A`).
  - **Capacidades:** Permite cambiar fotos del Hero, Quiénes Somos, los 6 productos del catálogo, y gestionar de forma completa la Galería (añadir, editar, eliminar ítems). Admite tanto rutas locales (`assets/img/...`), URLs remotas, o subida directa de archivos convertidos a base64 Data URL vía `FileReader`.
  - **Respaldos y Portabilidad:** Incluye funciones para descargar la configuración en archivo `.json`, cargar respaldos, copiar el JSON al portapapeles y restablecer fotos de fábrica.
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

---

## 3. Historial de cambios

- **2026-11-26 (Panel de Configuración Protegido):**
  - Implementación del sistema de administración y configuración de fotos protegido por contraseña (`BenChrist2026`).
  - Modal de autenticación con bloqueo de acceso y gestión de sesión en `sessionStorage`.
  - Panel de administración con 4 pestañas: Portada & Quiénes Somos, Catálogo de 6 productos, Gestor CRUD de Galería y Pestaña de Respaldos (Exportar/Importar JSON y restablecer por defecto).
  - Soporte de subida directa de archivos locales mediante `FileReader` a base64, rutas relativas y URLs remotas.
  - Persistencia en `localStorage` (`novaprint_site_config`) y aplicación inmediata en el DOM con notificaciones Toast.
  - Acceso desde botón en el footer y atajo de teclado `Ctrl + Shift + A`.
- **2026-11-26 (Ajuste Navbar):** Se eliminó el texto redundante "NOVAPRINT CHILE" contiguo a la imagen del logotipo en el menú horizontal superior (`index.html`), dejando exclusivamente el isotipo/logotipo gráfico oficial.
- **2026-11-26 (Configuración de Git & GitHub):** Inicialización de repositorio limpio para NovaPrint SpA, creación de README.md, .gitignore y remote hacia `landing-page-novaprint.git`.
- **2026-11-26 (Landing Page):** Creación e implementación completa de la Landing Page para **NovaPrint SpA** (`index.html`) conforme a la especificación oficial con 11 secciones, catálogo, galería, precios y cotizador directo a WhatsApp.
