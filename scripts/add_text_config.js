const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Agregar IDs a los textos del Hero
html = html.replace(
  '<h1 class="hero-title">\n            Tu diseño, tu estilo: <span class="highlight">estampado textil</span> de alta fidelidad\n          </h1>',
  '<h1 class="hero-title" id="textHeroTitle">\n            Tu diseño, tu estilo: <span class="highlight">estampado textil</span> de alta fidelidad\n          </h1>'
);

html = html.replace(
  '<p class="hero-subtitle">\n            Especialistas en <strong>sublimación y tecnología DTF de última generación</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!\n          </p>',
  '<p class="hero-subtitle" id="textHeroSubtitle">\n            Especialistas en <strong>sublimación y tecnología DTF de última generación</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!\n          </p>'
);

html = html.replace(
  '<span>Colores vivos y duraderos</span>',
  '<span id="textHeroBadge1">Colores vivos y duraderos</span>'
);

html = html.replace(
  '<span>Desde 1 unidad sin límites</span>',
  '<span id="textHeroBadge2">Desde 1 unidad sin límites</span>'
);

html = html.replace(
  '<span>Envíos a todo Chile</span>',
  '<span id="textHeroBadge3">Envíos a todo Chile</span>'
);

// 2. Agregar IDs a Quiénes Somos, Misión y Visión
html = html.replace(
  '<h2 class="section-title">Pasión y precisión en cada estampado textil</h2>',
  '<h2 class="section-title" id="textAboutTitle">Pasión y precisión en cada estampado textil</h2>'
);

html = html.replace(
  `<p class="about-story">
            En <strong>NovaPrint Chile</strong> nacimos con una meta clara: que ninguna idea, logo o emprendimiento pierda fuerza al plasmarse en una prenda. Ubicados en Santiago, combinamos la calidez del trato personalizado con tecnología de punta en <strong>impresión DTF textil y sublimación digital</strong>.
          </p>`,
  `<p class="about-story" id="textAboutStory1">
            En <strong>NovaPrint Chile</strong> nacimos con una meta clara: que ninguna idea, logo o emprendimiento pierda fuerza al plasmarse en una prenda. Ubicados en Santiago, combinamos la calidez del trato personalizado con tecnología de punta en <strong>impresión DTF textil y sublimación digital</strong>.
          </p>`
);

html = html.replace(
  `<p class="about-story">
            Nos preocupamos minuciosamente de la resolución de cada archivo, la temperatura justa de planchado y la selección de telas de primera calidad. Ya sea que necesites una polera única para un regalo especial o cientos de uniformes para tu empresa, en NovaPrint cuidamos cada detalle con la misma dedicación.
          </p>`,
  `<p class="about-story" id="textAboutStory2">
            Nos preocupamos minuciosamente de la resolución de cada archivo, la temperatura justa de planchado y la selección de telas de primera calidad. Ya sea que necesites una polera única para un regalo especial o cientos de uniformes para tu empresa, en NovaPrint cuidamos cada detalle con la misma dedicación.
          </p>`
);

html = html.replace(
  `<p class="mv-desc">
                Entregar prendas personalizadas con colores vibrantes y acabados duraderos, acompañando a cada cliente desde la conceptualización de su idea hasta la entrega puntual de su pedido.
              </p>`,
  `<p class="mv-desc" id="textMision">
                Entregar prendas personalizadas con colores vibrantes y acabados duraderos, acompañando a cada cliente desde la conceptualización de su idea hasta la entrega puntual de su pedido.
              </p>`
);

html = html.replace(
  `<p class="mv-desc">
                Consolidarnos como el taller referente de estampado y sublimación en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.
              </p>`,
  `<p class="mv-desc" id="textVision">
                Consolidarnos como el taller referente de estampado y sublimación en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.
              </p>`
);

// 3. Agregar IDs a Precios
html = html.replace(
  `<div class="price-amount">$12.000</div>`,
  `<div class="price-amount" id="textPriceDetailAmount">$12.000</div>`
);
html = html.replace(
  `<p class="pricing-plan-desc">Ideal para regalos, pruebas, creadores o uso personal.</p>`,
  `<p class="pricing-plan-desc" id="textPriceDetailDesc">Ideal para regalos, pruebas, creadores o uso personal.</p>`
);

