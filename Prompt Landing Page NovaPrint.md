# ROL Y OBJETIVO
Actúa como un Desarrollador Web Senior y Diseñador UI/UX especialista en sitios de alta conversión para PyMEs. Diseña y programa una Landing Page moderna, rápida y 100% responsiva (Mobile-First) para **NovaPrint**, empresa en Santiago de Chile dedicada a la sublimación y estampado personalizado de prendas textiles.

# PERFIL DEL NEGOCIO
- **Nombre:** NovaPrint
- **Rubro:** Sublimación, estampado DTF y personalización textil (pedidos al detalle y por mayor para empresas, eventos, colegios, equipos y particulares).
- **Productos principales:** Poleras, polerones, buzos, gorras, bolsas reutilizables y artículos promocionales.
- **Ubicación:** Santiago, Chile.
- **Contacto directo:** WhatsApp +56 9 7495 9200.

# ESTRUCTURA Y SECCIONES OBLIGATORIAS
Desarrolla la página con navegación fluida (smooth scroll) siguiendo este orden:

1. **Barra de Navegación (Navbar fija):**
   - Logotipo de NovaPrint (espacio para imagen o texto estilizado).
   - Menú: Inicio, Quiénes Somos, Productos, Precios, Galería, Cómo Pedir, Contacto.
   - Botón destacado (CTA): "Cotizar por WhatsApp".
   - Menú hamburguesa funcional para móviles.

2. **Hero Section (Portada):**
   - Titular de alto impacto centrado en personalización y durabilidad (ej. *"Tu diseño, tu estilo: estampado textil de alta calidad"*).
   - Subtítulo breve mencionando sublimación, DTF, poleras, polerones, buzos y gorras.
   - Dos botones: CTA principal ("Cotizar ahora" -> enlace directo a WhatsApp) y CTA secundario ("Ver Precios y Packs").
   - Espacio destacado para una fotografía principal de productos terminados.

3. **Quiénes Somos, Misión y Visión:**
   - **Quiénes Somos:** Historia breve y cercana destacando experiencia, dedicación al detalle y tecnología de estampado.
   - **Misión:** Entregar prendas personalizadas con colores vibrantes y acabados duraderos, acompañando al cliente desde la idea hasta la entrega.
   - **Visión:** Consolidarse como el taller referente en estampado y sublimación en Santiago por su calidad, puntualidad y trato cercano.
   - *Diseño:* Presentar Misión y Visión en tarjetas diferenciadas con iconos vectoriales limpios.

4. **Catálogo de Productos:**
   - Tarjetas responsivas para: **Poleras, Polerones, Buzos, Gorras, Bolsas y Pedidos Corporativos**.
   - Cada tarjeta debe incluir: espacio para imagen, nombre del producto, técnicas disponibles (Sublimación / DTF) y un botón "Cotizar este producto" que abra WhatsApp con un mensaje prellenado indicando la prenda elegida.

5. **Precios Referenciales y Packs (Al Detalle y Por Mayor):**
   - **Diseño:** 3 tarjetas comparativas de precios (destacando visualmente la opción más popular con una etiqueta como *"Más elegido"* o *"Mejor valor"*), expresados en pesos chilenos (CLP):
     1. **Polera al Detalle (Unidad):** Desde **$12.000 CLP**. Ideal para regalos, diseños únicos o pruebas. Incluye estampado de alta calidad (Sublimación o DTF) sin pedido mínimo.
     2. **Poleras por Mayor (Destacado):** Desde **$10.000 CLP c/u**. Ideal para empresas, equipos, colegios o eventos. Precio especial por volumen, asesoría en adaptación de diseño y prioridad de entrega.
     3. **Packs Personalizados (Poleras + Polerones / Gorras / Bolsas):** **Cotización a medida**. Combos armados para emprendimientos, uniformes o campañas promocionales con descuento progresivo por cantidad.
   - **Interacción:** Cada tarjeta debe tener un botón ("Pedir por WhatsApp") que abra el chat de `+56 9 7495 9200` con un mensaje prellenado indicando el plan o pack seleccionado.
   - **Nota aclaratoria al pie de la sección:** Texto breve indicando que los valores son referenciales y pueden variar según talla, tipo de tela, tamaño del estampado o cantidad final.

