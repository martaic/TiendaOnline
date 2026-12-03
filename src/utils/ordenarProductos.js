// ================= ORDENAR PRODUCTOS =================
// Opciones del desplegable "Ordenar por" y la función que ordena la lista.
// "Recomendados" respeta el orden que tienen los productos en la colección de Shopify.

export const OPCIONES_ORDEN = [
  { valor: 'az', texto: 'Nombre: de la A a la Z' },
  { valor: 'za', texto: 'Nombre: de la Z a la A' },
  { valor: 'recomendados', texto: 'Recomendados' },
];

// Orden con el que se abre cada categoría
export const ORDEN_POR_DEFECTO = 'az';

const comparar = new Intl.Collator('es', { sensitivity: 'base', numeric: true }).compare;

// Devuelve una copia de la lista ordenada (no cambia la original)
export function ordenarProductos(lista, orden) {
  if (orden === 'az') return [...lista].sort((a, b) => comparar(a.nombre || '', b.nombre || ''));
  if (orden === 'za') return [...lista].sort((a, b) => comparar(b.nombre || '', a.nombre || ''));
  return lista;
}