html = html.replace(
  `<div class="price-amount">$10.000</div>`,
  `<div class="price-amount" id="textPriceWholesaleAmount">$10.000</div>`
);
html = html.replace(
  `<p class="pricing-plan-desc">Para empresas, colegios, eventos y agrupaciones.</p>`,
  `<p class="pricing-plan-desc" id="textPriceWholesaleDesc">Para empresas, colegios, eventos y agrupaciones.</p>`
);

html = html.replace(
  `<div class="price-amount" style="font-size: 1.85rem;">A Medida</div>`,
  `<div class="price-amount" id="textPricePackAmount" style="font-size: 1.85rem;">A Medida</div>`
);
html = html.replace(
  `<p class="pricing-plan-desc">Combos armados de Poleras + Polerones / Gorras / Bolsas.</p>`,
  `<p class="pricing-plan-desc" id="textPricePackDesc">Combos armados de Poleras + Polerones / Gorras / Bolsas.</p>`
);

// 4. Agregar IDs a Contacto
html = html.replace(
  `<a href="https://wa.me/56974959200" target="_blank" rel="noopener noreferrer" class="info-link">+56 9 7495 9200</a>`,
  `<a href="https://wa.me/56974959200" target="_blank" rel="noopener noreferrer" class="info-link" id="textContactPhone">+56 9 7495 9200</a>`
);

html = html.replace(
  `<div class="info-desc">Santiago de Chile (Retiro y Envíos a todo el país)</div>`,
  `<div class="info-desc" id="textContactLocation">Santiago de Chile (Retiro y Envíos a todo el país)</div>`
);

html = html.replace(
  `<div class="info-desc">Lunes a Viernes: 09:00 - 18:30 hrs<br>Sábados: 10:00 - 14:00 hrs</div>`,
  `<div class="info-desc" id="textContactSchedule">Lunes a Viernes: 09:00 - 18:30 hrs<br>Sábados: 10:00 - 14:00 hrs</div>`
);

// 5. Agregar botón de la pestaña en la barra de navegación del panel
html = html.replace(
  `<button type="button" class="admin-tab-btn" data-tab="tab-gallery">🖼️ Galería de Trabajos</button>`,
  `<button type="button" class="admin-tab-btn" data-tab="tab-gallery">🖼️ Galería de Trabajos</button>\n        <button type="button" class="admin-tab-btn" data-tab="tab-texts">📝 Textos & Contenidos</button>`
);

// 6. Agregar el contenido de la pestaña "tab-texts" antes de tab-backup
const tabTextsHTML = `
        <!-- Pestaña: Textos & Contenidos -->
        <div class="admin-tab-content" id="tab-texts">
          <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1.5rem;">
            Modifica a voluntad los textos principales de la página. Los cambios se guardarán y reflejarán en vivo en toda la landing page.
          </p>

          <!-- Sección: Quiénes Somos, Misión y Visión -->
          <div style="background: var(--color-bg-alt); border: 1px solid var(--color-border); border-radius: 14px; padding: 1.5rem; margin-bottom: 1.5rem;">
            <h4 style="font-size: 1.05rem; font-weight: 800; color: var(--color-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <span>🏢</span> Quiénes Somos, Misión y Visión
            </h4>

            <div class="form-group" style="margin-bottom: 1rem;">
              <label class="form-label">Título Principal de Quiénes Somos</label>
              <input type="text" id="adminText_aboutTitle" class="form-input" placeholder="Pasión y precisión en cada estampado textil">
            </div>

            <div class="form-group" style="margin-bottom: 1rem;">
              <label class="form-label">Historia — Párrafo 1</label>
              <textarea id="adminText_aboutStory1" class="form-textarea" rows="3" placeholder="Primer párrafo con la historia y presentación..."></textarea>
            </div>

            <div class="form-group" style="margin-bottom: 1rem;">
              <label class="form-label">Historia — Párrafo 2</label>
              <textarea id="adminText_aboutStory2" class="form-textarea" rows="3" placeholder="Segundo párrafo destacando experiencia y calidad..."></textarea>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem;">
              <div class="form-group">
                <label class="form-label">🎯 Texto de la Misión</label>
                <textarea id="adminText_mision" class="form-textarea" rows="3" placeholder="Texto de la Misión de NovaPrint"></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">👁️ Texto de la Visión</label>
                <textarea id="adminText_vision" class="form-textarea" rows="3" placeholder="Texto de la Visión de NovaPrint"></textarea>
              </div>
            </div>
          </div>

          <!-- Sección: Portada (Hero Section) -->
          <div style="background: var(--color-bg-alt); border: 1px solid var(--color-border); border-radius: 14px; padding: 1.5rem; margin-bottom: 1.5rem;">
            <h4 style="font-size: 1.05rem; font-weight: 800; color: var(--color-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <span>⚡</span> Portada (Hero Section)
            </h4>

            <div class="form-group" style="margin-bottom: 1rem;">
              <label class="form-label">Titular de Impacto (H1)</label>
              <input type="text" id="adminText_heroTitle" class="form-input" placeholder="Tu diseño, tu estilo: estampado textil de alta fidelidad">
            </div>

            <div class="form-group" style="margin-bottom: 1rem;">
              <label class="form-label">Subtítulo Descriptivo</label>
              <textarea id="adminText_heroSubtitle" class="form-textarea" rows="3" placeholder="Subtítulo del Hero..."></textarea>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Badge de Confianza 1</label>
                <input type="text" id="adminText_heroBadge1" class="form-input" placeholder="Colores vivos y duraderos">
              </div>
              <div class="form-group">
                <label class="form-label">Badge de Confianza 2</label>
                <input type="text" id="adminText_heroBadge2" class="form-input" placeholder="Desde 1 unidad sin límites">
              </div>
              <div class="form-group">
                <label class="form-label">Badge de Confianza 3</label>
                <input type="text" id="adminText_heroBadge3" class="form-input" placeholder="Envíos a todo Chile">
              </div>
            </div>
          </div>

          <!-- Sección: Precios Referenciales -->
          <div style="background: var(--color-bg-alt); border: 1px solid var(--color-border); border-radius: 14px; padding: 1.5rem; margin-bottom: 1.5rem;">
            <h4 style="font-size: 1.05rem; font-weight: 800; color: var(--color-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <span>🏷️</span> Precios Referenciales
            </h4>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
              <!-- Plan 1 -->
              <div class="admin-photo-card" style="background:#FFFFFF;">
                <span class="admin-field-label">1. Polera al Detalle</span>
                <div class="form-group">
                  <label class="form-label" style="font-size:0.75rem;">Monto / Tarifa</label>
                  <input type="text" id="adminText_priceDetailAmount" class="form-input" placeholder="$12.000">
                </div>
                <div class="form-group">
                  <label class="form-label" style="font-size:0.75rem;">Descripción corta</label>
                  <input type="text" id="adminText_priceDetailDesc" class="form-input" placeholder="Ideal para regalos, pruebas...">
                </div>
              </div>

              <!-- Plan 2 -->
              <div class="admin-photo-card" style="background:#FFFFFF; border-color: var(--color-cta);">
                <span class="admin-field-label" style="color:var(--color-cta);">2. Poleras por Mayor (Destacado)</span>
                <div class="form-group">
                  <label class="form-label" style="font-size:0.75rem;">Monto / Tarifa</label>
                  <input type="text" id="adminText_priceWholesaleAmount" class="form-input" placeholder="$10.000">
                </div>
                <div class="form-group">
                  <label class="form-label" style="font-size:0.75rem;">Descripción corta</label>
                  <input type="text" id="adminText_priceWholesaleDesc" class="form-input" placeholder="Para empresas, colegios...">
                </div>
              </div>

              <!-- Plan 3 -->
              <div class="admin-photo-card" style="background:#FFFFFF;">
                <span class="admin-field-label">3. Packs Personalizados</span>
                <div class="form-group">
                  <label class="form-label" style="font-size:0.75rem;">Monto / Tarifa</label>
                  <input type="text" id="adminText_pricePackAmount" class="form-input" placeholder="A Medida">
                </div>
                <div class="form-group">
                  <label class="form-label" style="font-size:0.75rem;">Descripción corta</label>
                  <input type="text" id="adminText_pricePackDesc" class="form-input" placeholder="Combos armados de...">
                </div>
              </div>
            </div>
          </div>

          <!-- Sección: Datos de Contacto y Atención -->
          <div style="background: var(--color-bg-alt); border: 1px solid var(--color-border); border-radius: 14px; padding: 1.5rem;">
            <h4 style="font-size: 1.05rem; font-weight: 800; color: var(--color-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <span>📞</span> Datos de Contacto y Atención
            </h4>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Número de WhatsApp visible</label>
                <input type="text" id="adminText_contactPhone" class="form-input" placeholder="+56 9 7495 9200">
              </div>
              <div class="form-group">
                <label class="form-label">Ubicación del Taller</label>
                <input type="text" id="adminText_contactLocation" class="form-input" placeholder="Santiago de Chile">
              </div>
            </div>

            <div class="form-group" style="margin-top: 1rem;">
              <label class="form-label">Horario de Atención</label>
              <textarea id="adminText_contactSchedule" class="form-textarea" rows="2" placeholder="Lunes a Viernes: 09:00 - 18:30 hrs&#10;Sábados: 10:00 - 14:00 hrs"></textarea>
            </div>
          </div>
        </div>
`;

