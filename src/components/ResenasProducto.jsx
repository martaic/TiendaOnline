import { useEffect, useState } from 'react';
import { getValoraciones, enviarValoracion, VALORACIONES_ACTIVAS } from '../services/judgeme';
import { FilaEstrellas } from './Estrellas';

// ================= VALORACIONES EN LA FICHA DEL PRODUCTO =================
// Muestra las valoraciones publicadas y un formulario para escribir una nueva.

const formatoFecha = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
const FORMULARIO_VACIO = { nombre: '', email: '', estrellas: 0, titulo: '', comentario: '' };

function ElegirEstrellas({ valor, onCambiar }) {
  return (
    <div role="radiogroup" aria-label="Puntuación" className="d-flex gap-1 estrellas fs-4">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={valor === n}
          aria-label={`${n} ${n === 1 ? 'estrella' : 'estrellas'}`}
          className="btn btn-link p-0 text-decoration-none estrellas"
          style={{ minWidth: 44, minHeight: 44 }}
          onClick={() => onCambiar(n)}
        >
          <i className={`bi ${valor >= n ? 'bi-star-fill' : 'bi-star'}`} aria-hidden="true"></i>
        </button>
      ))}
    </div>
  );
}

function ResenasProducto({ producto, color = 'success' }) {
  const [valoraciones, setValoraciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [abierto, setAbierto] = useState(false);
  const [form, setForm] = useState(FORMULARIO_VACIO);
  const [estado, setEstado] = useState(''); // '', 'enviando', 'ok', 'error'
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    let cancelado = false;
    getValoraciones(producto)
      .then((lista) => !cancelado && setValoraciones(lista))
      .catch(() => !cancelado && setValoraciones([]))
      .finally(() => !cancelado && setCargando(false));
    return () => {
      cancelado = true;
    };
  }, [producto]);

  if (!VALORACIONES_ACTIVAS || !producto?.idNumerico) return null;

  const cambiar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }));

  const enviar = async (e) => {
    e.preventDefault();
    if (!form.estrellas) {
      setAviso('Elige de 1 a 5 estrellas.');
      return;
    }
    setAviso('');
    setEstado('enviando');
    try {
      await enviarValoracion(producto, form);
      setEstado('ok');
      setForm(FORMULARIO_VACIO);
    } catch {
      setEstado('error');
    }
  };

  return (
    <section className="mt-4" aria-labelledby="titulo-valoraciones">
      <h3 id="titulo-valoraciones" className={`fw-bold text-${color} fs-6`}>
        Valoraciones de clientes
      </h3>

      {cargando ? (
        <p className="small text-muted">Cargando valoraciones…</p>
      ) : valoraciones.length === 0 ? (
        <p className="small text-muted">Todavía no hay valoraciones. ¡Sé el primero en opinar!</p>
      ) : (
        <ul className="list-unstyled mb-3">
          {valoraciones.map((v) => (
            <li key={v.id} className="bg-light rounded p-3 mb-2">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                <FilaEstrellas valor={v.estrellas} />
                <span className="visually-hidden">{v.estrellas} de 5 estrellas.</span>
                <strong className="small">{v.autor}</strong>
                {v.verificada && (
                  <span className="badge bg-success-subtle text-success-emphasis">
                    <i className="bi bi-patch-check-fill me-1" aria-hidden="true"></i>Compra verificada
                  </span>
                )}
              </div>
              {v.fecha && !Number.isNaN(v.fecha.getTime()) && (
                <p className="small text-muted mb-1">{formatoFecha.format(v.fecha)}</p>
              )}
              {v.titulo && <p className="fw-semibold mb-1">{v.titulo}</p>}
              {v.cuerpo && <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>{v.cuerpo}</p>}
              {v.respuesta && (
                <p className="small border-start border-3 ps-2 mt-2 mb-0">
                  <strong>Respuesta de El Puesto de la Dieta:</strong> {v.respuesta}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}

      {estado === 'ok' ? (
        <div className="alert alert-success small mb-0" role="status">
          ¡Gracias por tu valoración! La publicaremos en cuanto la revisemos.
        </div>
      ) : !abierto ? (
        <button
          type="button"
          className={`btn btn-outline-${color} w-100`}
          onClick={() => setAbierto(true)}
        >
          <i className="bi bi-pencil-square me-2" aria-hidden="true"></i>Escribir una valoración
        </button>
      ) : (
        <form onSubmit={enviar} className="border rounded p-3" noValidate={false}>
          <p className="small fw-bold mb-1">Tu puntuación</p>
          <ElegirEstrellas
            valor={form.estrellas}
            onCambiar={(n) => setForm((f) => ({ ...f, estrellas: n }))}
          />
          {aviso && (
            <p className="small text-danger mb-2" role="alert">
              {aviso}
            </p>
          )}

          <label className="form-label small fw-bold mt-2" htmlFor="val-nombre">Nombre</label>
          <input id="val-nombre" className="form-control mb-2" required maxLength={60}
            autoComplete="given-name" value={form.nombre} onChange={cambiar('nombre')} />

          <label className="form-label small fw-bold" htmlFor="val-email">Email</label>
          <input id="val-email" type="email" className="form-control" required maxLength={120}
            autoComplete="email" value={form.email} onChange={cambiar('email')} />
          <p className="form-text mt-1 mb-2">No se publica. Solo lo usamos por si tenemos que contactarte.</p>

          <label className="form-label small fw-bold" htmlFor="val-titulo">Título (opcional)</label>
          <input id="val-titulo" className="form-control mb-2" maxLength={100}
            value={form.titulo} onChange={cambiar('titulo')} />

          <label className="form-label small fw-bold" htmlFor="val-comentario">Tu opinión</label>
          <textarea id="val-comentario" className="form-control mb-2" rows={4} required maxLength={2000}
            value={form.comentario} onChange={cambiar('comentario')} />

          <p className="form-text mb-2">
            Las valoraciones se gestionan con Judge.me.
          </p>

          {estado === 'error' && (
            <p className="small text-danger" role="alert">
              No hemos podido enviar tu valoración. Inténtalo de nuevo en un rato o escríbenos por WhatsApp.
            </p>
          )}

          <div className="d-flex gap-2">
            <button type="submit" className={`btn btn-${color} flex-grow-1`} disabled={estado === 'enviando'}>
              {estado === 'enviando' ? 'Enviando…' : 'Enviar valoración'}
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => setAbierto(false)}>
              Cancelar
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

export default ResenasProducto;
