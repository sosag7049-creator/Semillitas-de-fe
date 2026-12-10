/**
 * series-page.js — Planes de enseñanza
 * ---------------------------------------------------------------------------
 * Arma /series/ a partir de `series-data.js` y del catálogo de lecciones.
 *
 * El avance NO se guarda aparte: se calcula leyendo el mismo progreso que ya
 * registra cada lección (`semillitas-class-<id>`). Así, si el maestro marcó
 * una clase como terminada, el plan lo refleja solo y no hay dos verdades
 * distintas sobre lo mismo.
 */

import { LESSONS } from '/lesson-data.js?v=17';
import { SERIES, SERIE_RECOMENDADA } from '/series-data.js?v=3';

const safe = (value) =>
  String(value).replace(/[&<>"']/g, (char) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

// /series/ también usa auth.js para el panel del maestro. Inicializa aquí
// el catálogo con la misma forma pública que usa /lecciones/ antes de que
// auth.js intente leerlo.
if (!window.Semillitas) {
  window.Semillitas = Object.freeze({
    lessons: Object.freeze(LESSONS.map((lesson, index) => Object.freeze({
      id: String(lesson.id),
      index,
      title: lesson.title,
      reference: lesson.reference,
      category: lesson.category,
      emoji: lesson.icon || '📖',
      objective: lesson.objective,
    }))),
    openLesson: (id) => {
      const lesson = LESSONS.find((item) => String(item.id) === String(id));
      if (lesson) window.location.href = `/lecciones/${lesson.slug}/`;
    },
  });
}

const porSlug = new Map(LESSONS.map((lesson) => [lesson.slug, lesson]));

/** ¿El maestro marcó esta lección como completada? */
function completada(lesson) {
  try {
    const guardado = JSON.parse(
      localStorage.getItem(`semillitas-class-${lesson.id}`) || '{}',
    );
    return Boolean(guardado.completed);
  } catch {
    return false;
  }
}

/** Resuelve los slugs de una serie a lecciones reales y calcula su avance. */
function prepararSerie(serie) {
  const lessons = serie.lessons
    .map((slug) => porSlug.get(slug))
    .filter(Boolean);
  const hechas = lessons.filter(completada).length;
  const siguiente = lessons.find((lesson) => !completada(lesson)) || null;
  return { ...serie, lessons, hechas, siguiente, total: lessons.length };
}

const series = SERIES.map(prepararSerie).filter((serie) => serie.total > 0);

/* --------------------------------------------------------------------------
 * «¿Qué enseño este domingo?»
 *
 * Se propone la serie empezada que esté más avanzada pero sin terminar; si no
 * hay ninguna empezada, la serie recomendada. Es una heurística sencilla y
 * predecible: el maestro siempre entiende por qué se le sugiere eso.
 * ----------------------------------------------------------------------- */
function proximaClase() {
  const empezadas = series
    .filter((serie) => serie.hechas > 0 && serie.hechas < serie.total)
    .sort((a, b) => b.hechas - a.hechas);
  const serie =
    empezadas[0] ||
    series.find((item) => item.id === SERIE_RECOMENDADA) ||
    series[0];
  return serie && serie.siguiente ? { serie, lesson: serie.siguiente } : null;
}

/** Fecha del próximo domingo, en texto legible. */
function proximoDomingo() {
  const hoy = new Date();
  const faltan = (7 - hoy.getDay()) % 7; // 0 = hoy es domingo
  const fecha = new Date(hoy);
  fecha.setDate(hoy.getDate() + faltan);
  const texto = fecha.toLocaleDateString('es-GT', {
    day: 'numeric',
    month: 'long',
  });
  return faltan === 0 ? `hoy, ${texto}` : `el domingo ${texto}`;
}

const ICO_BOOK = '<svg class="ui-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 1.5v-16Z"/></svg>';
const ICO_PRINT = '<svg class="ui-ico" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="5" rx="1"/><rect x="4" y="8" width="16" height="9" rx="2"/><rect x="7" y="14" width="10" height="7" rx="1"/></svg>';
const ICO_ROUTE = '<svg class="ui-ico" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.5"/></svg>';
const ICO_CHECK = '<svg class="ui-ico" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/></svg>';

function pintarProxima() {
  const caja = document.getElementById('next');
  const dato = proximaClase();
  if (!caja) return;

  if (!dato) {
    caja.innerHTML = `
      <div class="next-emoji">${ICO_CHECK}</div>
      <div>
        <span class="label">¿Qué enseño este domingo?</span>
        <h2>Terminaste todos los planes</h2>
        <p class="meta">Puedes repetir una serie con un grupo nuevo o revisar el catálogo completo.</p>
      </div>
      <a class="next-go" href="/lecciones/">Ver las 39 clases</a>`;
    return;
  }

  const { serie, lesson } = dato;
  const semana = serie.lessons.indexOf(lesson) + 1;
  caja.innerHTML = `
    <div class="next-emoji">${ICO_ROUTE}</div>
    <div>
      <span class="label">¿Qué enseño ${safe(proximoDomingo())}?</span>
      <h2>${safe(lesson.title)}</h2>
      <p class="meta">Semana ${semana} de ${serie.total} · <b>${safe(serie.title)}</b> · ${ICO_BOOK} ${safe(lesson.reference)}</p>
    </div>
    <a class="next-go" href="/lecciones/${safe(lesson.slug)}/">Abrir la clase →</a>`;
}

function pintarSeries() {
  const grid = document.getElementById('seriesGrid');
  if (!grid) return;

  grid.innerHTML = series
    .map((serie) => {
      const pct = serie.total ? Math.round((serie.hechas / serie.total) * 100) : 0;
      const terminada = serie.hechas === serie.total;
      const destino = serie.siguiente || serie.lessons[0];

      const semanas = serie.lessons
        .map((lesson, i) => {
          const hecha = completada(lesson);
          return `<li class="week${hecha ? ' is-done' : ''}">
            <span class="week-no">${hecha ? '✓' : String(i + 1).padStart(2, '0')}</span>
            <span class="week-title">
              <a href="/lecciones/${safe(lesson.slug)}/">${safe(lesson.title)}</a>
              <span class="week-ref">${ICO_BOOK} ${safe(lesson.reference)}</span>
            </span>
            <a class="week-print" href="/printables.html?leccion=${safe(lesson.id)}">${ICO_PRINT} Imprimir</a>
          </li>`;
        })
        .join('');

      return `<article class="serie-card tono-${safe(serie.tone)}">
        <div class="serie-top">
          <span class="serie-emoji" aria-hidden="true">${ICO_ROUTE}</span>
          <div>
            <h2>${safe(serie.title)}</h2>
            <p class="serie-tagline">${safe(serie.tagline)}</p>
          </div>
        </div>
        <div class="serie-body">
          <div class="serie-badges">
            <span class="badge weeks">${serie.total} semanas</span>
            <span class="badge">${safe(serie.audience)}</span>
            ${terminada ? '<span class="badge done">✓ Completada</span>' : ''}
          </div>
          <p>${safe(serie.description)}</p>
          <p class="serie-verse">${safe(serie.keyVerse)}</p>
          <div class="progress" role="img" aria-label="Avance: ${serie.hechas} de ${serie.total} clases">
            <i style="width:${pct}%"></i>
          </div>
          <p class="progress-text">${serie.hechas} de ${serie.total} clases completadas</p>
          <div class="serie-actions">
            <button class="serie-toggle" type="button"
                    aria-expanded="false" aria-controls="weeks-${safe(serie.id)}">
              Ver el plan
            </button>
            <a class="serie-start" href="/lecciones/${safe(destino.slug)}/">
              ${serie.hechas ? 'Continuar' : 'Empezar'} →
            </a>
          </div>
          <ol class="weeks" id="weeks-${safe(serie.id)}" hidden>${semanas}</ol>
        </div>
      </article>`;
    })
    .join('');
}

/* Un solo escuchador para toda la rejilla, en vez de uno por tarjeta. */
document.getElementById('seriesGrid')?.addEventListener('click', (event) => {
  const boton = event.target.closest('.serie-toggle');
  if (!boton) return;
  const lista = document.getElementById(boton.getAttribute('aria-controls'));
  if (!lista) return;
  const abierto = boton.getAttribute('aria-expanded') === 'true';
  boton.setAttribute('aria-expanded', String(!abierto));
  boton.textContent = abierto ? 'Ver el plan' : 'Ocultar el plan';
  lista.hidden = abierto;
});

pintarSeries();
pintarProxima();

const total = series.reduce((suma, serie) => suma + serie.total, 0);
const linea = document.getElementById('seriesIntro');
if (linea) {
  linea.textContent = `${series.length} planes · ${total} clases programadas · las mismas 39 lecciones, ordenadas de distintas formas`;
}

await import('/auth.js?v=18');