html = html.replace(
  '<!-- Pestaña 4: Respaldos & Exportar -->',
  `${tabTextsHTML}\n        <!-- Pestaña 4: Respaldos & Exportar -->`
);

// 7. Actualizar DEFAULT_CONFIG con los textos por defecto
const oldDefaultConfigStart = 'const DEFAULT_CONFIG = {';
const newDefaultConfigStart = `const DEFAULT_CONFIG = {
      texts: {
        // Hero
        heroTitle: "Tu diseño, tu estilo: <span class=\\"highlight\\">estampado textil</span> de alta fidelidad",
        heroSubtitle: "Especialistas en <strong>sublimación y tecnología DTF de última generación</strong>. Personalizamos poleras, polerones, buzos, gorras y bolsas para empresas, eventos, colegios y particulares. ¡Desde 1 unidad hasta grandes volúmenes con despacho a todo Chile!",
        heroBadge1: "Colores vivos y duraderos",
        heroBadge2: "Desde 1 unidad sin límites",
        heroBadge3: "Envíos a todo Chile",

        // Quiénes Somos, Misión y Visión
        aboutTitle: "Pasión y precisión en cada estampado textil",
        aboutStory1: "En <strong>NovaPrint Chile</strong> nacimos con una meta clara: que ninguna idea, logo o emprendimiento pierda fuerza al plasmarse en una prenda. Ubicados en Santiago, combinamos la calidez del trato personalizado con tecnología de punta en <strong>impresión DTF textil y sublimación digital</strong>.",
        aboutStory2: "Nos preocupamos minuciosamente de la resolución de cada archivo, la temperatura justa de planchado y la selección de telas de primera calidad. Ya sea que necesites una polera única para un regalo especial o cientos de uniformes para tu empresa, en NovaPrint cuidamos cada detalle con la misma dedicación.",
        mision: "Entregar prendas personalizadas con colores vibrantes y acabados duraderos, acompañando a cada cliente desde la conceptualización de su idea hasta la entrega puntual de su pedido.",
        vision: "Consolidarnos como el taller referente de estampado y sublimación en Santiago de Chile, reconocidos por nuestra excelencia técnica, cumplimiento estricto de plazos y trato cercano.",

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
      },`;

html = html.replace(oldDefaultConfigStart, newDefaultConfigStart);

