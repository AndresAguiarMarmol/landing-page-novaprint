const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Actualizar imágenes estáticas en el HTML
// About image
html = html.replace(
  /<img id="siteAboutImg"\s+src="[^"]*"/,
  '<img id="siteAboutImg" src="assets/img/aca-tu-diseno.jpg"'
);

// Corporativos image
html = html.replace(
  /<img id="prodImg_corporativos"\s+src="[^"]*"/,
  '<img id="prodImg_corporativos" src="assets/img/pack-familiar-navidad-blanco.jpeg"'
);

// Poleras image
html = html.replace(
  /<img id="prodImg_poleras"\s+src="[^"]*"/,
  '<img id="prodImg_poleras" src="assets/img/Polera_001.webp"'
);

// 2. Definir la lista de los 41 modelos de polera seleccionados en el PC (sin duplicados)
const selectedPoleraNumbers = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
  24, 25, 26, 27, 28, 29, 30, 31, 32,
  34, 35, 36, 37, 38, 39, 40,
  43, 44,
  46, 47, 48, 49, 50, 51
];

const cleanGallery = selectedPoleraNumbers.map((num, idx) => {
  const pad = String(num).padStart(3, '0');
  const filename = `Polera_${pad}.webp`;
  return {
    id: 100 + idx + 1,
    title: `Polera Estampada DTF - Modelo ${String(idx + 1).padStart(2, '0')}`,
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Estampado DTF textil de alta fidelidad sobre algodón peinado premium",
    image: `assets/img/${filename}`
  };
});

// Agregar afiche promocional
cleanGallery.push({
  id: 200,
  title: "Promo DTF Navideño 2x",
  category: "poleras",
  categoryLabel: "Poleras",
  description: "Afiche oficial de promoción navideña NovaPrint en técnica DTF",
  image: "assets/img/promo-navidad-dtf.jpeg"
});

console.log('Total ítems únicos en galería (sin duplicados):', cleanGallery.length);

const cleanGalleryJson = JSON.stringify(cleanGallery, null, 8);

// 3. Actualizar DEFAULT_CONFIG
const defConfigRegex = /const DEFAULT_CONFIG = \{[\s\S]*?\n    \};/;
const newDefConfig = `const DEFAULT_CONFIG = {
      version: 5,
      hero: "assets/img/polera-blanca-capibara.jpeg",
      about: "assets/img/aca-tu-diseno.jpg",
      products: {
        poleras: "assets/img/Polera_001.webp",
        polerones: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=700&q=80",
        buzos: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80",
        gorras: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80",
        bolsas: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80",
        corporativos: "assets/img/pack-familiar-navidad-blanco.jpeg"
      },
      texts: {
        // Hero
        heroTitle: "Tu diseño, tu estilo: <span class=\\"highlight\\">estampado textil</span> de alta fidelidad",
        heroSubtitle: "Especialistas en <strong>estampado DTF de última generación y vinilo textil termotransferible</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!",
        heroBadge1: "Colores vivos y duraderos",
        heroBadge2: "Desde 1 unidad sin límites",
        heroBadge3: "Envíos a todo Chile",

        // Quiénes Somos, Misión y Visión
        aboutTitle: "Pasión y precisión en cada estampado textil",
        aboutStory1: "En <strong>NovaPrint Chile</strong> nacimos con una meta clara: que ninguna idea, logo o emprendimiento pierda fuerza al plasmarse en una prenda. Ubicados en Santiago, combinamos la calidez del trato personalizado con tecnología de punta en <strong>impresión DTF textil y vinilo textil de alta precisión</strong>.",
        aboutStory2: "Nos preocupamos minuciosamente de la resolución de cada archivo, la temperatura justa de planchado y la selección de telas de primera calidad. Ya sea que necesites una polera única para un regalo especial o cientos de uniformes para tu empresa, en NovaPrint cuidamos cada detalle con la misma dedicación.",
        mision: "Entregar prendas personalizadas con colores vibrantes y acabados duraderos, acompañando a cada cliente desde la conceptualización de su idea hasta la entrega puntual de su pedido.",
        vision: "Consolidarnos como el taller referente de estampado DTF y vinilo textil en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.",

        // Precios
        priceDetailAmount: "$12.000",
        priceDetailDesc: "Ideal para regalos, pruebas, creadores o uso personal.",
        priceWholesaleAmount: "$10.000",
        priceWholesaleDesc: "Para empresas, colegios, eventos y agrupaciones.",
        pricePackAmount: "A Medida",
        pricePackDesc: "Combos armados de Poleras + Polerones / Gorras / Bolsas.",

        // Contacto
        contactPhone: "+56 9 7495 9200",
        contactLocation: "Santiago de Chile (Retiro y Envíos a todo el país)",
        contactSchedule: "Lunes a Viernes: 09:00 - 18:30 hrs<br>Sábados: 10:00 - 14:00 hrs"
      },
      gallery: ${cleanGalleryJson}
    };`;

html = html.replace(defConfigRegex, newDefConfig);

// 4. Actualizar loadSiteConfig() con sincronización v5
const loadRegex = /function loadSiteConfig\(\) \{[\s\S]*?\n    \}/;
const newLoadSiteConfig = `function loadSiteConfig() {
      try {
        const saved = localStorage.getItem('novaprint_site_config');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            // Sincronización v5: si el dispositivo tiene versión anterior a 5 (datos antiguos o fotos duplicadas),
            // actualizamos automáticamente a la configuración oficial del PC sin fotos duplicadas
            if (parsed.version && parsed.version < 5) {
              console.log('Sincronizando con v5 oficial (selección del PC y sin duplicados)...');
              try { localStorage.setItem('novaprint_site_config', JSON.stringify(DEFAULT_CONFIG)); } catch(e) {}
              return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
            }

            return {
              version: 5,
              hero: (typeof parsed.hero === 'string' && parsed.hero.trim()) ? parsed.hero.trim() : DEFAULT_CONFIG.hero,
              about: (typeof parsed.about === 'string' && parsed.about.trim()) ? parsed.about.trim() : DEFAULT_CONFIG.about,
              products: { ...DEFAULT_CONFIG.products, ...(parsed.products || {}) },
              gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : DEFAULT_CONFIG.gallery,
              texts: { ...DEFAULT_CONFIG.texts, ...(parsed.texts || {}) }
            };
          }
        }
      } catch (err) {
        console.warn('Error cargando configuración local:', err);
      }
      return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    }`;

html = html.replace(loadRegex, newLoadSiteConfig);

// 5. Actualizar saveSiteConfig y adminSaveConfigBtn a versión 5
html = html.replace(/if \(!config\.version\) config\.version = [0-9]+;/, 'if (!config.version) config.version = 5;');
html = html.replace(/const updatedConfig = \{\s*version: [0-9]+,/, 'const updatedConfig = {\n            version: 5,');

fs.writeFileSync(indexPath, html, 'utf8');
console.log('index.html actualizado exitosamente a v5 sin duplicados y con la selección del PC!');
