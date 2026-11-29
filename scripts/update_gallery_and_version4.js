const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Agregar meta tags de Cache-Control si no existen
if (!html.includes('http-equiv="Cache-Control"')) {
  const metaTheme = '<meta name="theme-color" content="#26243B">';
  const cacheMetas = `${metaTheme}
  <!-- Control de Caché para Dispositivos Móviles y Navegadores -->
  <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
  <meta http-equiv="Pragma" content="no-cache">
  <meta http-equiv="Expires" content="0">`;
  html = html.replace(metaTheme, cacheMetas);
}

// 2. Obtener lista de las 45 poleras
const imgDir = path.join(__dirname, '..', 'assets', 'img');
const poleraFiles = fs.readdirSync(imgDir)
  .filter(f => f.startsWith('Polera_') && f.endsWith('.webp'))
  .sort((a,b) => {
    const numA = parseInt(a.replace(/[^0-9]/g, ''), 10);
    const numB = parseInt(b.replace(/[^0-9]/g, ''), 10);
    return numA - numB;
  });

console.log(`Encontradas ${poleraFiles.length} poleras en assets/img`);

const newPoleraGallery = poleraFiles.map((file, idx) => ({
  id: 100 + idx + 1,
  title: `Polera Estampada DTF - Modelo ${String(idx + 1).padStart(2, '0')}`,
  category: 'poleras',
  categoryLabel: 'Poleras',
  description: 'Estampado DTF textil de alta fidelidad sobre algodón peinado premium',
  image: `assets/img/${file}`
}));

const existingOtherWorks = [
  {
    id: 1,
    title: "Polera 'Don't Worry, Be Capy'",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Estampado DTF textil full color de capibara sobre algodón peinado blanco",
    image: "assets/img/polera-blanca-capibara.jpeg"
  },
  {
    id: 2,
    title: "Polera Graduación Escolar Kinder 2026",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Diseño conmemorativo con nómina de alumnos y gatitos graduados en DTF de alta resolución",
    image: "assets/img/polera-kinder-2026.jpeg"
  },
  {
    id: 3,
    title: "Pack Navideño Familiar Galletas Blancas",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Conjunto familiar temático para bebés, niños y papás con nombres personalizados",
    image: "assets/img/pack-familiar-navidad-blanco.jpeg"
  },
  {
    id: 4,
    title: "Poleras Verdes Navideñas Familiares",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Estampado textil navideño de edición especial para festividades y reuniones",
    image: "assets/img/poleras-verdes-navidenas.jpeg"
  },
  {
    id: 5,
    title: "Polera Veneka 58 en Vinilo Textil",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Vinilo textil termofijado de corte fino con bandera y dorsal deportivo de alta durabilidad",
    image: "assets/img/polera-veneka-58-vinilo.jpeg"
  },
  {
    id: 6,
    title: "Polera Infantil Tigrito en Reposo",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Ilustración infantil en DTF suave al tacto y elástica sobre polera blanca",
    image: "assets/img/polera-blanca-tigrito.jpeg"
  },
  {
    id: 7,
    title: "Polera Amarilla Mono Curioso",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Estampado DTF con colores radiantes sobre tela amarilla de algodón",
    image: "assets/img/polera-amarilla-mono.jpeg"
  },
  {
    id: 8,
    title: "Polera Roja Elefante Safari",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Colores vivos sobre tela roja con fijación térmica que no se cuartea",
    image: "assets/img/polera-roja-elefante.jpeg"
  },
  {
    id: 9,
    title: "Polera Naranja Tucán Tropical",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Degradados suaves y contraste perfecto sobre polera naranja",
    image: "assets/img/polera-naranja-tucan.jpeg"
  },
  {
    id: 10,
    title: "Polera Verde Tigre Salvaje",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Diseño de felino con impresión digital de máxima elasticidad",
    image: "assets/img/polera-verde-tigre.jpeg"
  },
  {
    id: 11,
    title: "Polera Amarilla Tigre Feliz",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Colores vibrantes y acabado ultra suave para niños y jóvenes",
    image: "assets/img/polera-amarilla-tigre.jpeg"
  },
  {
    id: 12,
    title: "Polera Roja Gorila Poderoso",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Arte vectorial de alta densidad y colores sólidos sin fisuras",
    image: "assets/img/polera-roja-gorilla.jpeg"
  },
  {
    id: 13,
    title: "Polera Amarilla Sol Radiante",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Diseño alegre en tela de algodón premium para verano",
    image: "assets/img/polera-amarilla-sol.jpeg"
  },
  {
    id: 14,
    title: "Polera Naranja Oso Hormiguero",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Detalles finos y líneas nítidas impresas con tecnología DTF ecológica",
    image: "assets/img/polera-naranja-oso-hormiguero.jpeg"
  },
  {
    id: 15,
    title: "Polera Oversize Gatita Flo Gris",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Estampado en pecho/bolsillo sobre polera oversize gris perla",
    image: "assets/img/polera-oversize-flo.jpeg"
  },
  {
    id: 16,
    title: "Pack Familiar Navideño Galletas Negras",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Contraste premium sobre tela negra con blanco y rojo brillante para toda la familia",
    image: "assets/img/pack-familiar-navidad-negro.jpeg"
  },
  {
    id: 17,
    title: "Polera Escolar Gatitos Graduación",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Recuerdos escolares de fin de año con ilustración de gatitos y nómina de curso",
    image: "assets/img/polera-kinder-gatitos.jpeg"
  },
  {
    id: 18,
    title: "Promo DTF Navideño 2x",
    category: "poleras",
    categoryLabel: "Poleras",
    description: "Afiche oficial de promoción navideña NovaPrint en técnica DTF",
    image: "assets/img/promo-navidad-dtf.jpeg"
  }
];

