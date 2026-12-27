/**
 * Imágenes para compartir enlaces (WhatsApp, Facebook, X…).
 *
 *   node tools/generar-compartir.mjs                 todas
 *   node tools/generar-compartir.mjs samuel-escucha  solo una o varias
 *   node tools/generar-compartir.mjs --metas         solo las etiquetas
 *
 * Dibuja una tarjeta JPG de 1200×630 por página en images/compartir/ con las
 * mismas escenas, letras y colores del sitio, y escribe las etiquetas og: y
 * twitter: de cada HTML. El texto va centrado porque algunas aplicaciones
 * recortan la tarjeta a un cuadrado.
 *
 * Necesita Playwright con Chromium. No hace falta el servidor local.
 */
import { createRequire } from 'node:module';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITIO = 'https://semillitasbiblicas.space';
const LOCAL = 'http://semillitas.local';
const TIPOS = { '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.json': 'application/json' };

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const COLOR = { Dios: 'sol', Jesús: 'cielo', Carácter: 'teja', Fe: 'hoja' };

/* Cuánto sube cada escena para que la franja no tape a nadie. */
const SUBIDA = { 'diez-mandamientos': 270, 'jonas': 190, 'zaqueo-cambia': 225, 'noe-y-el-arca': 250, 'los-doce-espias': 290 };
const escena = (slug, clase = '') => `<img class="${clase}"${clase ? ` style="top:-${SUBIDA[slug] ?? 325}px"` : ''} src="/images/lessons/${slug}.svg${clase ? '?tarjeta' : ''}">`;
/* Goliat no cabe entero en una tarjeta tan baja: aquí sale más pequeño. */
const RETOQUES = { '/images/lessons/david-y-goliat.svg': ['translate(468 362)', 'translate(404 369) scale(.56)'] };
const mural = (slugs) => `<div class="mural">${slugs.map((s) => escena(s)).join('')}</div>`;
const avatares = (nombres) => `<div class="fichas">${nombres.map((n) => n === null ? '<b></b>' : `<i>${n ? `<img src="/images/avatars/${n}.svg">` : '?'}</i>`).join('')}</div>`;
const MURAL = ['noe-y-el-arca', 'jesus-nace', 'david-y-goliat', 'la-creacion', 'jonas', 'moises-y-la-zarza', 'panes-y-peces', 'samuel-escucha'];

/* Páginas que no son una clase. `html` son los archivos que usan la imagen. */
const SECCIONES = [
  { id: 'inicio', html: ['index.html', 'acerca.html', 'contacto.html', 'privacidad.html', 'terminos.html'], color: 'sol', titulo: 'Semillitas de Fe', texto: 'Clases bíblicas listas para niños de 3 a 10 años', arte: mural(MURAL) },
  { id: 'lecciones', html: ['lecciones/index.html'], color: 'cielo', titulo: '39 clases bíblicas', texto: 'Con historia, preguntas, juego y hojas para imprimir', arte: mural([...MURAL].reverse()) },
  { id: 'planes', html: ['series/index.html'], color: 'sol', titulo: 'Planes de clases por semanas', texto: 'Las historias en orden, para niños de 3 a 10 años', arte: mural(['la-creacion', 'adan-y-eva', 'noe-y-el-arca', 'abraham-espera', 'jose-perdona', 'moises-y-la-zarza', 'dios-abre-el-mar', 'diez-mandamientos']) },
  { id: 'juegos', html: ['juegos/index.html'], color: 'teja', titulo: 'Juegos bíblicos para la clase', texto: 'Ruleta, memoria, «¿Quién soy?» y juego de mesa', arte: avatares(['noe', '', 'maestro', 'david', null, '', 'jonas', 'rut', '', 'paloma']) },
  { id: 'imprimibles', html: ['printables.html'], color: 'cielo', titulo: 'Hojas para imprimir', texto: 'Seis hojas por clase, para niños de 3 a 10 años', arte: '<div class="hojas"><img src="/images/portada/hoja-imprimible.webp"><img src="/images/portada/hoja-imprimible.webp"><img src="/images/portada/hoja-imprimible.webp"></div>' },
  { id: 'maestros', html: ['maestros/index.html'], color: 'hoja', titulo: 'Cómo preparar y dar la clase', texto: 'Guía para enseñar a niños de 3 a 10 años juntos', arte: escena('jesus-bendice-a-los-ninos', 'escena') },
];

