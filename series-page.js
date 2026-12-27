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

import { LESSONS } from '/lesson-data.js?v=18';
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


/** Dibujo de portada de una clase, a tamaño de miniatura. */
const dibujo = (lesson) =>
  lesson.coverImage
    ? `<img src="${safe(lesson.coverImage.replace(/\.webp$/, '-800.webp'))}" alt="" width="300" height="200" loading="lazy" decoding="async">`
    : '';

function pintarProxima() {
  const caja = document.getElementById('next');
  const dato = proximaClase();
  if (!caja) return;

  if (!dato) {
    caja.classList.add('sin-dibujo');
    caja.innerHTML = `<div>
        <h2>Terminaste todos los planes</h2>
        <p>Puedes repetir uno con un grupo nuevo o elegir clases sueltas.</p>
        <p class="fila"><a class="boton" href="/lecciones/">Ver las 39 clases</a></p>
      </div>`;
    return;
  }

  const { serie, lesson } = dato;
  const semana = serie.lessons.indexOf(lesson) + 1;
  caja.classList.toggle('sin-dibujo', !lesson.coverImage);
  caja.innerHTML = `${dibujo(lesson)}
    <div>
      <p>Para ${safe(proximoDomingo())}:</p>
      <h2>${safe(lesson.title)}</h2>
      <p>${safe(lesson.reference)}. Es la semana ${semana} de ${serie.total} de «${safe(serie.title)}».</p>
      <p class="fila"><a class="boton" href="/lecciones/${safe(lesson.slug)}/">Abrir la clase</a></p>
    </div>`;
}

function pintarSeries() {
  const grid = document.getElementById('seriesGrid');
  if (!grid) return;

  grid.innerHTML = series
    .map((serie) => {
      const pct = Math.round((serie.hechas / serie.total) * 100);
      const destino = serie.siguiente || serie.lessons[0];

      const semanas = serie.lessons
        .map((lesson, i) => {
          const hecha = completada(lesson);
          return `<li class="week${hecha ? ' is-done' : ''}">
            <span class="week-no">${hecha ? '<span aria-hidden="true">✓</span><span class="visually-hidden">Hecha</span>' : i + 1}</span>
            <span class="week-title">
              <a href="/lecciones/${safe(lesson.slug)}/">${safe(lesson.title)}</a>
              <span class="week-ref">${safe(lesson.reference)}</span>
            </span>
            <a class="week-print" href="/printables.html?leccion=${safe(lesson.id)}" aria-label="Imprimir ${safe(lesson.title)}">Imprimir</a>
          </li>`;
        })
        .join('');

      // La barra de avance solo aparece cuando ya hay algo que mostrar.
      const avance = serie.hechas
        ? `<div class="progress" role="img" aria-label="Avance: ${serie.hechas} de ${serie.total} clases"><i style="width:${pct}%"></i></div>
          <p>${serie.hechas === serie.total ? 'Plan terminado.' : `Llevas ${serie.hechas} de ${serie.total} clases.`}</p>`
        : '';

      return `<article class="serie">
          <div class="serie-dibujos" aria-hidden="true">${serie.lessons.slice(0, 4).map(dibujo).join('')}</div>
          <h2>${safe(serie.title)}</h2>
          <p class="serie-duracion">${serie.total} semanas, ${safe(serie.audience)}</p>
          <p>${safe(serie.description)}</p>
          ${avance}
          <p class="fila">
            <a class="boton" href="/lecciones/${safe(destino.slug)}/" aria-label="${serie.hechas ? 'Continuar' : 'Empezar'}: ${safe(serie.title)}">${serie.hechas ? 'Continuar' : 'Empezar'}</a>
            <button class="suelto serie-toggle" type="button"
                    aria-expanded="false" aria-controls="weeks-${safe(serie.id)}">Ver las semanas</button>
          </p>
          <ol class="weeks" id="weeks-${safe(serie.id)}" hidden>${semanas}</ol>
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
  boton.textContent = abierto ? 'Ver las semanas' : 'Ocultar las semanas';
  lista.hidden = abierto;
});

pintarSeries();
pintarProxima();

await import('/auth.js?v=21');