const fullGallery = [...newPoleraGallery, ...existingOtherWorks];
console.log(`Total trabajos en galería: ${fullGallery.length}`);

// 3. Reemplazar DEFAULT_CONFIG
const fullGalleryJson = JSON.stringify(fullGallery, null, 8);

const defConfigRegex = /const DEFAULT_CONFIG = \{[\s\S]*?\n    \};/;
const newDefConfig = `const DEFAULT_CONFIG = {
      version: 4,
      hero: "assets/img/polera-blanca-capibara.jpeg",
      about: "assets/img/promo-navidad-dtf.jpeg",
      products: {
        poleras: "assets/img/Polera_001.webp",
        polerones: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=700&q=80",
        buzos: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80",
        gorras: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80",
        bolsas: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80",
        corporativos: "assets/img/polera-kinder-2026.jpeg"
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
      gallery: ${fullGalleryJson}
    };`;

html = html.replace(defConfigRegex, newDefConfig);

// 4. Reemplazar loadSiteConfig con sincronización inteligente
const loadRegex = /function loadSiteConfig\(\) \{[\s\S]*?\n    \}/;
const newLoadSiteConfig = `function loadSiteConfig() {
      try {
        const saved = localStorage.getItem('novaprint_site_config');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            // Sincronización inteligente para móviles y ordenadores
            const hasNewPoleras = Array.isArray(parsed.gallery) && parsed.gallery.some(item => item.image && item.image.includes('Polera_001.webp'));
            const isOldDefaultPoleras = !parsed.products || !parsed.products.poleras || parsed.products.poleras.includes('polera-blanca-capibara');

            let activeGallery = parsed.gallery;
            if (!hasNewPoleras && Array.isArray(parsed.gallery)) {
              // Si la galería guardada era la predeterminada antigua (sin Polera_001.webp)
              // preservamos cualquier ítem propio del usuario (id >= 1000) y adoptamos la nueva galería oficial
              const userCustomItems = parsed.gallery.filter(item => (typeof item.id === 'number' && item.id >= 1000) || (item.image && !item.image.includes('assets/img/')));
              if (userCustomItems.length > 0 && parsed.gallery.length <= 2) {
                // Si el usuario guardó un mock de test o pocos ítems custom
                activeGallery = parsed.gallery;
              } else if (userCustomItems.length > 0) {
                activeGallery = [...DEFAULT_CONFIG.gallery, ...userCustomItems];
              } else {
                activeGallery = DEFAULT_CONFIG.gallery;
              }
            }

            const activePoleras = (isOldDefaultPoleras) ? DEFAULT_CONFIG.products.poleras : parsed.products.poleras;

            const finalConfig = {
              version: 4,
              hero: (typeof parsed.hero === 'string' && parsed.hero.trim()) ? parsed.hero.trim() : DEFAULT_CONFIG.hero,
              about: (typeof parsed.about === 'string' && parsed.about.trim()) ? parsed.about.trim() : DEFAULT_CONFIG.about,
              products: { ...DEFAULT_CONFIG.products, ...(parsed.products || {}), poleras: activePoleras },
              gallery: Array.isArray(activeGallery) && activeGallery.length > 0 ? activeGallery : DEFAULT_CONFIG.gallery,
              texts: { ...DEFAULT_CONFIG.texts, ...(parsed.texts || {}) }
            };

            // Si se actualizaron fotos predeterminadas antiguas a v4, persistir para acelerar siguientes visitas
            if (!hasNewPoleras || isOldDefaultPoleras) {
              try { localStorage.setItem('novaprint_site_config', JSON.stringify(finalConfig)); } catch(e) {}
            }

            return finalConfig;
          }
        }
      } catch (err) {
        console.warn('Error cargando configuración local:', err);
      }
      return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    }`;

html = html.replace(loadRegex, newLoadSiteConfig);

// 5. Reemplazar saveSiteConfig
html = html.replace(/if \(!config\.version\) config\.version = [0-9]+;/, 'if (!config.version) config.version = 4;');

// 6. Reemplazar updatedConfig version en adminSaveConfigBtn
html = html.replace(/const updatedConfig = \{\s*version: [0-9]+,/, 'const updatedConfig = {\n            version: 4,');

fs.writeFileSync(indexPath, html, 'utf8');
console.log('index.html actualizado exitosamente con versión 4 y galería completa!');
