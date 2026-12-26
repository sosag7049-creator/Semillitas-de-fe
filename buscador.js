/**
 * buscador.js — Cómo busca clases el sitio (portada y /lecciones/)
 * Ignora tildes y mayúsculas, y acepta varias palabras en cualquier orden.
 */
export const llano = (texto) => String(texto ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function coincide(texto, consulta) {
  const donde = llano(texto);
  return llano(consulta).split(/\s+/).filter(Boolean).every((palabra) => donde.includes(palabra));
}
