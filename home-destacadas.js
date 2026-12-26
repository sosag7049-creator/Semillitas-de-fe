/**
 * home-destacadas.js — Las decisiones editoriales de la portada
 * ---------------------------------------------------------------------------
 * Aquí se decide qué clase sale cada semana, en qué orden va el mural, qué
 * clase se propone para cada situación del grupo y qué materiales hay que
 * llevar. El título, el pasaje, el versículo y la ilustración salen del
 * catálogo real (`lesson-data.js`), así que nunca hay dos versiones del mismo
 * dato.
 *
 * Después de editar este archivo:
 *
 *     node tools/sincronizar-portada.mjs --escribir
 *
 * que vuelve a escribir en `index.html` el mural, las situaciones y las clases
 * de la rotación.
 */

/** Materiales de cada clase, en el orden en que conviene prepararlos. */
export const MATERIALES = {
  'la-creacion': ['Papel continuo o cartulinas', 'Crayones', 'Tarjetas de cielo, tierra y mar'],
  'noe-y-el-arca': ['Cartulinas de colores', 'Tijeras sin punta', 'Pegamento'],
  'abraham-espera': ['Un frasco o vaso', 'Estrellas de papel', 'Marcadores'],
  'jose-perdona': ['Papel de colores', 'Crayones', 'Cinta adhesiva'],
  'moises-y-la-zarza': ['Cartulina', 'Tiras de papel rojo y naranja', 'Pegamento'],
  'dios-abre-el-mar': ['Dos hojas azules', 'Tijeras sin punta', 'Sillas u objetos para el camino'],
  'diez-mandamientos': ['Cartulina gris o café', 'Marcadores', 'Tarjetas con situaciones'],
  'josue-y-jerico': ['Hojas para enrollar', 'Cinta adhesiva', 'Vasos de papel'],
  'rut-es-fiel': ['Una canasta o caja', 'Espigas de papel', 'Crayones'],
  'samuel-escucha': ['Diadema u orejas de papel', 'Marcadores', 'Objetos que suenen'],
  'david-y-goliat': ['Cinco piedras lisas o de papel', 'Marcadores', 'Vasos de papel y una pelota blanda'],
  'david-y-jonatan': ['Cartulina', 'Crayones', 'Lana o estambre'],
  'salomon-y-la-sabiduria': ['Cartulina amarilla', 'Marcadores', 'Círculos rojo, amarillo y verde'],
  'elias-y-la-viuda': ['Un frasco o vaso', 'Tiras de papel', 'Fichas o semillas para repartir'],
  'ester-actua': ['Tiras de cartulina para la corona', 'Grapadora o cinta', 'Marcadores'],
  'daniel-y-la-oracion': ['Cartulina', 'Tijeras sin punta', 'Crayones'],
  'jonas': ['Platos o cartulinas', 'Pintura o crayones azules', 'Tijeras sin punta'],
  'jesus-nace': ['Cartulina amarilla', 'Escarcha o papel brillante', 'Lana para colgar'],
  'jesus-calma-el-mar': ['Papel para doblar barcos', 'Crayones', 'Una tela o sábana grande'],
  'panes-y-peces': ['Una canasta pequeña', 'Papel café y azul', 'Tijeras sin punta'],
  'buen-samaritano': ['Una caja pequeña', 'Vendas o tiras de tela', 'Tarjetas y crayones'],
  'oveja-perdida': ['Algodón', 'Cartulina', 'Pegamento'],
  'zaqueo-cambia': ['Cartulina café y verde', 'Papel para los frutos', 'Pegamento'],
  'jesus-vive': ['Cartulina', 'Un círculo de papel para la piedra', 'Marcadores'],
  'jesus-bendice-a-los-ninos': ['Cartulina para el marco', 'Crayones', 'Un espejo pequeño (opcional)'],
  'el-hijo-prodigo': ['Hojas de colores', 'Crayones', 'Pegamento'],
  'la-casa-sobre-la-roca': ['Bloques o cajitas', 'Una bandeja firme y papel arrugado', 'Hojas y crayones'],
  'adan-y-eva': ['Cartulina verde y café', 'Papel para los frutos', 'Tarjetas de acciones'],
  'debora-sirve-con-valentia': ['Cartulina verde y café', 'Tijeras sin punta', 'Marcadores'],
  'bautismo-de-jesus': ['Papel blanco y azul', 'Tijeras sin punta', 'Hilo para colgar la paloma'],
  'gedeon-y-los-300': ['Vasos de papel', 'Papel de colores', 'Linternas pequeñas (opcional)'],

  'los-doce-espias': ['Doce círculos de papel para las uvas', 'Un palo o tubo de cartón', 'Crayones'],
  'naaman-sana': ['Hoja azul y crayones', 'Tiras de papel para las olas', 'Tijeras sin punta'],
  'nehemias-y-el-muro': ['Cajitas o bloques de papel', 'Cinta adhesiva', 'Marcadores'],
  'job-confia-en-dios': ['Cartulina para la mano abierta', 'Crayones', 'Tarjetas con frases de ánimo'],
  'el-senor-es-mi-pastor': ['Cartulina', 'Algodón para la oveja', 'Crayones azules'],
  'isaias-es-llamado': ['Papel con forma de llama', 'Marcadores', 'Un mural o cartulina grande'],
  'ama-a-dios-de-corazon': ['Cartulina para la casa', 'Marcadores', 'Tarjetas con los cuatro momentos del día'],
  'confia-de-todo-corazon': ['Cartulina para la brújula', 'Un broche o chincheta de papel', 'Crayones'],
};


