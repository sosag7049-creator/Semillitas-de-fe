#!/usr/bin/env node
/**
 * generar-vendor.mjs
 * ---------------------------------------------------------------------------
 * Prepara la librería de terceros que se sirve desde el propio sitio,
 * en `vendor/`, para que funcione sin conexión y sin depender de una CDN:
 *
 *   @supabase/supabase-js → empaquetado con esbuild en `vendor/supabase-js.min.js`
 *
 * ¿Por qué no se pide a esm.sh o a un CDN? Porque era un punto único de
 * fallo de un tercero, varias peticiones encadenadas y URLs que el service
 * worker no podía precargar.
 *
 * Uso (sin --version vuelve a empaquetar la misma):
 *     node tools/generar-vendor.mjs --version 2.57.4
 *
 * Requiere internet la primera vez: instala el paquete en una carpeta temporal
 * (no queda como dependencia del sitio) y copia el resultado.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DESTINO = join(RAIZ, 'vendor');
const args = process.argv.slice(2);

/** Lee el valor que sigue a una bandera, si está. */
function bandera(nombre) {
  const indice = args.indexOf(nombre);
  return indice > -1 ? args[indice + 1] : null;
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function carpetaTemporal() {
  const temporal = join(RAIZ, '.vendor-tmp');
  rmSync(temporal, { recursive: true, force: true });
  mkdirSync(temporal, { recursive: true });
  writeFileSync(join(temporal, 'package.json'), '{"private":true}');
  return temporal;
}

function instalar(temporal, paquete) {
  execFileSync(npm, ['install', paquete, '--no-audit', '--no-fund', '--silent'], {
    cwd: temporal,
    stdio: 'inherit',
  });
}

/* ------------------------------ Supabase --------------------------------- */
/** Lee la versión empaquetada del comentario que encabeza el archivo. */
function versionSupabase() {
  try {
    const cabecera = readFileSync(join(DESTINO, 'supabase-js.min.js'), 'utf8').slice(0, 300);
    return cabecera.match(/@supabase\/supabase-js v?([\d.]+)/)?.[1] || null;
  } catch {
    return null;
  }
}

function empaquetarSupabase(version) {
  if (!version) {
    console.error('No pude leer la versión de Supabase. Usa --version <n>, por ejemplo --version 2.57.4');
    process.exit(1);
  }
  console.log(`📦 @supabase/supabase-js ${version}`);
  const temporal = carpetaTemporal();
  instalar(temporal, `@supabase/supabase-js@${version}`);
  instalar(temporal, 'esbuild@0.24.2');

  const esbuild = join(temporal, 'node_modules', '.bin', process.platform === 'win32' ? 'esbuild.cmd' : 'esbuild');
  mkdirSync(DESTINO, { recursive: true });
  const salida = join(DESTINO, 'supabase-js.min.js');

  execFileSync(esbuild, [
    '--bundle',
    '--format=esm',
    '--minify',
    '--target=es2020',
    '--legal-comments=none',
    '--define:process.env.NODE_ENV="production"',
    `--outfile=${salida}`,
    join(temporal, 'node_modules', '@supabase', 'supabase-js', 'dist', 'module', 'index.js'),
  ], { stdio: 'inherit' });

  const codigo = readFileSync(salida, 'utf8');
  writeFileSync(
    salida,
    `/*! @supabase/supabase-js v${version} | MIT | empaquetado por tools/generar-vendor.mjs */\n${codigo}`,
  );
  writeFileSync(
    join(DESTINO, 'LICENCIA-supabase-js.txt'),
    `@supabase/supabase-js v${version}\nMIT License\nhttps://github.com/supabase/supabase-js\n`,
  );
  rmSync(temporal, { recursive: true, force: true });
  const kb = (readFileSync(salida).length / 1024).toFixed(1);
  console.log(`✅ vendor/supabase-js.min.js (${kb} KB)`);
}

/* ---------------------------------- Main --------------------------------- */
empaquetarSupabase(bandera('--version') || versionSupabase());
