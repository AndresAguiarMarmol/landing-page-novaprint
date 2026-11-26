const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Agregar IDs a las imágenes principales
html = html.replace(
  '<img src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80" alt="Prendas y poleras estampadas de alta calidad en NovaPrint" class="hero-img">',
  '<img id="siteHeroImg" src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80" alt="Prendas y poleras estampadas de alta calidad en NovaPrint" class="hero-img">'
);

html = html.replace(
  '<img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80" alt="Taller de estampado y sublimación NovaPrint" class="about-img-main">',
  '<img id="siteAboutImg" src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80" alt="Taller de estampado y sublimación NovaPrint" class="about-img-main">'
);

// 2. Agregar IDs a las imágenes de los 6 productos
html = html.replace(
  '<img src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80" alt="Poleras personalizadas estampadas" class="product-img" loading="lazy">',
  '<img id="prodImg_poleras" src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80" alt="Poleras personalizadas estampadas" class="product-img" loading="lazy">'
);

html = html.replace(
  '<img src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=700&q=80" alt="Polerones y hoodies estampados" class="product-img" loading="lazy">',
  '<img id="prodImg_polerones" src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=700&q=80" alt="Polerones y hoodies estampados" class="product-img" loading="lazy">'
);

html = html.replace(
  '<img src="https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80" alt="Buzos y joggers personalizados" class="product-img" loading="lazy">',
  '<img id="prodImg_buzos" src="https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80" alt="Buzos y joggers personalizados" class="product-img" loading="lazy">'
);

html = html.replace(
  '<img src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80" alt="Gorras estampadas trucker y snapback" class="product-img" loading="lazy">',
  '<img id="prodImg_gorras" src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80" alt="Gorras estampadas trucker y snapback" class="product-img" loading="lazy">'
);

html = html.replace(
  '<img src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80" alt="Bolsas de tela tote bags estampadas" class="product-img" loading="lazy">',
  '<img id="prodImg_bolsas" src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80" alt="Bolsas de tela tote bags estampadas" class="product-img" loading="lazy">'
);

html = html.replace(
  '<img src="https://images.unsplash.com/photo-1556742049-0a67e557224f?auto=format&fit=crop&w=700&q=80" alt="Pedidos corporativos y uniformes estampados" class="product-img" loading="lazy">',
  '<img id="prodImg_corporativos" src="https://images.unsplash.com/photo-1556742049-0a67e557224f?auto=format&fit=crop&w=700&q=80" alt="Pedidos corporativos y uniformes estampados" class="product-img" loading="lazy">'
);

// 3. Botón de acceso en el footer
const footerTarget = `<div class="footer-bottom">
        <div>
          © 2026 NovaPrint SpA. Todos los derechos reservados.
        </div>
        <div>
          Diseño web responsivo optimizado para conversión textil.
        </div>
      </div>`;

const footerReplacement = `<div class="footer-bottom">
        <div>
          © 2026 NovaPrint SpA. Todos los derechos reservados.
        </div>
        <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; justify-content: center;">
          <span>Diseño web responsivo optimizado para conversión textil.</span>
          <button type="button" id="openAdminBtn" class="admin-access-btn" title="Configurar fotos del sitio (Protegido)">
            🔒 Configuración
          </button>
        </div>
      </div>`;

html = html.replace(footerTarget, footerReplacement);