const CSS = `
@font-face{font-family:T;src:url(/fonts/londrina-solid-latin-900.woff2)}
@font-face{font-family:N;font-weight:200 1000;src:url(/fonts/nunito-latin.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#fffaf0;color:#17364a;font-family:N,sans-serif}
.escena{position:absolute;left:0;width:1200px;height:800px}
.mural{position:absolute;inset:-6px 0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;height:450px;grid-auto-rows:220px}
.mural img{width:100%;height:220px;object-fit:cover;clip-path:polygon(1% 0,99% 2%,100% 98%,0 100%)}
.fichas{position:absolute;inset:26px 60px auto;display:grid;grid-template-columns:repeat(5,1fr);gap:16px 18px;justify-items:center}
.fichas i{width:186px;height:186px;padding:12px;background:#8fd3e8;clip-path:polygon(2% 0,99% 3%,97% 100%,0 98%);font:normal 110px/150px T;text-align:center;color:#fffaf0}
.fichas i:not(:has(img)){background:#12364c}.fichas i:nth-child(6):not(:has(img)){background:#2a7347}
.fichas img{width:162px;height:162px;border-radius:50%;border:4px solid #fffaf0}
.hojas{position:absolute;inset:26px 0 auto;height:440px;background:none}
.hojas img{position:absolute;left:440px;top:0;width:320px;box-shadow:0 0 0 3px #17364a}
.hojas img:nth-child(1){transform:translate(-300px,30px) rotate(-7deg)}
.hojas img:nth-child(2){transform:translate(300px,84px) rotate(7deg)}
.banda{position:absolute;left:0;right:0;bottom:0;height:206px;padding:30px 60px 0;text-align:center;
 clip-path:polygon(0 14%,14% 5%,29% 11%,45% 2%,61% 10%,78% 3%,90% 9%,100% 5%,100% 100%,0 100%)}
.sol{background:#ffd045}.cielo{background:#8fd3e8}.teja{background:#cf452b;color:#fff}.hoja{background:#2a7347;color:#fff}
h1{font:900 96px/1 T,sans-serif;white-space:nowrap;display:inline-block}
p{margin-top:6px;font-size:36px;font-weight:800;line-height:1.15}
.marca{position:absolute;right:0;top:22px;display:flex;align-items:center;gap:10px;padding:9px 22px 9px 18px;background:#fffaf0;font:900 34px/1 T,sans-serif;clip-path:polygon(2% 0,100% 5%,100% 96%,0 100%)}
.marca svg{width:40px;height:40px}`;

const BROTE = '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#ffd045"/><path d="M12 19v-7M12 12c0-3-2-5-6-5 0 3 2 5 6 5Zm0-1c0-3 2-4.5 5.5-4.5 0 3-2 4.5-5.5 4.5Z" fill="#2a7347" stroke="#2a7347" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const tarjeta = (t) => `<!doctype html><meta charset="utf-8"><base href="${LOCAL}/"><style>${CSS}</style><body>${t.arte}
${t.id === 'inicio' ? '' : `<div class="marca">${BROTE}Semillitas de Fe</div>`}
<div class="banda ${t.color}"><h1>${esc(t.titulo)}</h1><p>${esc(t.texto)}</p></div></body>`;

/** Deja en el HTML una sola versión de las etiquetas de imagen. */
function etiquetar(archivo, t) {
  const ruta = join(RAIZ, archivo);
  const antes = readFileSync(ruta, 'utf8');
  const url = `${SITIO}/images/compartir/${t.id}.jpg`;
  const alt = esc(t.id === 'inicio' ? `${t.titulo}. ${t.texto}` : `${t.titulo}. ${t.texto}. Semillitas de Fe`);
  const salto = /\n\s*<meta property="og:image"/.test(antes) ? '\n' : '';
  const og = [`<meta property="og:image" content="${url}">`, '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${alt}">`].join(salto);
  const tw = [`<meta name="twitter:image" content="${url}">`, `<meta name="twitter:image:alt" content="${alt}">`].join(salto);
  const html = antes
    .replace(/\n?<meta (?:property="og:image:[a-z]+"|name="twitter:image:alt") content="[^"]*">/g, '')
    .replace(/<meta property="og:image" content="[^"]*">/, () => og)
    .replace(/<meta name="twitter:image" content="[^"]*">/, () => tw);
  if (!html.includes(og) || !html.includes(tw)) throw new Error(`${archivo}: no encontré las etiquetas para compartir.`);
  if (html !== antes) writeFileSync(ruta, html);
  return html !== antes;
}

