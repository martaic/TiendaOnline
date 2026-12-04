import { useEffect, useState } from 'react';
import { getResumenValoraciones } from '../services/judgeme';

// ================= ESTRELLAS =================
// Dibuja de 0 a 5 estrellas (admite medias, p. ej. 4,5)
export function FilaEstrellas({ valor, tamano = '0.95rem' }) {
  return (
    <span className="estrellas" aria-hidden="true" style={{ fontSize: tamano }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i
          key={n}
          className={`bi ${
            valor >= n ? 'bi-star-fill' : valor >= n - 0.5 ? 'bi-star-half' : 'bi-star'
          }`}
        ></i>
      ))}
    </span>
  );
}

const formatoMedia = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Estrellas y número de valoraciones para las tarjetas.
// Si el producto aún no tiene valoraciones publicadas, no muestra nada.
function EstrellasProducto({ producto }) {
  const [resumen, setResumen] = useState(null);

  useEffect(() => {
    let cancelado = false;
    getResumenValoraciones(producto).then((r) => {
      if (!cancelado) setResumen(r);
    });
    return () => {
      cancelado = true;
    };
  }, [producto]);

  if (!resumen) return null;

  return (
    <p className="small text-muted mb-2 d-flex justify-content-center align-items-center gap-1">
      <FilaEstrellas valor={resumen.media} />
      <span className="visually-hidden">
        {formatoMedia.format(resumen.media)} de 5 estrellas,
      </span>
      <span>
        ({resumen.total} {resumen.total === 1 ? 'valoración' : 'valoraciones'})
      </span>
    </p>
  );
}

export default EstrellasProducto;