/** Si una clase todavía no tiene lista propia, se muestra esto. */
export const MATERIALES_POR_DEFECTO = ['Biblia Reina-Valera', 'Hojas y crayones', 'Cinta adhesiva'];

/** La clase de la semana: rota sola cada lunes. */
export const ROTACION_SEMANAL = [
  'la-creacion',
  'noe-y-el-arca',
  'abraham-espera',
  'moises-y-la-zarza',
  'samuel-escucha',
  'ester-actua',
  'daniel-y-la-oracion',
  'jonas',
  'jesus-nace',
  'panes-y-peces',
  'buen-samaritano',
  'oveja-perdida',
  'zaqueo-cambia',
  'la-casa-sobre-la-roca',
];

/**
 * Clases cuyo protagonista está dibujado a la izquierda: en computadora la nota
 * de la portada pasa a la derecha para no taparlo.
 */
export const NOTA_A_LA_DERECHA = ['moises-y-la-zarza', 'buen-samaritano'];

/** Clases cuyo protagonista está arriba en el dibujo: se encuadran más alto. */
export const ENCUADRE_ALTO = ['jonas', 'zaqueo-cambia'];

/** «Cuando algo pasa en el grupo»: cada situación propone una clase. */
export const CASOS = [
  { situacion: 'Hubo un pleito', slug: 'jose-perdona' },
  { situacion: 'Tienen miedo', slug: 'jesus-calma-el-mar' },
  { situacion: 'Alguien está triste', slug: 'job-confia-en-dios' },
  { situacion: 'Dejan a uno afuera', slug: 'zaqueo-cambia' },
  { situacion: 'No quieren compartir', slug: 'panes-y-peces' },
];

/** El mural sigue el orden de la Biblia, no el orden en que se escribieron. */
export const ANTIGUO_TESTAMENTO = [
  'la-creacion', 'adan-y-eva', 'noe-y-el-arca', 'abraham-espera', 'jose-perdona',
  'moises-y-la-zarza', 'dios-abre-el-mar', 'diez-mandamientos', 'los-doce-espias',
  'ama-a-dios-de-corazon', 'josue-y-jerico', 'debora-sirve-con-valentia',
  'gedeon-y-los-300', 'rut-es-fiel', 'samuel-escucha', 'david-y-goliat',
  'david-y-jonatan', 'el-senor-es-mi-pastor', 'salomon-y-la-sabiduria',
  'confia-de-todo-corazon', 'elias-y-la-viuda', 'naaman-sana', 'isaias-es-llamado',
  'job-confia-en-dios', 'jonas', 'daniel-y-la-oracion', 'ester-actua',
  'nehemias-y-el-muro',
];
export const NUEVO_TESTAMENTO = [
  'jesus-nace', 'bautismo-de-jesus', 'la-casa-sobre-la-roca', 'jesus-calma-el-mar',
  'panes-y-peces', 'buen-samaritano', 'oveja-perdida', 'el-hijo-prodigo',
  'jesus-bendice-a-los-ninos', 'zaqueo-cambia', 'jesus-vive',
];

/**
 * Palabras con las que un maestro buscaría la clase y que no salen en su
 * título, pasaje ni objetivo. El buscador ignora tildes y mayúsculas.
 */
export const TEMAS = {
  'jose-perdona': 'perdón perdonar pleito hermanos',
  'el-hijo-prodigo': 'perdón perdonar familia',
  'jesus-calma-el-mar': 'miedo temor tormenta',
  'david-y-goliat': 'miedo valor gigante',
  'josue-y-jerico': 'miedo valor muralla',
  'daniel-y-la-oracion': 'oración orar leones miedo',
  'david-y-jonatan': 'amistad amigos',
  'rut-es-fiel': 'amistad familia',
  'job-confia-en-dios': 'tristeza triste dolor',
  'jesus-nace': 'nacimiento belén pesebre',
  'jesus-vive': 'resurrección tumba',
  'buen-samaritano': 'ayudar amor prójimo',
  'panes-y-peces': 'compartir milagro',
  'jonas': 'perdón obediencia ballena pez',
  'noe-y-el-arca': 'obediencia animales diluvio',
};

/** Lunes de la semana en curso, para que la rotación sea igual para todos. */
export function semanaActual(hoy = new Date()) {
  const dia = (hoy.getDay() + 6) % 7; // 0 = lunes
  const lunes = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - dia);
  return Math.floor(lunes.getTime() / 604800000); // 604800000 ms = 7 días
}