// 8. Actualizar loadSiteConfig() para incluir texts
html = html.replace(
  'gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : DEFAULT_CONFIG.gallery',
  `gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : DEFAULT_CONFIG.gallery,
            texts: { ...DEFAULT_CONFIG.texts, ...(parsed.texts || {}) }`
);

// 9. Actualizar applyConfigToDOM() para volcar los textos en la página
const oldApplyStart = 'function applyConfigToDOM() {';
const newApplyTexts = `function applyConfigToDOM() {
      // 0. Textos y Contenidos
      const t = activeSiteConfig.texts || DEFAULT_CONFIG.texts;

      // Hero
      const heroTitleEl = document.getElementById('textHeroTitle');
      if (heroTitleEl && t.heroTitle) heroTitleEl.innerHTML = t.heroTitle;

      const heroSubEl = document.getElementById('textHeroSubtitle');
      if (heroSubEl && t.heroSubtitle) heroSubEl.innerHTML = t.heroSubtitle;

      const b1 = document.getElementById('textHeroBadge1');
      if (b1 && t.heroBadge1) b1.textContent = t.heroBadge1;

      const b2 = document.getElementById('textHeroBadge2');
      if (b2 && t.heroBadge2) b2.textContent = t.heroBadge2;

      const b3 = document.getElementById('textHeroBadge3');
      if (b3 && t.heroBadge3) b3.textContent = t.heroBadge3;

      // Quiénes Somos, Misión y Visión
      const abTitleEl = document.getElementById('textAboutTitle');
      if (abTitleEl && t.aboutTitle) abTitleEl.textContent = t.aboutTitle;

      const abStory1El = document.getElementById('textAboutStory1');
      if (abStory1El && t.aboutStory1) abStory1El.innerHTML = t.aboutStory1;

      const abStory2El = document.getElementById('textAboutStory2');
      if (abStory2El && t.aboutStory2) abStory2El.innerHTML = t.aboutStory2;

      const misEl = document.getElementById('textMision');
      if (misEl && t.mision) misEl.textContent = t.mision;

      const visEl = document.getElementById('textVision');
      if (visEl && t.vision) visEl.textContent = t.vision;

      // Precios
      const pdAmt = document.getElementById('textPriceDetailAmount');
      if (pdAmt && t.priceDetailAmount) pdAmt.textContent = t.priceDetailAmount;
      const pdDesc = document.getElementById('textPriceDetailDesc');
      if (pdDesc && t.priceDetailDesc) pdDesc.textContent = t.priceDetailDesc;

      const pwAmt = document.getElementById('textPriceWholesaleAmount');
      if (pwAmt && t.priceWholesaleAmount) pwAmt.textContent = t.priceWholesaleAmount;
      const pwDesc = document.getElementById('textPriceWholesaleDesc');
      if (pwDesc && t.priceWholesaleDesc) pwDesc.textContent = t.priceWholesaleDesc;

      const ppAmt = document.getElementById('textPricePackAmount');
      if (ppAmt && t.pricePackAmount) ppAmt.textContent = t.pricePackAmount;
      const ppDesc = document.getElementById('textPricePackDesc');
      if (ppDesc && t.pricePackDesc) ppDesc.textContent = t.pricePackDesc;

      // Contacto
      const cPhone = document.getElementById('textContactPhone');
      if (cPhone && t.contactPhone) cPhone.textContent = t.contactPhone;

      const cLoc = document.getElementById('textContactLocation');
      if (cLoc && t.contactLocation) cLoc.textContent = t.contactLocation;

      const cSched = document.getElementById('textContactSchedule');
      if (cSched && t.contactSchedule) cSched.innerHTML = t.contactSchedule.replace(/\\n/g, '<br>');
`;

html = html.replace(oldApplyStart, newApplyTexts);