// 4. Inserción de estilos CSS de administración antes de </style>
const adminCSS = `
    /* ESTILOS DEL PANEL DE ADMINISTRACIÓN Y CONFIGURACIÓN (PROTEGIDO) */
    .admin-access-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      background: rgba(255, 255, 255, 0.08);
      color: #CBD5E1;
      border: 1px solid rgba(255, 255, 255, 0.25);
      font-size: 0.78rem;
      font-weight: 700;
      padding: 0.3rem 0.8rem;
      border-radius: 9999px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .admin-access-btn:hover {
      background: var(--color-cta);
      color: #FFFFFF;
      border-color: var(--color-cta);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(216, 27, 126, 0.35);
    }

    .admin-modal-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(18, 16, 30, 0.88);
      z-index: 3000;
      justify-content: center;
      align-items: center;
      padding: 1rem;
      backdrop-filter: blur(8px);
    }
    .admin-modal-overlay.active {
      display: flex;
    }

    .admin-login-card {
      background: #FFFFFF;
      border-radius: 20px;
      padding: 2.2rem;
      max-width: 420px;
      width: 100%;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
      position: relative;
      text-align: center;
    }
    .admin-login-icon {
      width: 56px;
      height: 56px;
      background: rgba(216, 27, 126, 0.12);
      color: var(--color-cta);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.25rem auto;
      font-size: 1.6rem;
    }
    .admin-login-title {
      font-size: 1.35rem;
      font-weight: 800;
      margin-bottom: 0.5rem;
    }
    .admin-login-desc {
      font-size: 0.88rem;
      color: var(--color-text-muted);
      margin-bottom: 1.5rem;
    }
    .admin-login-error {
      color: #DC2626;
      font-size: 0.85rem;
      font-weight: 600;
      margin-top: 0.6rem;
      display: none;
    }

    .admin-panel-card {
      background: #FFFFFF;
      border-radius: 20px;
      max-width: 960px;
      width: 100%;
      max-height: 92vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
      position: relative;
      overflow: hidden;
    }
    .admin-panel-header {
      padding: 1.25rem 1.8rem;
      background: var(--color-primary);
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .admin-panel-title {
      font-size: 1.25rem;
      font-weight: 800;
      color: #FFFFFF;
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .admin-panel-header-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .admin-btn-logout {
      font-size: 0.8rem;
      color: #CBD5E1;
      padding: 0.35rem 0.75rem;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      cursor: pointer;
      transition: all 0.2s;
    }
    .admin-btn-logout:hover {
      background: rgba(255, 255, 255, 0.15);
      color: #FFFFFF;
    }
    .admin-btn-close {
      background: rgba(255, 255, 255, 0.2);
      color: #FFFFFF;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
    }
    .admin-btn-close:hover {
      background: var(--color-cta);
    }

    .admin-tabs-nav {
      display: flex;
      background: var(--color-bg-alt);
      border-bottom: 1px solid var(--color-border);
      overflow-x: auto;
      padding: 0 1.25rem;
    }
    .admin-tab-btn {
      padding: 0.9rem 1.4rem;
      font-family: var(--font-heading);
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--color-text-muted);
      border-bottom: 3px solid transparent;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s;
      background: none;
    }
    .admin-tab-btn:hover {
      color: var(--color-secondary);
    }
    .admin-tab-btn.active {
      color: var(--color-primary);
      border-bottom-color: var(--color-cta);
      background: #FFFFFF;
    }

    .admin-panel-body {
      padding: 1.8rem;
      overflow-y: auto;
      flex-grow: 1;
    }
    .admin-tab-content {
      display: none;
    }
    .admin-tab-content.active {
      display: block;
    }

    .admin-photo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .admin-photo-card {
      background: var(--color-bg-alt);
      border: 1px solid var(--color-border);
      border-radius: 14px;
      padding: 1.2rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .admin-photo-preview {
      width: 100%;
      height: 160px;
      border-radius: 10px;
      overflow: hidden;
      background: #E2E8F0;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-border);
    }
    .admin-photo-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .admin-field-label {
      font-family: var(--font-heading);
      font-size: 0.9rem;
      font-weight: 800;
      color: var(--color-primary);
    }
    .admin-upload-row {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }
    .admin-file-label {
      background: var(--color-primary);
      color: #FFFFFF;
      font-size: 0.78rem;
      font-weight: 700;
      padding: 0.55rem 0.85rem;
      border-radius: 8px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      white-space: nowrap;
      transition: background 0.2s;
    }
    .admin-file-label:hover {
      background: var(--color-secondary);
    }
    .admin-file-input {
      display: none;
    }

    .admin-gallery-table-wrap {
      overflow-x: auto;
      margin-top: 1rem;
    }
    .admin-gallery-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.88rem;
    }
    .admin-gallery-table th, .admin-gallery-table td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid var(--color-border);
      vertical-align: middle;
    }
    .admin-gallery-table th {
      background: var(--color-bg-alt);
      font-family: var(--font-heading);
      font-weight: 700;
    }
    .admin-gallery-thumb {
      width: 52px;
      height: 52px;
      border-radius: 8px;
      object-fit: cover;
      border: 1px solid var(--color-border);
    }

    .admin-btn-action {
      padding: 0.35rem 0.7rem;
      font-size: 0.78rem;
      font-weight: 700;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .admin-btn-del {
      background: #FEE2E2;
      color: #DC2626;
      border: 1px solid #FECACA;
    }
    .admin-btn-del:hover {
      background: #DC2626;
      color: #FFFFFF;
    }

    .admin-panel-footer {
      padding: 1rem 1.8rem;
      background: var(--color-bg-alt);
      border-top: 1px solid var(--color-border);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .toast-popup {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: var(--color-primary);
      color: #FFFFFF;
      font-family: var(--font-heading);
      font-size: 0.9rem;
      font-weight: 700;
      padding: 0.85rem 1.5rem;
      border-radius: 9999px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      display: flex;
      align-items: center;
      gap: 0.6rem;
      z-index: 4000;
      opacity: 0;
      pointer-events: none;
      transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .toast-popup.active {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
      pointer-events: auto;
    }
`;

html = html.replace('  </style>', `${adminCSS}\n  </style>`);

