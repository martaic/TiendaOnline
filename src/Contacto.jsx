import useSeo from './hooks/useSeo';
import { seoDe } from './datosSeo';

import {
  TELEFONO,
  WHATSAPP,
  EMAIL,
  DIRECCION,
  LOCALIDAD,
  telefonoEnlace,
  enlaceWhatsapp,
} from './datosContacto';

// Los datos de contacto se cambian en src/datosContacto.js

function Contacto() {
  // Título y descripción para Google
  useSeo(seoDe('/contacto'));

  return (
    <div className="container py-5" style={{ maxWidth: '720px' }}>
      <h1 className="fw-bold text-success mb-3">Contacto</h1>
      <p className="lead text-muted mb-4">
        Si tienes cualquier duda, estaremos encantados de ayudarte.
      </p>

      <div className="card shadow-sm border-0 p-4">
        {/* WhatsApp (la forma preferida de contacto) */}
        {WHATSAPP && (
          <div className="d-flex align-items-start gap-3 mb-4">
            <i className="bi bi-whatsapp fs-4 text-success" aria-hidden="true"></i>
            <div>
              <h2 className="fs-6 fw-bold mb-1">WhatsApp</h2>
              <p className="small text-muted mb-2">Es la forma más rápida de hablar con nosotros.</p>
              <a
                href={enlaceWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success rounded-pill px-4"
              >
                <i className="bi bi-whatsapp me-2" aria-hidden="true"></i>
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Teléfono */}
        <div className="d-flex align-items-start gap-3 mb-4">
          <i className="bi bi-telephone-fill fs-4 text-success"></i>
          <div>
            <h2 className="fs-6 fw-bold mb-1">Teléfono</h2>
            <a href={`tel:${telefonoEnlace}`} className="text-decoration-none fs-5">
              {TELEFONO}
            </a>
          </div>
        </div>

        {/* Email (solo se muestra cuando exista) */}
        {EMAIL && (
          <div className="d-flex align-items-start gap-3 mb-4">
            <i className="bi bi-envelope-fill fs-4 text-success"></i>
            <div>
              <h2 className="fs-6 fw-bold mb-1">Email</h2>
              <a href={`mailto:${EMAIL}`} className="text-decoration-none">
                {EMAIL}
              </a>
            </div>
          </div>
        )}

        {/* Dirección */}
        <div className="d-flex align-items-start gap-3">
          <i className="bi bi-geo-alt-fill fs-4 text-success"></i>
          <div>
            <h2 className="fs-6 fw-bold mb-1">Dirección</h2>
            <address className="mb-1">
              {DIRECCION}
              <br />
              {LOCALIDAD}
            </address>
            <p className="small text-muted mb-0">
              Almacén de preparación de pedidos. No hay venta al público.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacto;