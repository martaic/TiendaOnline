import { WHATSAPP, enlaceWhatsapp } from '../datosContacto';

// ================= BOTÓN FLOTANTE DE WHATSAPP =================
// Sale abajo a la derecha en todas las páginas. Abre WhatsApp con un mensaje ya escrito.
// Para quitarlo, deja WHATSAPP vacío en datosContacto.js.
function BotonWhatsapp() {
  if (!WHATSAPP) return null;

  return (
    <a
      href={enlaceWhatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      className="boton-whatsapp"
      aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
      title="Escríbenos por WhatsApp"
    >
      <i className="bi bi-whatsapp" aria-hidden="true"></i>
    </a>
  );
}

export default BotonWhatsapp;