// 5. Inserción de los modales y el toast antes de </body>
const adminModalsHTML = `
  <!-- MODAL DE AUTENTICACIÓN (LOGIN ADMINISTRACIÓN) -->
  <div class="admin-modal-overlay" id="adminLoginModal" role="dialog" aria-modal="true" aria-label="Acceso a Configuración">
    <div class="admin-login-card">
      <div class="admin-login-icon">🔒</div>
      <h3 class="admin-login-title">Configuración Protegida</h3>
      <p class="admin-login-desc">Ingresa la contraseña de administrador para gestionar las fotografías de NovaPrint.</p>
      
      <form id="adminLoginForm">
        <div class="form-group" style="text-align: left; margin-bottom: 1rem;">
          <label for="adminPassInput" class="form-label">Contraseña de acceso</label>
          <input type="password" id="adminPassInput" class="form-input" placeholder="••••••••••••" required autofocus autocomplete="current-password">
          <div class="admin-login-error" id="adminLoginError">⚠️ Contraseña incorrecta. Inténtalo de nuevo.</div>
        </div>
        <div style="display: flex; gap: 0.75rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="adminLoginCancel" style="flex: 1;">Cancelar</button>
          <button type="submit" class="btn btn-cta btn-sm" style="flex: 1;">Ingresar</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL DEL PANEL DE CONFIGURACIÓN DE FOTOS -->
  <div class="admin-modal-overlay" id="adminPanelModal" role="dialog" aria-modal="true" aria-label="Panel de Configuración de Fotos">
    <div class="admin-panel-card">
      <!-- Cabecera -->
      <div class="admin-panel-header">
        <div class="admin-panel-title">
          <span>⚙️</span>
          <span>Configuración de Fotografías — NovaPrint</span>
        </div>
        <div class="admin-panel-header-actions">
          <button type="button" class="admin-btn-logout" id="adminLogoutBtn" title="Cerrar sesión de administrador">🔒 Salir</button>
          <button type="button" class="admin-btn-close" id="adminPanelClose" aria-label="Cerrar panel">✕</button>
        </div>
      </div>

      <!-- Barra de Pestañas -->
      <div class="admin-tabs-nav">
        <button type="button" class="admin-tab-btn active" data-tab="tab-main">🏠 Portada & Quiénes Somos</button>
        <button type="button" class="admin-tab-btn" data-tab="tab-products">👕 Catálogo de Productos</button>
        <button type="button" class="admin-tab-btn" data-tab="tab-gallery">🖼️ Galería de Trabajos</button>
        <button type="button" class="admin-tab-btn" data-tab="tab-backup">💾 Respaldos & Exportar</button>
      </div>

      <!-- Cuerpo del Panel -->
      <div class="admin-panel-body">
        <!-- Pestaña 1: Portada & Quiénes Somos -->
        <div class="admin-tab-content active" id="tab-main">
          <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1.5rem;">
            Puedes ingresar una ruta local (ej: <code>assets/img/mi-foto.jpg</code>), una URL web o subir una imagen desde tu dispositivo.
          </p>
          <div class="admin-photo-grid">
            <!-- Hero -->
            <div class="admin-photo-card">
              <span class="admin-field-label">Foto de Portada (Hero Section)</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_hero" src="" alt="Vista previa Hero">
              </div>
              <div class="form-group">
                <input type="text" id="adminInput_hero" class="form-input" placeholder="Ruta o URL de la imagen">
              </div>
              <div class="admin-upload-row">
                <label class="admin-file-label">
                  📁 Subir foto
                  <input type="file" class="admin-file-input" data-target="adminInput_hero" data-preview="adminPreview_hero" accept="image/*">
                </label>
                <small style="color: var(--color-text-muted); font-size: 0.78rem;">Recomendado: 1000x800px</small>
              </div>
            </div>

            <!-- Quiénes Somos -->
            <div class="admin-photo-card">
              <span class="admin-field-label">Foto Quiénes Somos (Taller)</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_about" src="" alt="Vista previa Quiénes Somos">
              </div>
              <div class="form-group">
                <input type="text" id="adminInput_about" class="form-input" placeholder="Ruta o URL de la imagen">
              </div>
              <div class="admin-upload-row">
                <label class="admin-file-label">
                  📁 Subir foto
                  <input type="file" class="admin-file-input" data-target="adminInput_about" data-preview="adminPreview_about" accept="image/*">
                </label>
                <small style="color: var(--color-text-muted); font-size: 0.78rem;">Recomendado: 900x700px</small>
              </div>
            </div>
          </div>
        </div>

        <!-- Pestaña 2: Catálogo de Productos -->
        <div class="admin-tab-content" id="tab-products">
          <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1.5rem;">
            Configura las fotografías de cada una de las 6 líneas de productos del catálogo.
          </p>
          <div class="admin-photo-grid">
            <!-- 1. Poleras -->
            <div class="admin-photo-card">
              <span class="admin-field-label">1. Poleras Personalizadas</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_poleras" src="" alt="Poleras">
              </div>
              <input type="text" id="adminInput_poleras" class="form-input" placeholder="Ruta o URL">
              <label class="admin-file-label" style="align-self: flex-start;">
                📁 Subir foto
                <input type="file" class="admin-file-input" data-target="adminInput_poleras" data-preview="adminPreview_poleras" accept="image/*">
              </label>
            </div>

            <!-- 2. Polerones -->
            <div class="admin-photo-card">
              <span class="admin-field-label">2. Polerones & Hoodies</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_polerones" src="" alt="Polerones">
              </div>
              <input type="text" id="adminInput_polerones" class="form-input" placeholder="Ruta o URL">
              <label class="admin-file-label" style="align-self: flex-start;">
                📁 Subir foto
                <input type="file" class="admin-file-input" data-target="adminInput_polerones" data-preview="adminPreview_polerones" accept="image/*">
              </label>
            </div>

            <!-- 3. Buzos -->
            <div class="admin-photo-card">
              <span class="admin-field-label">3. Buzos & Joggers</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_buzos" src="" alt="Buzos">
              </div>
              <input type="text" id="adminInput_buzos" class="form-input" placeholder="Ruta o URL">
              <label class="admin-file-label" style="align-self: flex-start;">
                📁 Subir foto
                <input type="file" class="admin-file-input" data-target="adminInput_buzos" data-preview="adminPreview_buzos" accept="image/*">
              </label>
            </div>

            <!-- 4. Gorras -->
            <div class="admin-photo-card">
              <span class="admin-field-label">4. Gorras & Jockeys</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_gorras" src="" alt="Gorras">
              </div>
              <input type="text" id="adminInput_gorras" class="form-input" placeholder="Ruta o URL">
              <label class="admin-file-label" style="align-self: flex-start;">
                📁 Subir foto
                <input type="file" class="admin-file-input" data-target="adminInput_gorras" data-preview="adminPreview_gorras" accept="image/*">
              </label>
            </div>

            <!-- 5. Bolsas -->
            <div class="admin-photo-card">
              <span class="admin-field-label">5. Bolsas Reutilizables</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_bolsas" src="" alt="Bolsas">
              </div>
              <input type="text" id="adminInput_bolsas" class="form-input" placeholder="Ruta o URL">
              <label class="admin-file-label" style="align-self: flex-start;">
                📁 Subir foto
                <input type="file" class="admin-file-input" data-target="adminInput_bolsas" data-preview="adminPreview_bolsas" accept="image/*">
              </label>
            </div>

            <!-- 6. Corporativos -->
            <div class="admin-photo-card">
              <span class="admin-field-label">6. Pedidos Corporativos</span>
              <div class="admin-photo-preview">
                <img id="adminPreview_corporativos" src="" alt="Corporativo">
              </div>
              <input type="text" id="adminInput_corporativos" class="form-input" placeholder="Ruta o URL">
              <label class="admin-file-label" style="align-self: flex-start;">
                📁 Subir foto
                <input type="file" class="admin-file-input" data-target="adminInput_corporativos" data-preview="adminPreview_corporativos" accept="image/*">
              </label>
            </div>
          </div>
        </div>

        <!-- Pestaña 3: Galería de Trabajos -->
        <div class="admin-tab-content" id="tab-gallery">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; flex-wrap: wrap; gap: 0.75rem;">
            <div>
              <h4 style="font-size: 1.1rem; font-weight: 800;">Trabajos en el Portafolio</h4>
              <p style="font-size: 0.85rem; color: var(--color-text-muted);">Edita fotos existentes o añade nuevos trabajos a la galería interactiva.</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="adminAddGalleryBtn">
              ➕ Agregar Trabajo
            </button>
          </div>

          <!-- Formulario Agregar Trabajo (oculto por defecto) -->
          <div id="adminAddGalleryFormBox" style="display: none; background: var(--color-bg-alt); padding: 1.25rem; border-radius: 12px; margin-bottom: 1.5rem; border: 1px solid var(--color-secondary);">
            <h5 style="font-weight: 800; margin-bottom: 0.75rem;" id="adminGalleryFormTitle">Añadir Nuevo Trabajo</h5>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
              <div class="form-group">
                <label class="form-label">Título del trabajo</label>
                <input type="text" id="newGalTitle" class="form-input" placeholder="Ej: Polera DTF Dragon Ball">
              </div>
              <div class="form-group">
                <label class="form-label">Categoría</label>
                <select id="newGalCategory" class="form-select">
                  <option value="poleras">Poleras</option>
                  <option value="polerones">Polerones</option>
                  <option value="buzos">Buzos</option>
                  <option value="gorras">Gorras</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Ruta o URL de Imagen</label>
                <div style="display: flex; gap: 0.4rem;">
                  <input type="text" id="newGalImage" class="form-input" placeholder="assets/img/... o URL">
                  <label class="admin-file-label" style="padding: 0.5rem 0.75rem;">
                    📁
                    <input type="file" id="newGalFileInput" class="admin-file-input" accept="image/*">
                  </label>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Descripción breve</label>
                <input type="text" id="newGalDesc" class="form-input" placeholder="Técnica, tela o detalles">
              </div>
            </div>
            <div style="display: flex; gap: 0.6rem; justify-content: flex-end;">
              <button type="button" class="btn btn-secondary btn-sm" id="cancelAddGalBtn">Cancelar</button>
              <button type="button" class="btn btn-cta btn-sm" id="saveAddGalBtn">Guardar en Galería</button>
            </div>
          </div>

          <!-- Tabla de Trabajos -->
          <div class="admin-gallery-table-wrap">
            <table class="admin-gallery-table">
              <thead>
                <tr>
                  <th>Foto</th>
                  <th>Título</th>
                  <th>Categoría</th>
                  <th>Descripción</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody id="adminGalleryTableBody">
                <!-- Generado por JS -->
              </tbody>
            </table>
          </div>
        </div>

        <!-- Pestaña 4: Respaldos & Exportar -->
        <div class="admin-tab-content" id="tab-backup">
          <h4 style="font-size: 1.1rem; font-weight: 800; margin-bottom: 0.5rem;">Copia de Seguridad y Restauración</h4>
          <p style="font-size: 0.88rem; color: var(--color-text-muted); margin-bottom: 1.5rem;">
            Guarda toda tu configuración en un archivo JSON o restáurala en cualquier equipo o navegador.
          </p>

          <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 500px;">
            <button type="button" class="btn btn-secondary btn-sm" id="adminDownloadJsonBtn" style="justify-content: flex-start;">
              📥 Descargar Configuración Completa (.JSON)
            </button>

            <label class="btn btn-secondary btn-sm" style="justify-content: flex-start; cursor: pointer;">
              📤 Cargar Respaldo desde archivo (.JSON)
              <input type="file" id="adminUploadJsonInput" accept=".json" style="display: none;">
            </label>

            <button type="button" class="btn btn-secondary btn-sm" id="adminCopyJsonBtn" style="justify-content: flex-start;">
              📋 Copiar Configuración JSON al Portapapeles
            </button>

            <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--color-border);">
              <h5 style="color: #DC2626; font-weight: 800; margin-bottom: 0.5rem;">Restablecer fotos originales</h5>
              <p style="font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.75rem;">
                Si deseas volver a las fotografías iniciales de muestra provistas al instalar la landing page.
              </p>
              <button type="button" class="admin-btn-action admin-btn-del" id="adminResetDefaultsBtn">
                🔄 Restablecer a Fotos por Defecto
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pie del Panel -->
      <div class="admin-panel-footer">
        <span style="font-size: 0.82rem; color: var(--color-text-muted);">
          Tip: Usa <strong>Ctrl + Shift + A</strong> para abrir este panel rápidamente.
        </span>
        <div style="display: flex; gap: 0.75rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="adminPanelFooterClose">Cerrar</button>
          <button type="button" class="btn btn-cta btn-sm" id="adminSaveConfigBtn">💾 Guardar y Aplicar Cambios</button>
        </div>
      </div>
    </div>
  </div>

  <!-- NOTIFICACIÓN TOAST FLOTANTE -->
  <div class="toast-popup" id="toastPopup">
    <span id="toastIcon">✅</span>
    <span id="toastMsg">Cambios aplicados exitosamente</span>
  </div>
`;

