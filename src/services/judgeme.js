// ================= VALORACIONES (Judge.me) =================
// La web lee las valoraciones publicadas en Judge.me y envía las nuevas.
// Solo se usa la clave PÚBLICA, que está pensada para estar a la vista.
// ¡NUNCA pongas aquí la clave privada (Private API token)!
//
// Las valoraciones nuevas NO se publican solas: los dueños las aprueban en
// Shopify → Judge.me Reviews → Reseñas.

const API = 'https://judge.me/api/v1';
const CLAVE_PUBLICA = 'KydmuJ_nuJgBs1rtD3f6XebDIjw';
const TIENDA = 'ykrs0v-b0.myshopify.com'; // dominio interno de la tienda en Shopify

// Para apagar las valoraciones en toda la web, cambia true por false
export const VALORACIONES_ACTIVAS = true;

function parametros(extra) {
  return new URLSearchParams({ api_token: CLAVE_PUBLICA, shop_domain: TIENDA, platform: 'shopify', ...extra });
}

// Judge.me devuelve trozos de HTML; los leemos como texto (nunca los pintamos tal cual)
function leerHtml(html) {
  return new DOMParser().parseFromString(String(html || ''), 'text/html');
}

// ---------- Resumen: media y número de valoraciones de un producto ----------
// Se guarda en memoria para no repetir la petición si el producto sale en varias páginas.
const cacheResumen = new Map();

export function getResumenValoraciones(producto) {
  if (!VALORACIONES_ACTIVAS || !producto?.idNumerico) return Promise.resolve(null);
  const clave = producto.idNumerico;
  if (!cacheResumen.has(clave)) {
    const peticion = fetch(`${API}/widgets/preview_badge?${parametros({ external_id: clave })}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((datos) => {
        const insignia = leerHtml(datos?.badge).querySelector('[data-average-rating]');
        if (!insignia) return null;
        const media = Number(insignia.getAttribute('data-average-rating'));
        const total = Number(insignia.getAttribute('data-number-of-reviews'));
        return total > 0 ? { media, total } : null;
      })
      .catch(() => null); // si Judge.me no responde, simplemente no se muestran estrellas
    cacheResumen.set(clave, peticion);
  }
  return cacheResumen.get(clave);
}

// ---------- Lista de valoraciones publicadas de un producto ----------
export async function getValoraciones(producto) {
  if (!VALORACIONES_ACTIVAS || !producto?.idNumerico) return [];
  const r = await fetch(
    `${API}/widgets/product_review?${parametros({ external_id: producto.idNumerico, per_page: 10 })}`
  );
  if (!r.ok) throw new Error(`Judge.me ${r.status}`);
  const datos = await r.json();
  const doc = leerHtml(datos?.widget);

  return [...doc.querySelectorAll('.jdgm-rev')].map((nodo) => {
    const texto = (sel) => nodo.querySelector(sel)?.textContent.trim() || '';
    const fecha = nodo.querySelector('.jdgm-rev__timestamp')?.getAttribute('data-content') || '';
    return {
      id: nodo.getAttribute('data-review-id') || Math.random().toString(36),
      autor: texto('.jdgm-rev__author') || 'Cliente',
      estrellas: Number(nodo.querySelector('.jdgm-rev__rating')?.getAttribute('data-score') || 0),
      titulo: texto('.jdgm-rev__title'),
      cuerpo: texto('.jdgm-rev__body'),
      fecha: fecha ? new Date(fecha) : null,
      verificada: nodo.getAttribute('data-verified-buyer') === 'true',
      respuesta: texto('.jdgm-rev__reply-content') || texto('.jdgm-rev__reply'),
    };
  });
}

// ---------- Enviar una valoración nueva ----------
// Se envía a nuestro intermediario (functions/api/valoracion.js), que se la pasa a Judge.me
export async function enviarValoracion(producto, { nombre, email, estrellas, titulo, comentario }) {
  const r = await fetch('/api/valoracion', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: producto.idNumerico,
      name: nombre,
      email,
      rating: estrellas,
      title: titulo,
      body: comentario,
    }),
  });
  if (!r.ok) throw new Error(`Valoración ${r.status}`);
  return true;
}
