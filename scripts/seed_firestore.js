/**
 * scripts/seed_firestore.js
 * Migra toda la data actual (site-config.json) hacia Cloud Firestore
 * en el proyecto Firebase novaprint-chile-web (southamerica-west1).
 *
 * Uso:
 *   $env:FIREBASE_ADMIN_PASSWORD="<clave>"; node scripts/seed_firestore.js
 */

const fs = require('fs');
const path = require('path');

const PROJECT_ID = 'novaprint-chile-web';
const API_KEY = 'AIzaSyA-6XxF583sL6ySgzqmbaeIye8ofTrcJ34';
const ADMIN_EMAIL = 'andres.aguiar.marmol@gmail.com';

function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'string') return { stringValue: val };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (Number.isInteger(val)) return { integerValue: String(val) };
    return { doubleValue: val };
  }
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(toFirestoreValue) } };
  }
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function toFirestoreDoc(obj) {
  const fields = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) fields[k] = toFirestoreValue(v);
  }
  return { fields };
}

async function signInAdmin(password) {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: ADMIN_EMAIL,
        password,
        returnSecureToken: true
      })
    }
  );
  const data = await res.json();
  if (!res.ok || !data.idToken) {
    throw new Error('Error autenticando en Firebase Auth: ' + JSON.stringify(data.error || data));
  }
  return data.idToken;
}

async function patchDoc(idToken, docPath, payload) {
  const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/${docPath}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`
    },
    body: JSON.stringify(toFirestoreDoc(payload))
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Error escribiendo ${docPath}: ` + JSON.stringify(data.error || data));
  }
  return data;
}

async function main() {
  const password = process.env.FIREBASE_ADMIN_PASSWORD;
  if (!password) {
    console.error('Falta la variable de entorno FIREBASE_ADMIN_PASSWORD.');
    process.exit(1);
  }

  const configPath = path.join(__dirname, '..', 'site-config.json');
  const siteCfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const now = Date.now();

  console.log('[Firebase Seed] Autenticando administrador en novaprint-chile-web...');
  const idToken = await signInAdmin(password);
  console.log('[Firebase Seed] Autenticación exitosa.');

  // 1. Subir site_config/main
  const mainDoc = {
    version: siteCfg.version || 5,
    updatedAt: now,
    publishedAt: siteCfg.publishedAt || now,
    hero: siteCfg.hero,
    about: siteCfg.about,
    products: siteCfg.products,
    texts: siteCfg.texts
  };

  await patchDoc(idToken, 'site_config/main', mainDoc);
  console.log('[Firebase Seed] Documento site_config/main migrado correctamente.');

  // 2. Subir gallery_items/*
  const gallery = Array.isArray(siteCfg.gallery) ? siteCfg.gallery : [];
  for (let i = 0; i < gallery.length; i++) {
    const item = gallery[i];
    const docId = `item_${item.id || (1000 + i)}`;
    const galleryDoc = {
      id: Number(item.id || (1000 + i)),
      order: i,
      title: String(item.title || `Trabajo ${i + 1}`),
      category: ['poleras', 'polerones', 'buzos', 'gorras'].includes(item.category) ? item.category : 'poleras',
      categoryLabel: String(item.categoryLabel || 'Poleras'),
      description: String(item.description || ''),
      image: String(item.image || ''),
      updatedAt: now
    };
    await patchDoc(idToken, `gallery_items/${docId}`, galleryDoc);
  }
  console.log(`[Firebase Seed] ${gallery.length} documentos migrados en gallery_items.`);
  console.log('[Firebase Seed] ¡Migración completa exitosa en Cloud Firestore (southamerica-west1)!');
}

main().catch(err => {
  console.error('[Firebase Seed] Error:', err.message);
  process.exit(1);
});