6. **Galería de Fotos Interactiva (Portafolio de Trabajos):**
   - **Filtros por categoría** con JavaScript puro: *Todos, Poleras, Polerones, Buzos, Gorras*.
   - **Cuadrícula responsiva** (3 columnas en escritorio, 2 en tablet, 1 en móvil) con efecto *hover* que muestre el título del trabajo.
   - **Visor Lightbox (Modal):** Al hacer clic en cualquier fotografía, debe abrirse en grande con botón de cierre y flechas para avanzar/retroceder.
   - **Carga fácil:** Estructura el arreglo de imágenes en un objeto JavaScript al inicio del `<script>` (compatible con formato `.webp` o `.jpg`) para agregar o reemplazar fotos sin tocar el HTML.

7. **Proceso de Pedido (4 Pasos):**
   - Flujo claro y visual: 1. Envíanos tu idea o logo -> 2. Cotizamos y aprobamos la muestra digital -> 3. Estampamos tu pedido -> 4. Retiro o despacho.

8. **Propuesta de Valor (¿Por qué NovaPrint?):**
   - 4 bloques con iconos: Colores que no se destiñen, atención personalizada, descuentos por volumen y cumplimiento en plazos.

9. **Preguntas Frecuentes (FAQ):**
   - Acordeón interactivo respondiendo: pedido mínimo, formatos de archivo aceptados (PNG, PDF, SVG, etc.), tiempos de entrega y modalidades de despacho.

10. **Contacto y Cotizador Rápido:**
    - Formulario simple (Nombre, Tipo de prenda o pack, Cantidad estimada, Detalles del diseño) que al enviarse arme automáticamente un mensaje estructurado y redirija al WhatsApp `+56 9 7495 9200`.
    - Horario de atención, ubicación (Santiago, Chile) y enlace directo a WhatsApp.

11. **Footer y Botón Flotante:**
    - Pie de página con enlaces rápidos, datos de contacto y derechos de autor de NovaPrint.
    - Botón flotante fijo de WhatsApp en la esquina inferior derecha.

# LINEAMIENTOS DE DISEÑO (UI/UX) E IDENTIDAD VISUAL
- **Logotipo:** Integrar el archivo `Logotipo Novaprint.JPG` (o su versión PNG/WebP con fondo transparente) en la esquina izquierda de la Navbar y en el Footer.
- **Paleta de colores oficial (basada en el logotipo de NOVAPRINT CHILE):**
  - Color Primario (Textos y títulos): `#26243B` (Azul marino oscuro).
  - Color Secundario (Iconos, detalles y hover): `#4A7CE0` (Azul brillante).
  - Color de Acción / CTA (Botones principales y tarjeta destacada): `#D81B7E` (Magenta).
  - Color de Acento (Etiquetas y micro-detalles): `#F7E200` (Amarillo).
  - Fondos: `#FFFFFF` y `#F8F9FA` para mantener un estilo limpio y moderno.
- **Tipografía:** Google Fonts (*Montserrat* o *Poppins* en negrita para títulos, evocando la solidez de "NOVAPRINT", e *Inter* para párrafos).
- **Accesibilidad y rendimiento:** Alto contraste (usar texto blanco sobre `#D81B7E` y `#26243B`, y texto `#26243B` sobre `#F7E200`), carga diferida (`loading="lazy"`) en imágenes y transiciones suaves.

# REQUISITOS TÉCNICOS
- Entregar todo en un **único archivo `index.html` autocontenido** (HTML5 semántico, CSS3 en `<style>` y JavaScript puro en `<script>`), sin dependencias de backend y listo para publicar en GitHub Pages.
- Incluir etiquetas `<meta>` de SEO básico (título, descripción y Open Graph para que el enlace se vea bien al compartirlo por WhatsApp).