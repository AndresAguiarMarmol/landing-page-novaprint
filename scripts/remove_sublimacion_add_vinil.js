const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Título y SEO
html = html.replace(
  '<title>NovaPrint Chile | Sublimación, Estampado DTF y Personalización Textil</title>',
  '<title>NovaPrint Chile | Estampado DTF, Vinilo Textil y Personalización</title>'
);

html = html.replace(
  '<meta name="description" content="Taller de sublimación y estampado DTF textil en Santiago, Chile. Personalización de poleras, polerones, buzos, gorras y bolsas al detalle y por mayor. ¡Cotiza online!">',
  '<meta name="description" content="Taller de estampado DTF y vinilo textil en Santiago, Chile. Personalización de poleras, polerones, buzos, gorras y bolsas al detalle y por mayor. ¡Cotiza online!">'
);

html = html.replace(
  'estampado textil santiago, sublimacion chile, estampado DTF santiago, poleras personalizadas, polerones estampados, gorras personalizadas, ropa corporativa chile, novaprint chile',
  'estampado textil santiago, estampado DTF santiago, vinilo textil chile, vinil textil santiago, poleras personalizadas, polerones estampados, gorras personalizadas, ropa corporativa chile, novaprint chile'
);

html = html.replace(
  '<meta property="og:title" content="NovaPrint Chile | Estampado DTF y Sublimación Textil de Alta Calidad">',
  '<meta property="og:title" content="NovaPrint Chile | Estampado DTF y Vinilo Textil de Alta Calidad">'
);

html = html.replace(
  '<meta name="twitter:title" content="NovaPrint Chile | Estampado Textil DTF y Sublimación">',
  '<meta name="twitter:title" content="NovaPrint Chile | Estampado Textil DTF y Vinil Textil">'
);

// 2. Hero Section
html = html.replace(
  '<span class="badge-secondary">Sublimación & DTF Textil</span>',
  '<span class="badge-secondary">DTF Textil & Vinil Textil</span>'
);

html = html.replace(
  'Especialistas en <strong>sublimación y tecnología DTF de última generación</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!',
  'Especialistas en <strong>estampado DTF de última generación y vinilo textil termotransferible</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!'
);

// 3. Quiénes Somos, Misión y Visión
html = html.replace(
  'impresión DTF textil y sublimación digital',
  'impresión DTF textil y vinilo textil de alta precisión'
);

html = html.replace(
  'Consolidarnos como el taller referente de estampado y sublimación en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.',
  'Consolidarnos como el taller referente de estampado DTF y vinilo textil en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.'
);

html = html.replace(
  'alt="Taller de estampado y sublimación NovaPrint"',
  'alt="Taller de estampado DTF y vinilo textil NovaPrint"'
);

// 4. Catálogo de Productos
html = html.replace(
  '<span class="technique-tag">Sublimación</span>',
  '<span class="technique-tag">Vinilo Textil</span>'
);

html = html.replace(
  '<span class="technique-tag">Sublimación en Malla</span>',
  '<span class="technique-tag">Vinil Textil Termotransferible</span>'
);

html = html.replace(
  '<span class="technique-tag">Sublimación Full Color</span>',
  '<span class="technique-tag">DTF Textil Full Color</span>'
);

html = html.replace(
  '<span class="technique-tag">Sublimación Masiva</span>',
  '<span class="technique-tag">Vinil Deportivo y Corporativo</span>'
);

// 5. Precios
html = html.replace(
  '<span>Estampado en Sublimación o DTF de alta resolución</span>',
  '<span>Estampado en DTF o Vinilo Textil de alta resolución</span>'
);

// 6. Proceso de Pedido (Paso 3)
html = html.replace(
  'Procesamos tus prendas en nuestro taller con tecnología DTF o sublimación de alta resolución, aplicando control estricto de temperatura y fijación.',
  'Procesamos tus prendas en nuestro taller con tecnología DTF o vinilo textil de alta precisión, aplicando control estricto de temperatura, presión y fijación duradera.'
);

// 7. Preguntas Frecuentes (FAQ 3)
html = html.replace(
  '<span>¿Cuál es la diferencia entre Sublimación y DTF Textil?</span>',
  '<span>¿Cuál es la diferencia entre Estampado DTF y Vinilo Textil?</span>'
);

html = html.replace(
  `La <strong>sublimación</strong> transfiere la tinta directamente dentro de las fibras de poliéster o telas claras, dejando tacto cero (la tela respira igual). El <strong>DTF (Direct to Film)</strong> permite imprimir a todo color sobre cualquier color de tela (incluyendo negro y colores oscuros) y sobre cualquier material (100% algodón, poliéster, mezclas), con una definición fotográfica y alta resistencia al estiramiento.`,
  `El <strong>DTF (Direct to Film)</strong> es ideal para diseños a todo color, ilustraciones con degradados complejos y fotografías sobre cualquier color y tipo de tela (algodón, poliéster o mezclas), logrando acabados elásticos y tacto suave. El <strong>Vinilo Textil</strong> (de corte, reflectante, metálico o glitter) es la mejor opción para números, dorsales, siluetas vectoriales y tipografías con colores sólidos ultra definidos, garantizando una adherencia y durabilidad insuperable ante el uso y lavado intensivo.`
);

// 8. Footer
html = html.replace(
  'Especialistas en estampado DTF, sublimación y personalización textil en Santiago de Chile. Calidad, rapidez y durabilidad para tus proyectos.',
  'Especialistas en estampado DTF, vinilo textil y personalización en Santiago de Chile. Calidad, rapidez y durabilidad para tus proyectos.'
);

// 9. DEFAULT_CONFIG y Script JS
html = html.replace(
  `heroSubtitle: "Especialistas en <strong>sublimación y tecnología DTF de última generación</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!",`,
  `heroSubtitle: "Especialistas en <strong>estampado DTF de última generación y vinilo textil termotransferible</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!",`
);

html = html.replace(
  `aboutStory1: "En <strong>NovaPrint Chile</strong> nacimos con una meta clara: que ninguna idea, logo o emprendimiento pierda fuerza al plasmarse en una prenda. Ubicados en Santiago, combinamos la calidez del trato personalizado con tecnología de punta en <strong>impresión DTF textil y sublimación digital</strong>.",`,
  `aboutStory1: "En <strong>NovaPrint Chile</strong> nacimos con una meta clara: que ninguna idea, logo o emprendimiento pierda fuerza al plasmarse en una prenda. Ubicados en Santiago, combinamos la calidez del trato personalizado con tecnología de punta en <strong>impresión DTF textil y vinilo textil de alta precisión</strong>.",`
);

html = html.replace(
  `vision: "Consolidarnos como el taller referente de estampado y sublimación en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.",`,
  `vision: "Consolidarnos como el taller referente de estampado DTF y vinilo textil en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.",`
);

html = html.replace(
  `description: "Sublimación full color en polera de poliéster tacto algodón",`,
  `description: "Estampado DTF textil full color y detalles en vinil en polera",`
);

html = html.replace(
  `description: "Sublimación frontal sobre panel de poliéster acolchado",`,
  `description: "Vinilo termotransferible y DTF sobre panel frontal",`
);

fs.writeFileSync(indexPath, html, 'utf8');

// Comprobación de que no queden ocurrencias de sublimación
const remaining = (html.match(/sublima/gi) || []).length;
console.log('Replacements complete. Remaining sublima count:', remaining);