const pedidas = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const soloMetas = process.argv.includes('--metas');
const navegador = await chromium.launch();
try {
  const contexto = await navegador.newContext({ viewport: { width: 1200, height: 630 } });
  await contexto.route(`${LOCAL}/**`, (ruta) => {
    const archivo = join(RAIZ, decodeURIComponent(new URL(ruta.request().url()).pathname));
    if (archivo === join(RAIZ, '/')) return ruta.fulfill({ contentType: 'text/html', body: '<!doctype html>' });
    if (!archivo.startsWith(RAIZ) || !existsSync(archivo)) return ruta.fulfill({ status: 404, body: '' });
    const url = new URL(ruta.request().url()), retoque = url.search === '?tarjeta' && RETOQUES[url.pathname];
    if (retoque) {
      const dibujo = readFileSync(archivo, 'utf8');
      if (!dibujo.includes(retoque[0])) throw new Error(`${url.pathname}: cambió el dibujo, revisa RETOQUES.`);
      return ruta.fulfill({ contentType: 'image/svg+xml', body: dibujo.replace(...retoque) });
    }
    return ruta.fulfill({ contentType: TIPOS[extname(archivo)] || 'application/octet-stream', body: readFileSync(archivo) });
  });
  const lector = await contexto.newPage();
  await lector.goto(`${LOCAL}/`);
  const clases = await lector.evaluate(async () => (await import('/lesson-data.js')).LESSONS
    .map(({ slug, title, reference, category }) => ({ slug, title, reference, category })));
  const todas = [...SECCIONES, ...clases.map((c) => ({
    id: c.slug, html: [`lecciones/${c.slug}/index.html`], color: COLOR[c.category] || 'sol',
    titulo: c.title, texto: `${c.reference}. Clase para niños de 3 a 10 años`, arte: escena(c.slug, 'escena'),
  }))].filter((t) => !pedidas.length || pedidas.includes(t.id));

  if (!soloMetas) {
    mkdirSync(join(RAIZ, 'images/compartir'), { recursive: true });
    const cola = [...todas];
    await Promise.all([0, 1, 2, 3].map(async () => {
      const p = await contexto.newPage();
      for (let t; (t = cola.shift());) {
        await p.goto(`${LOCAL}/`);
        await p.setContent(tarjeta(t), { waitUntil: 'load' });
        const problema = await p.evaluate(async () => {
          await document.fonts.ready;
          // El título baja de tamaño hasta caber; el texto también.
          for (const [el, min, tope] of [[document.querySelector('h1'), 60, 1090], [document.querySelector('p'), 28, 1090]]) {
            el.style.whiteSpace = 'nowrap'; el.style.display = 'table'; el.style.marginInline = 'auto';
            let n = parseFloat(getComputedStyle(el).fontSize);
            while (el.offsetWidth > tope && n > min) el.style.fontSize = `${n -= 2}px`;
            if (el.offsetWidth > tope) return `no cabe: ${el.textContent}`;
          }
          return [...document.images].some((i) => !i.naturalWidth) ? 'falta un dibujo' : '';
        });
        if (problema) throw new Error(`${t.id}: ${problema}`);
        await p.waitForTimeout(500);
        await p.screenshot({ path: join(RAIZ, `images/compartir/${t.id}.jpg`), type: 'jpeg', quality: 84 });
      }
    }));
  }
  // Los enlaces ya compartidos siguen pidiendo la dirección anterior.
  if (!soloMetas && todas.some((t) => t.id === 'inicio')) copyFileSync(join(RAIZ, 'images/compartir/inicio.jpg'), join(RAIZ, 'images/compartir.jpg'));
  let cambiadas = 0;
  for (const t of todas) for (const archivo of t.html) cambiadas += etiquetar(archivo, t);
  console.log(`✅ ${soloMetas ? 0 : todas.length} imágenes para compartir y ${cambiadas} páginas con etiquetas nuevas.`);
} finally {
  await navegador.close();
}
