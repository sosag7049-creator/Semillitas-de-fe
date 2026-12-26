#!/usr/bin/env node
/**
 * Pruebas automáticas de la portada (index.html).
 *
 *   1) node tools/servidor-local.mjs        (en una terminal)
 *   2) npm install jsdom                    (solo la primera vez)
 *      node tools/probar-portada.mjs        (en otra terminal)
 *
 * Simula un navegador y comprueba que la portada corta siga funcionando:
 * la clase de la semana, el mural y su buscador, «Te quedaste en…», el plan en
 * marcha, el botón flotante único y la ventana de lección.
 *
 * Conviene ejecutarlo después de agregar o editar lecciones.
 *
 * NOTA: jsdom no ejecuta <script type="module">, así que `home.js` se carga a
 * mano sobre el mismo documento (igual que haría el navegador), copiando los
 * módulos a una carpeta temporal con las rutas en relativo.
 */
import jsdom from 'jsdom';
import { readFileSync, writeFileSync, mkdtempSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { statSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';

const { JSDOM, VirtualConsole, ResourceLoader, requestInterceptor } = jsdom;
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'http://127.0.0.1:8000';
const errores = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { const m = String(e.message || e); if (!/Not implemented|Could not parse CSS|Could not load style: .*fonts\.googleapis\.com/.test(m)) errores.push(m); });
vc.on('error', (...a) => errores.push(a.join(' ')));

// Solo se descarga lo del propio sitio: las tipografías de Google u otros
// recursos externos dejarían la prueba colgada en una máquina sin internet.
// (jsdom 27 y posteriores usan interceptores; las versiones anteriores, ResourceLoader.)
function soloDelSitio() {
  if (typeof requestInterceptor === 'function') {
    return { interceptors: [requestInterceptor(peticion =>
      peticion.url.startsWith(BASE) ? undefined : new Response('', { status: 200, headers: { 'content-type': 'text/css' } }))] };
  }
  if (typeof ResourceLoader === 'function') {
    return new (class extends ResourceLoader {
      fetch(url, opciones) { return url.startsWith(BASE) ? super.fetch(url, opciones) : null; }
    })();
  }
  return 'usable';
}

// Red de seguridad: si algo se queda esperando, la prueba falla en vez de
// quedarse colgada para siempre.
const reloj = setTimeout(() => {
  console.log('\n❌ la prueba tardó más de 90 segundos; algo se quedó esperando');
  process.exit(1);
}, 90000);
reloj.unref?.();

// jsdom no implementa matchMedia y los scripts del sitio lo usan para detectar
// "prefiere menos movimiento" o si la app ya está instalada. Se añade antes de
// que se ejecute cualquier script de la página.
function prepararVentana(w) {
  if (typeof w.matchMedia !== 'function') {
    w.matchMedia = (consulta) => ({
      matches: false, media: String(consulta), onchange: null,
      addListener() {}, removeListener() {},
      addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
    });
  }
  // jsdom no incluye Canvas 2D. Este stub permite ejecutar y probar el bucle
  // de dibujo sin necesitar un navegador gráfico ni un paquete nativo.
  let cuadrosCanvas = 0;
  const gradiente = { addColorStop() {} };
  const contexto = {
    clearRect() { cuadrosCanvas++; }, setTransform() {},
    createLinearGradient() { return gradiente; },
    createRadialGradient() { return gradiente; },
    save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {}, closePath() {},
    fill() {}, fillRect() {}, translate() {}, scale() {}, arc() {}, ellipse() {},
  };
  w.CanvasRenderingContext2D = class CanvasRenderingContext2D {};
  w.HTMLCanvasElement.prototype.getContext = () => contexto;
  Object.defineProperty(w, '__heroCanvasFrameCount', { configurable: true, value: () => cuadrosCanvas });

  // jsdom anuncia navigator.serviceWorker pero register() no devuelve promesa.
  try {
    Object.defineProperty(w.navigator, 'serviceWorker', {
      configurable: true,
      value: { register: () => Promise.resolve({ scope: '/' }), addEventListener() {} },
    });
  } catch { /* si no se puede redefinir, se ignora */ }
}

const dom = await JSDOM.fromURL(BASE + '/', {
  runScripts: 'dangerously',
  resources: soloDelSitio(),
  pretendToBeVisual: true,
  virtualConsole: vc,
  beforeParse: prepararVentana,
});
const { window } = dom;
// jsdom no implementa <dialog>; lo suplimos para poder probar la ventana de lección.
window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
window.HTMLDialogElement.prototype.close = function () { this.open = false; };
await new Promise(r => window.addEventListener('load', r, { once: true }));
await new Promise(r => setTimeout(r, 1500));
const d = window.document;
let fallos = 0;
const prueba = (n, c, extra = '') => { if (!c) fallos++; console.log(`${c ? '✅' : '❌'} ${n}${extra ? ' — ' + extra : ''}`); };

/* --------------------------------------------------------------------------
 * El catálogo que comparten la cuenta y el panel del maestro
 * ----------------------------------------------------------------------- */
const cat = window.Semillitas?.lessons;
/* El número esperado se cuenta en /lecciones/, no se escribe a mano: así la
 * prueba sigue sirviendo cuando el catálogo crece (pasó de 31 a 39 clases). */
const publicadas = readdirSync(join(RAIZ, 'lecciones')).filter(nombre => {
  const carpeta = join(RAIZ, 'lecciones', nombre);
  return existsSync(join(carpeta, 'index.html')) && statSync(carpeta).isDirectory();
}).length;
prueba(`catálogo global con ${publicadas} lecciones`, cat?.length === publicadas, `${cat?.length}`);
prueba(`los ${publicadas} títulos son únicos`, new Set(cat.map(l => l.title)).size === publicadas);
prueba('todas tienen emoji y pasaje', cat.every(l => l.emoji && l.reference));
prueba('el catálogo interno se renderiza', d.querySelectorAll('#grid .card').length === publicadas, `${d.querySelectorAll('#grid .card').length} tarjetas`);

/* --------------------------------------------------------------------------
 * La portada ya no es un folleto largo
 * ----------------------------------------------------------------------- */
const fuera = ['#rouletteTheme', '#videosGrid', '#metodo', '#canales', '#recursos', '#agendaMaestro'];
prueba('ya no lleva ruleta, videoteca, método, canales ni recursos',
  fuera.every(sel => !d.querySelector(sel)),
  fuera.filter(sel => d.querySelector(sel)).join(' ') || 'portada limpia');
prueba('las siete secciones de la portada están en orden',
  [...d.querySelectorAll('main > section')].map(sec => sec.id).join(' ') === 'inicio preparar historias situaciones herramientas proteccion autor');

/* --------------------------------------------------------------------------
 * La clase de la semana (la pinta un script dentro de index.html)
 * ----------------------------------------------------------------------- */
const { ROTACION_SEMANAL, MATERIALES, CASOS, semanaActual } = await import(pathToFileURL(join(RAIZ, 'home-destacadas.js')).href);
const slugSemana = ROTACION_SEMANAL[semanaActual() % ROTACION_SEMANAL.length];
prueba('la portada enseña la clase que toca esta semana',
  d.getElementById('semanaAbrir').getAttribute('href') === `/lecciones/${slugSemana}/`
  && d.getElementById('semanaArte').getAttribute('src') === `/images/lessons/${slugSemana}.svg`, slugSemana);
prueba('dice el título, el pasaje y la duración',
  Boolean(d.getElementById('semanaClase').textContent && d.getElementById('semanaPasaje').textContent)
  && /minutos/.test(d.getElementById('semanaDuracion').textContent));
prueba('los materiales se pueden marcar',
  d.querySelectorAll('#semanaMateriales input[type="checkbox"]').length === MATERIALES[slugSemana].length + 1);
prueba('trae las partes de la historia, el juego y el versículo',
  d.querySelectorAll('#semanaPartes li').length > 0
  && ['semanaJuego', 'semanaVerso', 'semanaCita'].every(id => d.getElementById(id).textContent.length > 2));

/* --------------------------------------------------------------------------
 * Mural, situaciones y accesos
 * ----------------------------------------------------------------------- */
const mural = [...d.querySelectorAll('#mural a[data-id]')];
prueba(`el mural lleva las ${publicadas} historias`, mural.length === publicadas, `${mural.length}`);
prueba('cada historia del mural coincide con el catálogo',
  mural.every(a => cat[Number(a.dataset.id)]?.title === a.querySelector('b').textContent));
prueba('cada situación del grupo lleva a una clase', d.querySelectorAll('.casos a').length === CASOS.length);
prueba('la portada lleva a lecciones, planes, juegos, imprimibles y guía',
  ['/lecciones/', '/series/', '/juegos/', '/printables.html', '/maestros/']
    .every(destino => d.querySelector(`main a[href="${destino}"]`)));
prueba('la agenda y las favoritas abren el panel del maestro',
  Boolean(d.querySelector('main [data-open-agenda]')) && Boolean(d.querySelector('main [data-open-panel]')));
prueba('no quedan textos por escribir', !/por escribir/i.test(d.querySelector('main').textContent));

/* --------------------------------------------------------------------------
 * Un solo botón flotante
 * ----------------------------------------------------------------------- */
/* --------------------------------------------------------------------------
 * El menú móvil de la barra superior
 * ----------------------------------------------------------------------- */
const botonMenu = d.querySelector('#menuToggle');
const menu = d.querySelector('#mainMenu');
prueba('la barra superior tiene menú móvil accesible',
  Boolean(botonMenu && menu)
  && botonMenu.getAttribute('aria-controls') === 'mainMenu'
  && botonMenu.getAttribute('aria-expanded') === 'false');
botonMenu.click();
prueba('el menú móvil se abre y se anuncia',
  menu.classList.contains('is-open') && botonMenu.getAttribute('aria-expanded') === 'true');
menu.querySelector('a').click();
prueba('el menú móvil se cierra al elegir una opción',
  !menu.classList.contains('is-open') && botonMenu.getAttribute('aria-expanded') === 'false');

prueba('solo hay un botón flotante', d.querySelectorAll('.dock-toggle').length === 1);
prueba('la cuenta y la agenda se recogen en la bandeja',
  d.body.classList.contains('has-dock') && Boolean(d.querySelector('.dock-item[data-dock="cuenta"]'))
  && Boolean(d.querySelector('.dock-item[data-open-agenda]')));
prueba('el botón flotante conserva su nombre accesible',
  /mi cuenta/.test(d.querySelector('#dockToggle').getAttribute('aria-label') || ''));
d.querySelector('#dockToggle').click();
prueba('la bandeja se abre', d.querySelector('#dockTray').hidden === false);
d.querySelector('.dock-item[data-open-agenda]').click();
prueba('la bandeja se cierra al elegir una acción', d.querySelector('#dockTray').hidden === true);
prueba('ya no queda rastro del asistente', !/jerubi|\bsion\b/i.test(d.documentElement.outerHTML));

/* --------------------------------------------------------------------------
 * La ventana de lección (la que abre el panel)
 * ----------------------------------------------------------------------- */
window.Semillitas.openLesson('16');
const titulo = d.getElementById('title')?.textContent || '';
const cuerpo = d.getElementById('body')?.textContent || '';
prueba('abrir una lección llena la ventana', /jon[áa]s/i.test(titulo), `título: "${titulo}"`);
prueba('la ventana trae objetivo, dinámica y oración', /Objetivo/.test(cuerpo) && /Dinámica/.test(cuerpo) && /Oración/.test(cuerpo));

const buscador = d.getElementById('search');
buscador.value = 'jonás'; buscador.dispatchEvent(new window.Event('input', { bubbles: true }));
await new Promise(r => setTimeout(r, 200));
prueba('el buscador filtra', d.querySelectorAll('#grid .card').length < publicadas, `${d.querySelectorAll('#grid .card').length} tras buscar`);

/* --------------------------------------------------------------------------
 * Buscador del mural, «Te quedaste en…» y plan en marcha
 *
 * jsdom ignora los <script type="module">, así que se ejecuta home.js aquí
 * sobre el mismo documento. Antes se deja un avance guardado para que haya
 * algo que mostrar.
 * ----------------------------------------------------------------------- */
window.localStorage.setItem('semillitas-class-0', JSON.stringify({ completed: true, updatedAt: 1 }));
window.localStorage.setItem('semillitas-class-16', JSON.stringify({ parts: { story: true, bible: true }, updatedAt: Date.now() }));
window.localStorage.setItem('semillitas-ultima-clase', JSON.stringify({ id: '16', slug: 'jonas', at: Date.now() }));

const temporal = mkdtempSync(join(tmpdir(), 'semillitas-portada-'));
for (const archivo of readdirSync(RAIZ).filter(n => n.endsWith('.js'))) {
  writeFileSync(join(temporal, archivo), readFileSync(join(RAIZ, archivo), 'utf8')
    .replace(/from\s+(['"])\/(?!\/)/g, 'from $1./')
    .replace(/import\(\s*(['"])\/(?!\/)/g, 'import($1./'));
}
globalThis.document = d;
globalThis.localStorage = window.localStorage;
await import(pathToFileURL(join(temporal, 'home.js')).href);

const campo = d.getElementById('buscarHistoria');
const buscarEnMural = texto => {
  campo.value = texto;
  campo.dispatchEvent(new window.Event('input', { bubbles: true }));
  return mural.filter(a => !a.hidden).map(a => a.dataset.slug);
};
prueba('el buscador ignora tildes y mayúsculas',
  buscarEnMural('perdón').length > 0 && buscarEnMural('perdón').join() === buscarEnMural('PERDON').join());
prueba('encuentra por tema aunque no salga en el título', buscarEnMural('miedo').includes('jesus-calma-el-mar'));
prueba('avisa cuando no encuentra nada',
  buscarEnMural('zzzz').length === 0 && /No encontramos/.test(d.getElementById('cuentaHistorias').textContent));
prueba('al borrar vuelven todas', buscarEnMural('').length === publicadas);

const continuar = d.getElementById('homeResume');
prueba('«Te quedaste en…» recupera la clase a medias',
  !continuar.hidden && /Jon[áa]s/.test(continuar.textContent) && /2 de 5/.test(continuar.textContent), continuar.textContent);
prueba('el plan empezado dice cuánto llevas y cuál sigue',
  /Vas \d+ de \d+/.test(d.getElementById('homePlan').textContent)
  && /^\/lecciones\//.test(d.querySelector('#homePlan a').getAttribute('href')), d.getElementById('homePlan').textContent.trim());

console.log(errores.length ? '\n❌ errores JS:\n  ' + errores.join('\n  ') : '\n✅ sin errores de JavaScript');
console.log(fallos ? `\n${fallos} prueba(s) fallida(s)` : '\n🎉 todas las pruebas pasaron');
window.close();
process.exit(fallos || errores.length ? 1 : 0);
