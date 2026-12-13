// ================= DIRECCIÓN DE ENVÍO =================
// Comprueba la dirección que el cliente escribe en el carrito antes de pagar
// y saca la provincia a partir del código postal.

// Provincias de la península según los dos primeros números del código postal.
// "codigo" es el que usa Shopify para cada provincia.
const PROVINCIAS = {
  '01': ['Álava', 'VI'], '02': ['Albacete', 'AB'], '03': ['Alicante', 'A'], '04': ['Almería', 'AL'],
  '05': ['Ávila', 'AV'], '06': ['Badajoz', 'BA'], '08': ['Barcelona', 'B'], '09': ['Burgos', 'BU'],
  '10': ['Cáceres', 'CC'], '11': ['Cádiz', 'CA'], '12': ['Castellón', 'CS'], '13': ['Ciudad Real', 'CR'],
  '14': ['Córdoba', 'CO'], '15': ['A Coruña', 'C'], '16': ['Cuenca', 'CU'], '17': ['Girona', 'GI'],
  '18': ['Granada', 'GR'], '19': ['Guadalajara', 'GU'], '20': ['Gipuzkoa', 'SS'], '21': ['Huelva', 'H'],
  '22': ['Huesca', 'HU'], '23': ['Jaén', 'J'], '24': ['León', 'LE'], '25': ['Lleida', 'L'],
  '26': ['La Rioja', 'LO'], '27': ['Lugo', 'LU'], '28': ['Madrid', 'M'], '29': ['Málaga', 'MA'],
  '30': ['Murcia', 'MU'], '31': ['Navarra', 'NA'], '32': ['Ourense', 'OR'], '33': ['Asturias', 'O'],
  '34': ['Palencia', 'P'], '36': ['Pontevedra', 'PO'], '37': ['Salamanca', 'SA'], '39': ['Cantabria', 'S'],
  '40': ['Segovia', 'SG'], '41': ['Sevilla', 'SE'], '42': ['Soria', 'SO'], '43': ['Tarragona', 'T'],
  '44': ['Teruel', 'TE'], '45': ['Toledo', 'TO'], '46': ['Valencia', 'V'], '47': ['Valladolid', 'VA'],
  '48': ['Bizkaia', 'BI'], '49': ['Zamora', 'ZA'], '50': ['Zaragoza', 'Z'],
};

// Zonas a las que no enviamos (07 Baleares, 35 Las Palmas, 38 Tenerife, 51 Ceuta, 52 Melilla)
const SIN_ENVIO = ['07', '35', '38', '51', '52'];

export const DIRECCION_VACIA = {
  nombre: '',
  apellidos: '',
  telefono: '',
  calle: '',
  numero: '',
  sinNumero: false,
  piso: '',
  codigoPostal: '',
  poblacion: '',
};

export function provinciaDeCP(cp) {
  const limpio = String(cp || '').trim();
  if (!/^\d{5}$/.test(limpio)) return null;
  const prefijo = limpio.slice(0, 2);
  if (SIN_ENVIO.includes(prefijo)) return { sinEnvio: true };
  const p = PROVINCIAS[prefijo];
  return p ? { nombre: p[0], codigo: p[1] } : null;
}

const soloNumeros = (t) => String(t || '').replace(/\D/g, '');

// Devuelve { campo: 'mensaje de error' } con los campos que faltan o están mal.
// Si no hay errores, devuelve un objeto vacío.
export function validarDireccion(d) {
  const errores = {};
  if (d.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre.';
  if (d.apellidos.trim().length < 2) errores.apellidos = 'Escribe tus apellidos.';

  let tel = soloNumeros(d.telefono);
  if (tel.length === 11 && tel.startsWith('34')) tel = tel.slice(2);
  if (!/^[6789]\d{8}$/.test(tel)) {
    errores.telefono = 'Escribe un teléfono de 9 cifras. El repartidor te llamará si no encuentra la dirección.';
  }

  if (d.calle.trim().length < 3) errores.calle = 'Escribe la calle, avenida o plaza.';
  if (!d.sinNumero && !d.numero.trim()) {
    errores.numero = 'Escribe el número del portal (o marca "Sin número").';
  }

  const prov = provinciaDeCP(d.codigoPostal);
  if (!/^\d{5}$/.test(d.codigoPostal.trim())) {
    errores.codigoPostal = 'El código postal tiene 5 números (por ejemplo, 10400).';
  } else if (prov?.sinEnvio) {
    errores.codigoPostal = 'Lo sentimos: de momento no enviamos a Baleares, Canarias, Ceuta ni Melilla.';
  } else if (!prov) {
    errores.codigoPostal = 'Este código postal no es correcto. Revísalo.';
  }

  if (d.poblacion.trim().length < 2) errores.poblacion = 'Escribe tu pueblo o ciudad.';
  return errores;
}

// Convierte el formulario en la dirección que entiende Shopify
export function direccionParaShopify(d) {
  let tel = soloNumeros(d.telefono);
  if (tel.length === 11 && tel.startsWith('34')) tel = tel.slice(2);
  const prov = provinciaDeCP(d.codigoPostal);
  return {
    firstName: d.nombre.trim(),
    lastName: d.apellidos.trim(),
    phone: `+34${tel}`,
    address1: `${d.calle.trim()}, ${d.sinNumero ? 's/n' : d.numero.trim()}`,
    address2: d.piso.trim(),
    zip: d.codigoPostal.trim(),
    city: d.poblacion.trim(),
    provinceCode: prov?.codigo || '',
    countryCode: 'ES',
  };
}
