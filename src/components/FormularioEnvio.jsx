import { provinciaDeCP } from '../utils/direccionEnvio';

// ================= FORMULARIO DE DIRECCIÓN (carrito) =================
// Campos separados y obligatorios para que no falte nada (número, código postal, teléfono...).
// "errores" solo se muestran después de pulsar "Confirmar y pagar".

function Campo({ id, etiqueta, error, ayuda, opcional, children }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label small fw-bold mb-1">
        {etiqueta} {opcional && <span className="fw-normal text-muted">(opcional)</span>}
      </label>
      {children}
      {ayuda && !error && <div className="form-text">{ayuda}</div>}
      {error && (
        <div id={`${id}-error`} className="invalid-feedback d-block">
          {error}
        </div>
      )}
    </div>
  );
}

function FormularioEnvio({ datos, onCambiar, errores }) {
  const cambiar = (campo) => (e) => {
    const valor = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    onCambiar({ ...datos, [campo]: valor });
  };
  const props = (campo) => ({
    id: `envio-${campo}`,
    className: `form-control${errores[campo] ? ' is-invalid' : ''}`,
    value: datos[campo],
    onChange: cambiar(campo),
    'aria-invalid': errores[campo] ? 'true' : undefined,
    'aria-describedby': errores[campo] ? `envio-${campo}-error` : undefined,
  });
  const provincia = provinciaDeCP(datos.codigoPostal);

  return (
    <fieldset className="card border-0 shadow-sm p-4 mb-4">
      <legend className="fw-bold fs-5 mb-1">¿A dónde te lo enviamos?</legend>
      <p className="small text-muted mb-3">
        Rellénalo con cuidado: es lo que pondremos en la etiqueta del paquete.
      </p>

      <div className="row g-2">
        <div className="col-sm-6">
          <Campo id="envio-nombre" etiqueta="Nombre" error={errores.nombre}>
            <input {...props('nombre')} autoComplete="given-name" maxLength={60} />
          </Campo>
        </div>
        <div className="col-sm-6">
          <Campo id="envio-apellidos" etiqueta="Apellidos" error={errores.apellidos}>
            <input {...props('apellidos')} autoComplete="family-name" maxLength={80} />
          </Campo>
        </div>
      </div>

      <Campo
        id="envio-telefono"
        etiqueta="Teléfono"
        error={errores.telefono}
        ayuda="El repartidor te llamará si tiene algún problema con la entrega."
      >
        <input {...props('telefono')} type="tel" inputMode="tel" autoComplete="tel-national"
          placeholder="600 000 000" maxLength={15} />
      </Campo>

      <Campo id="envio-calle" etiqueta="Calle, avenida o plaza" error={errores.calle}>
        <input {...props('calle')} autoComplete="address-line1" placeholder="Calle Mayor" maxLength={100} />
      </Campo>

      <div className="row g-2">
        <div className="col-6">
          <Campo id="envio-numero" etiqueta="Número" error={errores.numero}>
            <input {...props('numero')} inputMode="numeric" disabled={datos.sinNumero}
              placeholder={datos.sinNumero ? 's/n' : '12'} maxLength={10} />
            <div className="form-check mt-1">
              <input id="envio-sinNumero" type="checkbox" className="form-check-input"
                checked={datos.sinNumero} onChange={cambiar('sinNumero')} />
              <label htmlFor="envio-sinNumero" className="form-check-label small">Sin número</label>
            </div>
          </Campo>
        </div>
        <div className="col-6">
          <Campo id="envio-piso" etiqueta="Piso, puerta…" opcional>
            <input {...props('piso')} autoComplete="address-line2" placeholder="2º B" maxLength={40} />
          </Campo>
        </div>
      </div>

      <div className="row g-2">
        <div className="col-sm-5">
          <Campo id="envio-codigoPostal" etiqueta="Código postal" error={errores.codigoPostal}>
            <input {...props('codigoPostal')} inputMode="numeric" autoComplete="postal-code"
              placeholder="10400" maxLength={5} />
          </Campo>
        </div>
        <div className="col-sm-7">
          <Campo id="envio-poblacion" etiqueta="Pueblo o ciudad" error={errores.poblacion}>
            <input {...props('poblacion')} autoComplete="address-level2" maxLength={60} />
          </Campo>
        </div>
      </div>

      {provincia?.nombre && (
        <p className="small mb-0">
          <i className="bi bi-geo-alt-fill text-success me-1" aria-hidden="true"></i>
          Provincia: <strong>{provincia.nombre}</strong>
        </p>
      )}
    </fieldset>
  );
}

export default FormularioEnvio;
