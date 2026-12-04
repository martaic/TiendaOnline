// ================= INTERMEDIARIO PARA ENVIAR VALORACIONES =================
// Cloudflare Pages ejecuta este archivo en su servidor cuando la web llama a /api/valoracion.
// Judge.me no deja que el navegador le envíe valoraciones directamente (CORS),
// así que la web se las manda a este intermediario y él se las pasa a Judge.me.

const CLAVE_PUBLICA = 'KydmuJ_nuJgBs1rtD3f6XebDIjw';
const TIENDA = 'ykrs0v-b0.myshopify.com';

const respuesta = (datos, status = 200) =>
  new Response(JSON.stringify(datos), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

const texto = (valor, max) => String(valor ?? '').trim().slice(0, max);

export async function onRequestPost({ request }) {
  let datos;
  try {
    datos = await request.json();
  } catch {
    return respuesta({ error: 'Datos no válidos' }, 400);
  }

  const id = Number(datos.id);
  const rating = Number(datos.rating);
  const name = texto(datos.name, 60);
  const email = texto(datos.email, 120);
  const title = texto(datos.title, 100);
  const body = texto(datos.body, 2000);

  if (!id || !name || !body || !/^\S+@\S+\.\S+$/.test(email) || !(rating >= 1 && rating <= 5)) {
    return respuesta({ error: 'Faltan datos' }, 400);
  }

  const r = await fetch('https://judge.me/api/v1/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_token: CLAVE_PUBLICA,
      shop_domain: TIENDA,
      platform: 'shopify',
      id,
      name,
      email,
      rating,
      title,
      body,
      ip_addr: request.headers.get('CF-Connecting-IP') || undefined,
    }),
  });

  if (!r.ok) {
    console.error('Judge.me respondió', r.status, await r.text());
    return respuesta({ error: 'No se ha podido guardar' }, 502);
  }
  return respuesta({ ok: true });
}
