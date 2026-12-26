#!/usr/bin/env node
/**
 * Comprueba lo que la portada destaca (`home-destacadas.js`):
 *
 *   1. Que cada clase de la rotación y de las situaciones exista.
 *   2. Que el mural lleve todas las clases publicadas, una sola vez.
 *   3. Que los temas de búsqueda y los materiales apunten a clases que existen.
 *   4. Avisa qué clases no tienen lista propia de materiales.
 *
 * No necesita instalar nada:
 *
 *   node tools/revisar-destacadas.mjs
 */

import { readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = join(fileURLToPath(new URL('.', import.meta.url)), '..');

// home-destacadas.js no importa nada, así que Node puede cargarlo tal cual.
const { CASOS, ANTIGUO_TESTAMENTO, NUEVO_TESTAMENTO, TEMAS, MATERIALES, ROTACION_SEMANAL, semanaActual } =
  await import(pathToFileURL(join(RAIZ, 'home-destacadas.js')).href);

/** Lecciones publicadas: una carpeta por lección dentro de /lecciones/. */
const publicadas = new Set(
  readdirSync(join(RAIZ, 'lecciones')).filter((nombre) => {
    const ruta = join(RAIZ, 'lecciones', nombre);
    return statSync(ruta).isDirectory() && existsSync(join(ruta, 'index.html'));
  }),
);

const problemas = [];
const mural = [...ANTIGUO_TESTAMENTO, ...NUEVO_TESTAMENTO];

const exige = (donde, slugs) => {
  for (const slug of slugs) {
    if (!publicadas.has(slug)) problemas.push(`${donde}: la lección «${slug}» no existe en /lecciones/.`);
  }
};
exige('Rotación semanal', ROTACION_SEMANAL);
exige('Situaciones del grupo', CASOS.map((caso) => caso.slug));
exige('Mural', mural);
exige('Temas de búsqueda', Object.keys(TEMAS));

for (const slug of publicadas) {
  const veces = mural.filter((otro) => otro === slug).length;
  if (veces !== 1) problemas.push(`Mural: «${slug}» aparece ${veces} veces y debe salir una.`);
}

const sinMateriales = [...publicadas].filter((slug) => !MATERIALES[slug]).sort();
const sobrantes = Object.keys(MATERIALES).filter((slug) => !publicadas.has(slug)).sort();
for (const slug of sobrantes) {
  problemas.push(`MATERIALES guarda «${slug}», que ya no existe en /lecciones/.`);
}

// ---------------------------------------------------------------------------
// Informe
// ---------------------------------------------------------------------------
console.log('\n⭐ Revisión de lo que destaca la portada\n');
console.log(`   Historias del mural:  ${mural.length}`);
console.log(`   Situaciones:          ${CASOS.length}`);
console.log(`   Rotación semanal:     ${ROTACION_SEMANAL.length} lecciones`);
console.log(`   Lecciones publicadas: ${publicadas.size}\n`);

console.log(`   Esta semana: ${ROTACION_SEMANAL[semanaActual() % ROTACION_SEMANAL.length]}`);

if (sinMateriales.length) {
  console.log(`\n   ℹ️  ${sinMateriales.length} lección(es) sin materiales propios (usarán la lista general):`);
  console.log(`      ${sinMateriales.join(', ')}`);
}

if (problemas.length) {
  console.log(`\n❌ ${problemas.length} problema(s):\n`);
  problemas.forEach((p) => console.log(`   · ${p}`));
  console.log();
  process.exit(1);
}

console.log('\n✅ La portada solo destaca lecciones que existen y el mural está completo.\n');
