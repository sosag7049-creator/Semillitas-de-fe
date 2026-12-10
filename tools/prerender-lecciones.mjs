#!/usr/bin/env node
/**
 * prerender-lecciones.mjs
 * ---------------------------------------------------------------------------
 * Inyecta HTML semántico estático dentro de las 39 páginas de lección
 * (`/lecciones/<slug>/index.html`), el catálogo (`/lecciones/index.html`) y
 * los planes (`/series/index.html`).
 *
 *     node tools/prerender-lecciones.mjs
 *
 * ¿Por qué?
 *   Sin esto, los buscadores y el revisor automático de Google AdSense ven un
 *   `<div id="lessonApp"></div>` vacío antes de ejecutar JavaScript. Al
 *   pre-renderizar el contenido real de cada clase:
 *     - Googlebot y AdSense leen toda la lección de inmediato (SEO y calidad).
 *     - Si un visitante tiene JavaScript lento o desactivado, igualmente puede
 *       leer la clase completa.
 *     - Cuando `lesson-page.js`, `lessons-page.js` y `series-page.js` cargan
 *       en el navegador, reemplazan el contenedor con la versión interactiva.
 *
 * Es idempotente: puede ejecutarse de nuevo cada vez que cambie una lección.
 */
import {
  readFileSync,
  readdirSync,
  writeFileSync,
  existsSync,
  mkdtempSync,
  rmSync,
} from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MARCA_INICIO = '<!-- prerender:inicio -->';
const MARCA_FIN = '<!-- prerender:fin -->';

const esc = (valor) =>
  String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