html = html.replace('</body>', `${adminModalsHTML}\n</body>`);

// 6. Ahora reemplazamos el script con la versión ampliada que soporta la configuración dinámica y el login con BenChrist2026
const scriptTarget = `<script>
    /**
     * FUENTE DE DATOS DE LA GALERÍA DE TRABAJOS (FACILIDAD DE REEMPLAZO)
     * Para reemplazar fotos en el futuro, edita este arreglo sin tocar el HTML.
     */
    const GALLERY_DATA = [`;

const newScript = `<script>
    /**
     * CONFIGURACIÓN BASE Y FOTOS POR DEFECTO DE NOVAPRINT
     */
    const DEFAULT_CONFIG = {
      hero: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      about: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
      products: {
        poleras: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80",
        polerones: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=700&q=80",
        buzos: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80",
        gorras: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80",
        bolsas: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80",
        corporativos: "https://images.unsplash.com/photo-1556742049-0a67e557224f?auto=format&fit=crop&w=700&q=80"
      },
      gallery: [
        {
          id: 1,
          title: "Polera Estampada Minimal Graphic",
          category: "poleras",
          categoryLabel: "Poleras",
          description: "Estampado DTF textil de alta definición en polera 100% algodón negro",
          image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 2,
          title: "Polerón Canguro Universitario Generación",
          category: "polerones",
          categoryLabel: "Polerones",
          description: "DTF textil elástico en polerón de franela con capucha para curso escolar",
          image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 3,
          title: "Polera Corporativa Startup Tech",
          category: "poleras",
          categoryLabel: "Poleras",
          description: "Sublimación full color en polera de poliéster tacto algodón",
          image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 4,
          title: "Jogger Deportivo Club Running",
          category: "buzos",
          categoryLabel: "Buzos",
          description: "Estampado reflectante y DTF termofijado en pierna y muslo",
          image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 5,
          title: "Gorra Trucker Malla Evento Outdoor",
          category: "gorras",
          categoryLabel: "Gorras",
          description: "Sublimación frontal sobre panel de poliéster acolchado",
          image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 6,
          title: "Polerón Cuello Redondo Streetwear",
          category: "polerones",
          categoryLabel: "Polerones",
          description: "Estampado DTF con colores fluorescentes y tacto ultra suave",
          image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 7,
          title: "Polera Ilustración de Autor",
          category: "poleras",
          categoryLabel: "Poleras",
          description: "Impresión de arte con degradados complejos y sombras nítidas",
          image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 8,
          title: "Jockey Snapback Urbano Personalizado",
          category: "gorras",
          categoryLabel: "Gorras",
          description: "Termotransferencia DTF de alta precisión en corona rígida",
          image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: 9,
          title: "Conjunto Buzo Deportivo Entrenamiento",
          category: "buzos",
          categoryLabel: "Buzos",
          description: "Personalización completa de número, escudo y patrocinadores",
          image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80"
        }
      ]
    };

    const ADMIN_PASSWORD = "BenChrist2026";
    let activeSiteConfig = loadSiteConfig();
    let GALLERY_DATA = activeSiteConfig.gallery;

    function loadSiteConfig() {
      try {
        const saved = localStorage.getItem('novaprint_site_config');
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            hero: parsed.hero || DEFAULT_CONFIG.hero,
            about: parsed.about || DEFAULT_CONFIG.about,
            products: { ...DEFAULT_CONFIG.products, ...(parsed.products || {}) },
            gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : DEFAULT_CONFIG.gallery
          };
        }
      } catch (err) {
        console.warn('Error cargando configuración local:', err);
      }
      return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    }

    function saveSiteConfig(config) {
      localStorage.setItem('novaprint_site_config', JSON.stringify(config));
      activeSiteConfig = config;
      GALLERY_DATA = config.gallery;
      applyConfigToDOM();
    }

    function applyConfigToDOM() {
      // 1. Hero & About
      const heroEl = document.getElementById('siteHeroImg');
      if (heroEl && activeSiteConfig.hero) heroEl.src = activeSiteConfig.hero;

      const aboutEl = document.getElementById('siteAboutImg');
      if (aboutEl && activeSiteConfig.about) aboutEl.src = activeSiteConfig.about;

      // 2. Productos
      const p = activeSiteConfig.products || {};
      const prodMap = {
        poleras: 'prodImg_poleras',
        polerones: 'prodImg_polerones',
        buzos: 'prodImg_buzos',
        gorras: 'prodImg_gorras',
        bolsas: 'prodImg_bolsas',
        corporativos: 'prodImg_corporativos'
      };
      Object.keys(prodMap).forEach(key => {
        const imgEl = document.getElementById(prodMap[key]);
        if (imgEl && p[key]) imgEl.src = p[key];
      });

      // 3. Galería
      GALLERY_DATA = activeSiteConfig.gallery;
      if (typeof window.renderGalleryApp === 'function') {
        window.renderGalleryApp();
      }
    }

    function showToast(message, isError = false) {
      const toast = document.getElementById('toastPopup');
      const toastMsg = document.getElementById('toastMsg');
      const toastIcon = document.getElementById('toastIcon');
      if (!toast) return;

      toastMsg.textContent = message;
      toastIcon.textContent = isError ? '⚠️' : '✅';
      toast.style.borderColor = isError ? '#EF4444' : 'var(--color-cta)';
      toast.classList.add('active');

      setTimeout(() => {
        toast.classList.remove('active');
      }, 3500);
    }
`;

