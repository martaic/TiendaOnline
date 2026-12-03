// ================= DATOS DE CONTACTO =================
// Se usan en la página de Contacto, en Preguntas frecuentes y en el botón flotante de WhatsApp.
// Si cambia algún dato, cámbialo SOLO aquí.

export const TELEFONO = '633 683 722';
export const WHATSAPP = '34633683722'; // con prefijo de España (34) y sin espacios. '' para ocultar WhatsApp
export const EMAIL = 'elpuestodeladieta@gmail.com'; // '' para ocultarlo
export const DIRECCION = 'Calle Bobadilla, 2';
export const LOCALIDAD = 'Jaraíz de la Vera (Cáceres)';

// Mensaje que aparece ya escrito al abrir WhatsApp (el cliente puede cambiarlo antes de enviarlo)
export const MENSAJE_WHATSAPP = 'Hola, tengo una duda sobre vuestros productos.';

export const telefonoEnlace = `+34${TELEFONO.replace(/\s/g, '')}`;

// Enlace que abre WhatsApp (app en el móvil, WhatsApp Web en el ordenador) con el mensaje escrito
export function enlaceWhatsapp(mensaje = MENSAJE_WHATSAPP) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