async function cargarCatalogo() {
  const temporal = mkdtempSync(join(tmpdir(), 'semillitas-prerender-'));
  for (const archivo of readdirSync(RAIZ).filter((nombre) => nombre.endsWith('.js'))) {
    writeFileSync(
      join(temporal, archivo),
      readFileSync(join(RAIZ, archivo), 'utf8')
        .replace(/from\s+(['"])\/(?!\/)/g, 'from $1./')
        .replace(/import\(\s*(['"])\/(?!\/)/g, 'import($1./'),
    );
  }
  try {
    return await import(pathToFileURL(join(temporal, 'lesson-data.js')).href);
  } finally {
    rmSync(temporal, { recursive: true, force: true });
  }
}

const { LESSONS } = await cargarCatalogo();
const { SERIES } = await import(pathToFileURL(join(RAIZ, 'series-data.js')).href);
const porSlug = new Map(LESSONS.map((l) => [l.slug, l]));

function renderLeccionHtml(lesson, indice) {
  const anterior = LESSONS[(indice - 1 + LESSONS.length) % LESSONS.length];
  const siguiente = LESSONS[(indice + 1) % LESSONS.length];

  const historiaHtml = (lesson.story || [])
    .map(
      ([subtitulo, parrafo]) =>
        `<article><h3>${esc(subtitulo)}</h3><p>${esc(parrafo)}</p></article>`,
    )
    .join('');

  const ideasHtml = (lesson.takeaways || [])
    .map((item) => `<li>${esc(String(item).replace(/^[\p{Emoji}\uFE0F\u200D]+\s*/u, ''))}</li>`)
    .join('');

  const preguntasHtml = (lesson.questions || [])
    .map((q) => `<li>${esc(q)}</li>`)
    .join('');

  const pasosHtml = (lesson.activity?.steps || [])
    .map((paso) => `<li>${esc(paso)}</li>`)
    .join('');

  const manualidadHtml = lesson.craft
    ? `<section><h2>Manualidad sugerida</h2><p>${esc(lesson.craft)}</p></section>`
    : '';

  const aplicacionHtml = lesson.application
    ? `<section><h2>Aplicación semanal</h2><p>${esc(lesson.application)}</p></section>`
    : '';

  const versiculoHtml = lesson.memory?.text
    ? `<section><h2>Versículo para memorizar</h2><blockquote><p>«${esc(lesson.memory.text)}»</p><footer>— ${esc(lesson.memory.reference)} (${esc(lesson.bibleVersion || 'Reina-Valera 1960')})</footer></blockquote></section>`
    : '';

  return [
    MARCA_INICIO,
    `<header class="lesson-header"><nav class="wrap lesson-nav"><a class="brand" href="/">Semillitas de Fe</a><div class="nav-links"><a href="/lecciones/">Lecciones</a><a href="/series/">Planes</a><a href="/juegos/">Juegos</a><a href="/maestros/">Guía del maestro</a></div></nav></header>`,
    `<main class="wrap lesson-static">`,
    `<section class="lesson-hero">`,
    `<p class="lesson-meta">${esc(lesson.category)} · ${esc(lesson.reference)} · ${esc(lesson.age || '3 a 10 años')} · ${esc(lesson.duration || '60 minutos')} · ${esc(lesson.bibleVersion || 'Reina-Valera 1960')}</p>`,
    `<h1>${esc(lesson.title)}</h1>`,
    lesson.objective ? `<p class="lesson-lead"><strong>Verdad central:</strong> ${esc(lesson.objective)}</p>` : '',
    `</section>`,
    historiaHtml ? `<section><h2>Historia bíblica</h2>${historiaHtml}</section>` : '',
    versiculoHtml,
    ideasHtml ? `<section><h2>Enseñanzas clave</h2><ul>${ideasHtml}</ul></section>` : '',
    preguntasHtml ? `<section><h2>Preguntas para conversar</h2><ol>${preguntasHtml}</ol></section>` : '',
    pasosHtml
      ? `<section><h2>Dinámica: ${esc(lesson.activity.title)}</h2><ol>${pasosHtml}</ol></section>`
      : '',
    manualidadHtml,
    aplicacionHtml,
    lesson.prayer ? `<section><h2>Oración sugerida</h2><p>${esc(lesson.prayer)}</p></section>` : '',
    `<nav class="lesson-pagination" aria-label="Navegación entre lecciones">`,
    `<a href="/lecciones/${esc(anterior.slug)}/">← ${esc(anterior.title)}</a>`,
    `<a href="${esc(lesson.printable || '/printables.html')}">Material imprimible</a>`,
    `<a href="/lecciones/${esc(siguiente.slug)}/">${esc(siguiente.title)} →</a>`,
    `</nav>`,
    `</main>`,
    `<footer class="lesson-footer"><div class="wrap"><p>Semillitas de Fe · Material bíblico gratuito basado en la Reina-Valera 1960 · Creado por Gerardo Sosa</p><nav class="legal-links"><a href="/">Inicio</a><a href="/lecciones/">Clases</a><a href="/acerca.html">Acerca de</a><a href="/privacidad.html">Privacidad</a><a href="/terminos.html">Términos</a><a href="/contacto.html">Contacto</a></nav></div></footer>`,
    MARCA_FIN,
  ].join('');
}

function reemplazarContenedor(html, patronVacio, contenido) {
  const patronMarcado = new RegExp(
    `${MARCA_INICIO}[\\s\\S]*?${MARCA_FIN}`,
  );
  if (patronMarcado.test(html)) {
    return html.replace(patronMarcado, contenido);
  }
  return html.replace(patronVacio, `$1${contenido}$2`);
}

let actualizadas = 0;
for (const [indice, lesson] of LESSONS.entries()) {
  const ruta = join(RAIZ, 'lecciones', lesson.slug, 'index.html');
  if (!existsSync(ruta)) continue;
  const original = readFileSync(ruta, 'utf8');
  const bloque = renderLeccionHtml(lesson, indice);
  const nuevo = reemplazarContenedor(
    original,
    /(<div id="lessonApp"[^>]*>)(<\/div>)/,
    bloque,
  );
  if (nuevo !== original) {
    writeFileSync(ruta, nuevo);
    actualizadas += 1;
  }
}

/* Catálogo /lecciones/index.html ---------------------------------------- */
const rutaCatalogo = join(RAIZ, 'lecciones', 'index.html');
const catalogoHtml = readFileSync(rutaCatalogo, 'utf8');
const tarjetasCatalogo = [
  MARCA_INICIO,
  ...LESSONS.map(
    (l) =>
      `<article class="lesson-card"><a href="/lecciones/${esc(l.slug)}/"><h2>${esc(l.title)}</h2><p>${esc(l.reference)} · ${esc(l.category)}</p><p>${esc(l.objective)}</p></a></article>`,
  ),
  MARCA_FIN,
].join('');
const nuevoCatalogo = reemplazarContenedor(
  catalogoHtml,
  /(<div class="lesson-grid" id="grid">)(<\/div>)/,
  tarjetasCatalogo,
);
if (nuevoCatalogo !== catalogoHtml) writeFileSync(rutaCatalogo, nuevoCatalogo);

/* Planes /series/index.html --------------------------------------------- */
const rutaSeries = join(RAIZ, 'series', 'index.html');
const seriesHtml = readFileSync(rutaSeries, 'utf8');
const tarjetasSeries = [
  MARCA_INICIO,
  ...SERIES.map((serie) => {
    const lista = (serie.lessons || [])
      .map((slug) => porSlug.get(slug))
      .filter(Boolean)
      .map(
        (l) => `<li><a href="/lecciones/${esc(l.slug)}/">${esc(l.title)}</a> (${esc(l.reference)})</li>`,
      )
      .join('');
    return `<article class="series-card"><h2>${esc(serie.title)}</h2><p>${esc(serie.description)}</p><p><strong>Versículo clave:</strong> ${esc(serie.keyVerse)}</p><ol>${lista}</ol></article>`;
  }),
  MARCA_FIN,
].join('');
const nuevoSeries = reemplazarContenedor(
  seriesHtml,
  /(<div class="series-grid" id="seriesGrid">)(<\/div>)/,
  tarjetasSeries,
);
if (nuevoSeries !== seriesHtml) writeFileSync(rutaSeries, nuevoSeries);

console.log(
  `✅ Pre-renderizado completo: ${actualizadas} lecciones actualizadas (+ catálogo y ${SERIES.length} planes).`,
);