// Encontrar inicio de <script> y reemplazar hasta el final de GALLERY_DATA
const scriptIdx = html.indexOf('<script>');
const endOfOldGallery = html.indexOf('document.addEventListener(\'DOMContentLoaded\', () => {');

if (scriptIdx !== -1 && endOfOldGallery !== -1) {
  html = html.substring(0, scriptIdx) + newScript + '\n' + html.substring(endOfOldGallery);
} else {
  console.error('No se pudo ubicar el bloque de script para reemplazo');
  process.exit(1);
}

// Ahora dentro de DOMContentLoaded, agregar la inicialización y el gestor del panel de administración
const adminDomInit = `
      // APLICAR CONFIGURACIÓN INICIAL DE FOTOS
      window.renderGalleryApp = () => renderGallery(currentFilter);
      applyConfigToDOM();

      // =========================================================================
      // GESTIÓN DEL PANEL DE ADMINISTRACIÓN Y CONTRASEÑA (BenChrist2026)
      // =========================================================================
      const openAdminBtn = document.getElementById('openAdminBtn');
      const adminLoginModal = document.getElementById('adminLoginModal');
      const adminLoginForm = document.getElementById('adminLoginForm');
      const adminPassInput = document.getElementById('adminPassInput');
      const adminLoginError = document.getElementById('adminLoginError');
      const adminLoginCancel = document.getElementById('adminLoginCancel');

      const adminPanelModal = document.getElementById('adminPanelModal');
      const adminPanelClose = document.getElementById('adminPanelClose');
      const adminPanelFooterClose = document.getElementById('adminPanelFooterClose');
      const adminLogoutBtn = document.getElementById('adminLogoutBtn');
      const adminSaveConfigBtn = document.getElementById('adminSaveConfigBtn');

      function isAdminAuthenticated() {
        return sessionStorage.getItem('novaprint_admin_auth') === 'true';
      }

      function openAdminFlow() {
        if (isAdminAuthenticated()) {
          openAdminPanel();
        } else {
          openAdminLogin();
        }
      }

      function openAdminLogin() {
        adminLoginModal.classList.add('active');
        adminPassInput.value = '';
        adminLoginError.style.display = 'none';
        setTimeout(() => adminPassInput.focus(), 100);
      }

      function closeAdminLogin() {
        adminLoginModal.classList.remove('active');
      }

      function openAdminPanel() {
        closeAdminLogin();
        populateAdminPanelFields();
        adminPanelModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }

      function closeAdminPanel() {
        adminPanelModal.classList.remove('active');
        document.body.style.overflow = '';
      }

      // Eventos de apertura/cierre
      if (openAdminBtn) openAdminBtn.addEventListener('click', openAdminFlow);
      if (adminLoginCancel) adminLoginCancel.addEventListener('click', closeAdminLogin);
      if (adminPanelClose) adminPanelClose.addEventListener('click', closeAdminPanel);
      if (adminPanelFooterClose) adminPanelFooterClose.addEventListener('click', closeAdminPanel);

      // Atajo de teclado: Ctrl + Shift + A o Alt + A
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') || (e.altKey && e.key.toLowerCase() === 'a')) {
          e.preventDefault();
          openAdminFlow();
        }
      });

      // Login form
      if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const pass = adminPassInput.value.trim();
          if (pass === ADMIN_PASSWORD) {
            sessionStorage.setItem('novaprint_admin_auth', 'true');
            openAdminPanel();
            showToast('¡Sesión de administrador iniciada!');
          } else {
            adminLoginError.style.display = 'block';
            adminPassInput.select();
          }
        });
      }

      // Logout
      if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', () => {
          sessionStorage.removeItem('novaprint_admin_auth');
          closeAdminPanel();
          showToast('Sesión de administrador cerrada.');
        });
      }

      // Pestañas del Panel de Admin
      const adminTabs = document.querySelectorAll('.admin-tab-btn');
      const adminTabContents = document.querySelectorAll('.admin-tab-content');

      adminTabs.forEach(btn => {
        btn.addEventListener('click', () => {
          adminTabs.forEach(b => b.classList.remove('active'));
          adminTabContents.forEach(c => c.classList.remove('active'));

          btn.classList.add('active');
          const targetId = btn.dataset.tab;
          const targetContent = document.getElementById(targetId);
          if (targetContent) targetContent.classList.add('active');
        });
      });

      // Llenar campos del panel con la configuración actual
      function populateAdminPanelFields() {
        // Hero & About
        document.getElementById('adminInput_hero').value = activeSiteConfig.hero;
        document.getElementById('adminPreview_hero').src = activeSiteConfig.hero;

        document.getElementById('adminInput_about').value = activeSiteConfig.about;
        document.getElementById('adminPreview_about').src = activeSiteConfig.about;

        // Productos
        const p = activeSiteConfig.products || {};
        ['poleras', 'polerones', 'buzos', 'gorras', 'bolsas', 'corporativos'].forEach(key => {
          const inp = document.getElementById('adminInput_' + key);
          const prv = document.getElementById('adminPreview_' + key);
          if (inp && prv) {
            inp.value = p[key] || '';
            prv.src = p[key] || '';
          }
        });

        // Galería
        renderAdminGalleryTable();
      }

      // Previews dinámicas al escribir en los inputs
      document.querySelectorAll('.admin-photo-card input[type="text"]').forEach(input => {
        input.addEventListener('input', () => {
          const card = input.closest('.admin-photo-card');
          if (card) {
            const preview = card.querySelector('.admin-photo-preview img');
            if (preview) preview.src = input.value.trim();
          }
        });
      });

      // Manejo de carga de archivos locales a base64 / Data URL
      document.querySelectorAll('.admin-file-input').forEach(fileInput => {
        fileInput.addEventListener('change', () => {
          const file = fileInput.files[0];
          if (!file) return;

          const reader = new FileReader();
          reader.onload = (e) => {
            const dataUrl = e.target.result;
            const targetId = fileInput.dataset.target;
            const previewId = fileInput.dataset.preview;

            if (targetId) {
              const targetInput = document.getElementById(targetId);
              if (targetInput) targetInput.value = dataUrl;
            }
            if (previewId) {
              const previewImg = document.getElementById(previewId);
              if (previewImg) previewImg.src = dataUrl;
            }
          };
          reader.readAsDataURL(file);
        });
      });

      // RENDERIZADO Y CRUD DE TABLA DE GALERÍA EN ADMIN
      let adminGalleryList = JSON.parse(JSON.stringify(activeSiteConfig.gallery));

      function renderAdminGalleryTable() {
        const tbody = document.getElementById('adminGalleryTableBody');
        if (!tbody) return;
        tbody.innerHTML = '';

        adminGalleryList.forEach((item, index) => {
          const tr = document.createElement('tr');
          tr.innerHTML = \`
            <td><img src="\${item.image}" alt="\${item.title}" class="admin-gallery-thumb"></td>
            <td><strong>\${item.title}</strong></td>
            <td><span class="badge-secondary" style="font-size:0.75rem;">\${item.categoryLabel || item.category}</span></td>
            <td style="max-width:250px; font-size:0.8rem; color:var(--color-text-muted);">\${item.description}</td>
            <td>
              <button type="button" class="admin-btn-action admin-btn-del" data-index="\${index}">Eliminar</button>
            </td>
          \`;

          tr.querySelector('.admin-btn-del').addEventListener('click', () => {
            if (confirm(\`¿Eliminar el trabajo "\${item.title}" de la galería?\`)) {
              adminGalleryList.splice(index, 1);
              renderAdminGalleryTable();
            }
          });

          tbody.appendChild(tr);
        });
      }

      // Agregar nuevo trabajo a galería
      const adminAddGalleryBtn = document.getElementById('adminAddGalleryBtn');
      const adminAddGalleryFormBox = document.getElementById('adminAddGalleryFormBox');
      const cancelAddGalBtn = document.getElementById('cancelAddGalBtn');
      const saveAddGalBtn = document.getElementById('saveAddGalBtn');

      const newGalTitle = document.getElementById('newGalTitle');
      const newGalCategory = document.getElementById('newGalCategory');
      const newGalImage = document.getElementById('newGalImage');
      const newGalDesc = document.getElementById('newGalDesc');
      const newGalFileInput = document.getElementById('newGalFileInput');

      if (newGalFileInput) {
        newGalFileInput.addEventListener('change', () => {
          const file = newGalFileInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            newGalImage.value = e.target.result;
          };
          reader.readAsDataURL(file);
        });
      }

      if (adminAddGalleryBtn) {
        adminAddGalleryBtn.addEventListener('click', () => {
          adminAddGalleryFormBox.style.display = 'block';
          newGalTitle.value = '';
          newGalImage.value = '';
          newGalDesc.value = '';
          newGalTitle.focus();
        });
      }

      if (cancelAddGalBtn) {
        cancelAddGalBtn.addEventListener('click', () => {
          adminAddGalleryFormBox.style.display = 'none';
        });
      }

      if (saveAddGalBtn) {
        saveAddGalBtn.addEventListener('click', () => {
          const title = newGalTitle.value.trim();
          const category = newGalCategory.value;
          const image = newGalImage.value.trim();
          const desc = newGalDesc.value.trim();

          if (!title || !image) {
            alert('Por favor indica al menos el título y la foto del trabajo.');
            return;
          }

          const catLabels = {
            poleras: 'Poleras',
            polerones: 'Polerones',
            buzos: 'Buzos',
            gorras: 'Gorras'
          };

          const newItem = {
            id: Date.now(),
            title,
            category,
            categoryLabel: catLabels[category] || category,
            description: desc || 'Personalización textil de alta calidad',
            image
          };

          adminGalleryList.unshift(newItem);
          renderAdminGalleryTable();
          adminAddGalleryFormBox.style.display = 'none';
          showToast('Trabajo añadido a la lista.');
        });
      }

      // Guardar Configuración completa
      if (adminSaveConfigBtn) {
        adminSaveConfigBtn.addEventListener('click', () => {
          const updatedConfig = {
            hero: document.getElementById('adminInput_hero').value.trim() || DEFAULT_CONFIG.hero,
            about: document.getElementById('adminInput_about').value.trim() || DEFAULT_CONFIG.about,
            products: {
              poleras: document.getElementById('adminInput_poleras').value.trim() || DEFAULT_CONFIG.products.poleras,
              polerones: document.getElementById('adminInput_polerones').value.trim() || DEFAULT_CONFIG.products.polerones,
              buzos: document.getElementById('adminInput_buzos').value.trim() || DEFAULT_CONFIG.products.buzos,
              gorras: document.getElementById('adminInput_gorras').value.trim() || DEFAULT_CONFIG.products.gorras,
              bolsas: document.getElementById('adminInput_bolsas').value.trim() || DEFAULT_CONFIG.products.bolsas,
              corporativos: document.getElementById('adminInput_corporativos').value.trim() || DEFAULT_CONFIG.products.corporativos
            },
            gallery: adminGalleryList.length > 0 ? adminGalleryList : DEFAULT_CONFIG.gallery
          };

          saveSiteConfig(updatedConfig);
          closeAdminPanel();
          showToast('¡Configuración guardada y aplicada exitosamente!');
        });
      }

      // Descargar Respaldo JSON
      const adminDownloadJsonBtn = document.getElementById('adminDownloadJsonBtn');
      if (adminDownloadJsonBtn) {
        adminDownloadJsonBtn.addEventListener('click', () => {
          const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeSiteConfig, null, 2));
          const dlAnchor = document.createElement('a');
          dlAnchor.setAttribute("href", dataStr);
          dlAnchor.setAttribute("download", "novaprint_fotos_config.json");
          document.body.appendChild(dlAnchor);
          dlAnchor.click();
          dlAnchor.remove();
          showToast('Respaldo JSON descargado');
        });
      }

      // Cargar Respaldo JSON
      const adminUploadJsonInput = document.getElementById('adminUploadJsonInput');
      if (adminUploadJsonInput) {
        adminUploadJsonInput.addEventListener('change', () => {
          const file = adminUploadJsonInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            try {
              const imported = JSON.parse(e.target.result);
              if (imported.products && imported.gallery) {
                saveSiteConfig(imported);
                adminGalleryList = JSON.parse(JSON.stringify(imported.gallery));
                populateAdminPanelFields();
                showToast('¡Respaldo importado y aplicado correctamente!');
              } else {
                alert('El archivo JSON no tiene la estructura de configuración requerida.');
              }
            } catch (err) {
              alert('Error al leer el archivo JSON: ' + err.message);
            }
          };
          reader.readAsText(file);
        });
      }

      // Copiar JSON al Portapapeles
      const adminCopyJsonBtn = document.getElementById('adminCopyJsonBtn');
      if (adminCopyJsonBtn) {
        adminCopyJsonBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(JSON.stringify(activeSiteConfig, null, 2)).then(() => {
            showToast('Configuración copiada al portapapeles');
          }).catch(() => {
            alert('No se pudo copiar automáticamente.');
          });
        });
      }

      // Restablecer por defecto
      const adminResetDefaultsBtn = document.getElementById('adminResetDefaultsBtn');
      if (adminResetDefaultsBtn) {
        adminResetDefaultsBtn.addEventListener('click', () => {
          if (confirm('¿Seguro que deseas restablecer todas las fotos a los valores originales por defecto?')) {
            localStorage.removeItem('novaprint_site_config');
            activeSiteConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
            adminGalleryList = JSON.parse(JSON.stringify(DEFAULT_CONFIG.gallery));
            saveSiteConfig(activeSiteConfig);
            populateAdminPanelFields();
            showToast('Fotos restablecidas a valores iniciales');
          }
        });
      }
`;

// Insertar al final de DOMContentLoaded (antes de });)
const domEndIdx = html.lastIndexOf('    });\n  </script>');
if (domEndIdx !== -1) {
  html = html.substring(0, domEndIdx) + adminDomInit + '\n' + html.substring(domEndIdx);
} else {
  // Buscar último });
  const altDomEnd = html.lastIndexOf('    });');
  html = html.substring(0, altDomEnd) + adminDomInit + '\n' + html.substring(altDomEnd);
}

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Admin panel successfully integrated into index.html');
