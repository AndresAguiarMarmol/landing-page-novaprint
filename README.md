# NovaPrint Chile — Landing Page Oficial

Landing page moderna, rápida y 100% responsiva (Mobile-First) para **NovaPrint SpA**, empresa en Santiago de Chile especializada en estampado DTF, vinilo textil y personalización textil de alta fidelidad.

![NovaPrint Chile](assets/img/logo-novaprint.jpg)

## 📌 Características Principales

1. **Barra de Navegación Fija (Navbar):**
   - Logotipo oficial de NovaPrint.
   - Enlaces con navegación fluida (*smooth scroll*): Inicio, Quiénes Somos, Productos, Precios, Galería, Cómo Pedir y Contacto.
   - Botón CTA directo a WhatsApp y menú hamburguesa accesible para dispositivos móviles.

2. **Hero Section (Portada de Alta Conversión):**
   - Titular de impacto: *"Tu diseño, tu estilo: estampado textil de alta fidelidad"*.
   - Botones de acción directa: *"Cotizar ahora por WhatsApp"* y *"Ver Precios y Packs"*.
   - Badges de confianza: Colores que no destiñen, pedidos desde 1 unidad y envíos a todo Chile.

3. **Quiénes Somos, Misión y Visión:**
   - Historia y propuesta del taller en Santiago combinando cuidado artesanal y tecnología digital.
   - Tarjetas diferenciadas de Misión y Visión con iconos vectoriales limpios.

4. **Catálogo de Productos:**
   - Tarjetas responsivas para: **Poleras, Polerones, Buzos, Gorras, Bolsas Reutilizables y Pedidos Corporativos**.
   - Técnicas especificadas (DTF Textil / Vinilo Textil).
   - Botón *"Cotizar este producto"* con mensaje prellenado en WhatsApp para cada prenda.

5. **Precios Referenciales y Packs:**
   - Comparativa de 3 planes:
     - **Polera al Detalle:** Desde $12.000 CLP (desde 1 unidad).
     - **Poleras por Mayor (Destacado):** Desde $10.000 CLP c/u (sobre 10 unidades).
     - **Packs Personalizados:** Presupuesto a medida con descuento progresivo.
   - Nota aclaratoria de valores referenciales.

6. **Galería Interactiva con Visor Lightbox:**
   - Filtros en tiempo real por categoría con JavaScript puro (*Todos, Poleras, Polerones, Buzos, Gorras*).
   - Cuadrícula responsiva con efecto hover.
   - Visor Lightbox (Modal) en pantalla completa con navegación anterior/siguiente, cierre por botón ✕, clic fuera y teclas de acceso rápido (`Esc`, `←`, `→`).
   - Colección de imágenes estructurada en el arreglo `GALLERY_DATA` al inicio del script para facilitar el reemplazo futuro por fotos reales.

7. **Proceso de Pedido (4 Pasos Claros):**
   - 1. Envíanos tu idea o logo.
   - 2. Cotización y muestra digital (mockup).
   - 3. Estampamos con precisión DTF / Vinilo Textil.
   - 4. Retiro en Santiago o despacho a regiones.

8. **Propuesta de Valor:**
   - 4 pilares: Colores que no se destiñen, atención personalizada, descuentos por volumen y cumplimiento estricto de plazos.

9. **Preguntas Frecuentes (FAQ):**
   - Acordeón interactivo para dudas sobre pedido mínimo, formatos aceptados (PNG, PDF, AI, SVG), tiempos de confección y despachos.

10. **Cotizador Rápido y Contacto Directo:**
    - Formulario dinámico (Nombre, Prenda/Pack, Cantidad, Detalles) que genera automáticamente la cotización estructurada y abre WhatsApp (+56 9 7495 9200).
    - Tarjeta de información con horarios, ubicación en Santiago y enlaces directos.

11. **Footer y Botón Flotante:**
    - Pie de página completo con enlaces, datos de contacto y copyright.
    - Botón flotante pulsante de WhatsApp en la esquina inferior derecha con tooltip de ayuda.

---

## 🎨 Identidad Visual y Paleta de Colores

- **Primario (Títulos y textos):** `#26243B` (Azul marino oscuro).
- **Secundario (Detalles e iconos):** `#4A7CE0` (Azul brillante).
- **Acción / CTA (Botones principales):** `#D81B7E` (Magenta vibrante).
- **Acento (Etiquetas y badges):** `#F7E200` (Amarillo).
- **Fondos:** `#FFFFFF` y `#F8F9FA`.
- **Tipografías:** Google Fonts (*Montserrat* e *Inter*).

---

## 🚀 Despliegue en GitHub Pages

Este proyecto está diseñado en un **único archivo autocontenido (`index.html`)** sin necesidad de Node.js, bundlers ni compilación.

Para activarlo en GitHub Pages:
1. Sube este repositorio a GitHub.
2. Dirígete a **Settings > Pages** en tu repositorio.
3. En **Build and deployment > Source**, selecciona **Deploy from a branch**.
4. En **Branch**, selecciona `main` y la carpeta `/ (root)`, luego haz clic en **Save**.
5. En un par de minutos tu landing page estará publicada y accesible en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.

---

## 🛠️ Estructura del Proyecto

```text
├── index.html                           # Landing page completa autocontenida
├── Logotipo Novaprint.JPG               # Logotipo oficial en la raíz
├── assets/
│   └── img/
│       └── logo-novaprint.jpg           # Logotipo en directorio assets
├── tests/
│   └── validate_landing.js              # Script de validación de elementos y enlaces
├── AGENTS.md                            # Guía de desarrollo y reglas de agentes
├── memory.md                            # Memoria técnica del proyecto
└── README.md                            # Documentación general
```

---

## 📞 Contacto

- **Empresa:** NovaPrint SpA
- **WhatsApp:** [+56 9 7495 9200](https://wa.me/56974959200)
- **Ubicación:** Santiago, Chile
