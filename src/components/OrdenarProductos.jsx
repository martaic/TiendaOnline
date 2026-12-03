// ================= ORDENAR PRODUCTOS =================
// Desplegable "Ordenar por" que sale encima de los productos de cada categoría.

import { OPCIONES_ORDEN } from '../utils/ordenarProductos';

function OrdenarProductos({ orden, onCambiar, total }) {
  // Con 0 o 1 producto no tiene sentido ordenar
  if (total < 2) return null;

  return (
    <div className="col-12 d-flex justify-content-end align-items-center gap-2">
      <label htmlFor="ordenar-productos" className="small text-muted mb-0">
        Ordenar por
      </label>
      <select
        id="ordenar-productos"
        className="form-select form-select-sm w-auto"
        value={orden}
        onChange={(e) => onCambiar(e.target.value)}
      >
        {OPCIONES_ORDEN.map(({ valor, texto }) => (
          <option key={valor} value={valor}>
            {texto}
          </option>
        ))}
      </select>
    </div>
  );
}

export default OrdenarProductos;