// 10. Actualizar populateAdminPanelFields() para cargar los textos en los inputs
const oldPopulateEnd = 'renderAdminGalleryTable();';
const newPopulateTexts = `renderAdminGalleryTable();

        // Cargar campos de textos
        const t = activeSiteConfig.texts || DEFAULT_CONFIG.texts;
        const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };

        setVal('adminText_aboutTitle', t.aboutTitle);
        setVal('adminText_aboutStory1', (t.aboutStory1 || '').replace(/<[^>]+>/g, '').trim());
        setVal('adminText_aboutStory2', (t.aboutStory2 || '').replace(/<[^>]+>/g, '').trim());
        setVal('adminText_mision', t.mision);
        setVal('adminText_vision', t.vision);

        setVal('adminText_heroTitle', (t.heroTitle || '').replace(/<[^>]+>/g, '').trim());
        setVal('adminText_heroSubtitle', (t.heroSubtitle || '').replace(/<[^>]+>/g, '').trim());
        setVal('adminText_heroBadge1', t.heroBadge1);
        setVal('adminText_heroBadge2', t.heroBadge2);
        setVal('adminText_heroBadge3', t.heroBadge3);

        setVal('adminText_priceDetailAmount', t.priceDetailAmount);
        setVal('adminText_priceDetailDesc', t.priceDetailDesc);
        setVal('adminText_priceWholesaleAmount', t.priceWholesaleAmount);
        setVal('adminText_priceWholesaleDesc', t.priceWholesaleDesc);
        setVal('adminText_pricePackAmount', t.pricePackAmount);
        setVal('adminText_pricePackDesc', t.pricePackDesc);

        setVal('adminText_contactPhone', t.contactPhone);
        setVal('adminText_contactLocation', t.contactLocation);
        setVal('adminText_contactSchedule', (t.contactSchedule || '').replace(/<br\\s*\\/?>/gi, '\\n'));
`;

html = html.replace(oldPopulateEnd, newPopulateTexts);

// 11. Actualizar adminSaveConfigBtn para recoger los textos modificados
const oldSaveObjStart = 'const updatedConfig = {';
const newSaveObjStart = `const getVal = (id, fallback) => { const el = document.getElementById(id); return (el && el.value.trim()) ? el.value.trim() : fallback; };
          const curTexts = activeSiteConfig.texts || DEFAULT_CONFIG.texts;

          const updatedTexts = {
            aboutTitle: getVal('adminText_aboutTitle', curTexts.aboutTitle),
            aboutStory1: getVal('adminText_aboutStory1', curTexts.aboutStory1),
            aboutStory2: getVal('adminText_aboutStory2', curTexts.aboutStory2),
            mision: getVal('adminText_mision', curTexts.mision),
            vision: getVal('adminText_vision', curTexts.vision),

            heroTitle: getVal('adminText_heroTitle', curTexts.heroTitle),
            heroSubtitle: getVal('adminText_heroSubtitle', curTexts.heroSubtitle),
            heroBadge1: getVal('adminText_heroBadge1', curTexts.heroBadge1),
            heroBadge2: getVal('adminText_heroBadge2', curTexts.heroBadge2),
            heroBadge3: getVal('adminText_heroBadge3', curTexts.heroBadge3),

            priceDetailAmount: getVal('adminText_priceDetailAmount', curTexts.priceDetailAmount),
            priceDetailDesc: getVal('adminText_priceDetailDesc', curTexts.priceDetailDesc),
            priceWholesaleAmount: getVal('adminText_priceWholesaleAmount', curTexts.priceWholesaleAmount),
            priceWholesaleDesc: getVal('adminText_priceWholesaleDesc', curTexts.priceWholesaleDesc),
            pricePackAmount: getVal('adminText_pricePackAmount', curTexts.pricePackAmount),
            pricePackDesc: getVal('adminText_pricePackDesc', curTexts.pricePackDesc),

            contactPhone: getVal('adminText_contactPhone', curTexts.contactPhone),
            contactLocation: getVal('adminText_contactLocation', curTexts.contactLocation),
            contactSchedule: getVal('adminText_contactSchedule', curTexts.contactSchedule)
          };

          const updatedConfig = {
            texts: updatedTexts,`;

html = html.replace(oldSaveObjStart, newSaveObjStart);

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Text configuration successfully integrated into index.html');
