/**
 * home.js — Las partes vivas de la portada
 * ---------------------------------------------------------------------------
 *   1. El buscador del mural (ignora tildes y mayúsculas).
 *   2. «Te quedaste en…» → solo aparece si el maestro ya empezó una clase.
 *   3. El plan que ya empezó, con la clase que sigue.
 *
 * El mural, las situaciones y la clase de la semana ya vienen escritos en
 * index.html (los escribe `tools/sincronizar-portada.mjs`), así que se ven
 * aunque este archivo no cargue.
 *
 * El avance NO se guarda aparte: se lee el mismo `semillitas-class-<id>` que
 * escribe cada lección, igual que hace /series/.
 */

import { SERIES } from '/series-data.js?v=3';

const PARTES = ['story', 'bible', 'video', 'activity', 'quiz'];
const llano = (texto) => String(texto ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const clases = [...document.querySelectorAll('#mural a[data-id]')].map((enlace) => ({
  enlace,
  id: enlace.dataset.id,
  slug: enlace.dataset.slug,
  titulo: enlace.querySelector('b').textContent,
  busca: llano(`${enlace.textContent} ${enlace.dataset.busca}`),
}));
const porId = new Map(clases.map((clase) => [clase.id, clase]));
const porSlug = new Map(clases.map((clase) => [clase.slug, clase]));

/** Texto y enlaces sin pasar por innerHTML. */
function poner(destino, ...piezas) {
  destino.replaceChildren(...piezas.map((pieza) => {
    if (typeof pieza === 'string') return pieza;
    const enlace = document.createElement('a');
    enlace.href = pieza.href;
    enlace.textContent = pieza.texto;
    return enlace;
  }));
}

/* 1. Buscador ------------------------------------------------------------- */

const campo = document.getElementById('buscarHistoria');
const cuenta = document.getElementById('cuentaHistorias');

function buscar() {
  const palabras = llano(campo.value).split(/\s+/).filter(Boolean);
  let visibles = 0;
  for (const clase of clases) {
    const sale = palabras.every((palabra) => clase.busca.includes(palabra));
    clase.enlace.hidden = !sale;
    if (sale) visibles += 1;
  }
  document.querySelectorAll('#mural .testamento').forEach((grupo) => {
    grupo.hidden = !grupo.querySelector('a[data-id]:not([hidden])');
  });
  cuenta.textContent = !visibles
    ? 'No encontramos esa historia. Prueba con un personaje, como Noé o Ester.'
    : `${visibles} ${visibles === 1 ? 'historia' : 'historias'}${palabras.length ? '' : ', en el orden de la Biblia'}`;
}

if (campo && cuenta) {
  campo.addEventListener('input', buscar);
  buscar();
}

/* 2. «Te quedaste en…» ---------------------------------------------------- */

function avance(clase) {
  try {
    const guardado = JSON.parse(localStorage.getItem(`semillitas-class-${clase.id}`) || '{}');
    return {
      hechas: PARTES.filter((parte) => guardado.parts?.[parte]).length,
      completada: Boolean(guardado.completed),
      cuando: Number(guardado.updatedAt) || 0,
    };
  } catch {
    return { hechas: 0, completada: false, cuando: 0 };
  }
}

/** La clase que el maestro tocó por última vez. */
function ultimaClase() {
  try {
    const marca = JSON.parse(localStorage.getItem('semillitas-ultima-clase') || 'null');
    const clase = marca && porId.get(String(marca.id));
    if (clase) return clase;
  } catch { /* el navegador puede bloquear localStorage */ }
  // Respaldo: la empezada más reciente entre las que tienen avance guardado.
  return clases
    .map((clase) => ({ clase, ...avance(clase) }))
    .filter((estado) => estado.hechas || estado.completada)
    .sort((a, b) => b.cuando - a.cuando)[0]?.clase || null;
}

function pintarContinuar() {
  const zona = document.getElementById('homeResume');
  const ultima = zona && ultimaClase();
  if (!ultima) return;
  const estado = avance(ultima);
  if (estado.completada) {
    const siguiente = porId.get(String(Number(ultima.id) + 1)) || porId.get('0');
    poner(zona, `Ya diste ${ultima.titulo}. La siguiente es `, { href: `/lecciones/${siguiente.slug}/`, texto: siguiente.titulo }, '.');
  } else {
    poner(zona, 'Te quedaste en ', { href: `/lecciones/${ultima.slug}/`, texto: ultima.titulo }, ` (${estado.hechas} de ${PARTES.length} partes).`);
  }
  zona.hidden = false;
}

/* 3. El plan en marcha ---------------------------------------------------- */

function pintarPlan() {
  const zona = document.querySelector('#homePlan p');
  if (!zona) return;
  const enMarcha = SERIES.map((serie) => {
    const lecciones = serie.lessons.map((slug) => porSlug.get(slug)).filter(Boolean);
    const pendientes = lecciones.filter((clase) => !avance(clase).completada);
    return { serie, total: lecciones.length, hechas: lecciones.length - pendientes.length, siguiente: pendientes[0] };
  }).filter((plan) => plan.hechas && plan.siguiente)
    .sort((a, b) => b.hechas / b.total - a.hechas / a.total)[0];
  if (!enMarcha) return;
  const titulo = document.createElement('b');
  titulo.textContent = `Vas ${enMarcha.hechas} de ${enMarcha.total} en «${enMarcha.serie.title}»`;
  poner(zona, 'Sigue ', { href: `/lecciones/${enMarcha.siguiente.slug}/`, texto: enMarcha.siguiente.titulo }, ' o ', { href: '/series/', texto: 'mira todos los planes' });
  zona.prepend(titulo);
}

pintarContinuar();
pintarPlan();
