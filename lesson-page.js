import { LESSONS, lessonBySlug } from '/lesson-data.js?v=17';
// Las portadas son SVG: nítidas a cualquier tamaño y sin copia reducida. Si una
// lección todavía tuviera WebP, se usa su versión de 800 px en el celular.
const portada = (url) => {
  const grande = typeof url === 'string' ? url : '';
  const chica = grande.endsWith('.webp') ? `${grande.slice(0, -5)}-800.webp` : grande;
  const srcset = grande.endsWith('.webp') ? `${chica} 800w, ${grande} 1200w` : '';
  return { src: chica, srcset };
};

const root=document.getElementById('lessonApp');
const slug=document.body.dataset.lesson||location.pathname.split('/').filter(Boolean).at(-1);
const lesson=lessonBySlug(slug);
if(!lesson){root.innerHTML='<main class="wrap" style="padding:80px 0"><h1>Lección no encontrada</h1><p><a href="/lecciones/">Volver a todas las lecciones</a></p></main>';throw new Error('Unknown lesson');}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const index=LESSONS.indexOf(lesson),prev=LESSONS[index-1],next=LESSONS[index+1];
const artePortada=lesson.coverImage?portada(lesson.coverImage):null;
const heroArt=lesson.coverImage
 ? `<div class="hero-art illustrated"><img src="${esc(artePortada.src)}"${artePortada.srcset?` srcset="${esc(artePortada.srcset)}" sizes="(max-width:800px) 94vw, 470px"`:''} alt="Ilustración infantil de ${esc(lesson.title)}" width="1200" height="800" fetchpriority="high" decoding="async"></div>`
 : `<div class="hero-art emoji-art" role="img" aria-label="Ilustración de ${esc(lesson.title)}"><svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 1.5v-16Z"/></svg></div>`;
document.title=`${lesson.title} · Clase bíblica | Semillitas de Fe`;
// Cada /lecciones/<slug>/index.html ya trae su propia descripción, más rica y
// distinta para cada clase. Solo se rellena aquí si viniera vacía, para no
// sobrescribirla con un texto genérico e igual en las 39 lecciones.
const metaDescripcion=document.querySelector('meta[name="description"]');
if(metaDescripcion&&!metaDescripcion.getAttribute('content')?.trim())
  metaDescripcion.setAttribute('content',`${lesson.title} (${lesson.reference}): ${lesson.objective}. Clase bíblica para niños de 3 a 10 años.`);
document.querySelector('link[rel="canonical"]')?.setAttribute('href',`https://semillitasbiblicas.space/lecciones/${lesson.slug}/`);

const ICO={
  sprout:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1d5b3e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="20" x2="12" y2="10"/><path d="M12 13C8 13 5 10.5 5 6.5c4 0 7 2.5 7 6.5Z" fill="#2f855a"/><path d="M12 11c0-3.8 2.8-6.5 6.5-6.5 0 3.8-2.7 6.5-6.5 6.5Z" fill="#4aa06e"/></svg>',
  book:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 1.5v-16Z"/></svg>',
  clock:'<svg class="ui-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
  users:'<svg class="ui-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 19c.5-3 2.5-5 6-5s5.5 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.3c2.3.4 3.9 1.9 4.5 4.7"/></svg>',
  tv:'<svg class="ui-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  play:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>',
  chat:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1.2-4.6A8 8 0 1 1 21 12Z"/></svg>',
  check:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/></svg>',
  dice:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/></svg>',
  print:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="5" rx="1"/><rect x="4" y="8" width="16" height="9" rx="2"/><rect x="7" y="14" width="10" height="7" rx="1"/></svg>',
  heart:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 8.8 6c1.5 0 2.6.8 3.2 1.9C12.6 6.8 13.7 6 15.2 6a4.3 4.3 0 0 1 4.3 4.3c0 5.5-7.5 10.2-7.5 10.2Z"/></svg>',
  pen:'<svg class="ui-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>',
  copy:'<svg class="ui-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  search:'<svg class="ui-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16" y2="16"/></svg>',
};

/* Video de la clase.
 * Unas clases tienen un video revisado y se incrusta. Las que todavía no lo
 * tienen —porque no se ha verificado ninguno— no muestran un reproductor
 * vacío: ofrecen una búsqueda con las palabras clave de la clase, para que
 * ningún maestro proyecte un video que no corresponde al pasaje. */
const bloqueVideo = lesson.videoId
  ? `<div class="video-wrap"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${lesson.videoId}?rel=0" title="Video: ${esc(lesson.title)} para niños" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div class="video-actions"><p class="video-note">Recurso externo: puede usar otra traducción o añadir dramatizaciones. Un adulto debe revisarlo y compararlo con el pasaje en la RVR1960 antes de la clase.</p><a class="secondary" href="${lesson.videoUrl}" target="_blank" rel="noopener">▶ Abrir video directamente</a></div>`
  : `<div class="video-wrap sin-video"><p><strong>Esta clase todavía no tiene un video enlazado.</strong></p><p>Busca uno con estas palabras y revísalo antes de mostrarlo al grupo.</p><a class="secondary" href="${lesson.videoUrl}" target="_blank" rel="noopener">${ICO.search} Buscar un video de esta clase</a></div><div class="video-actions"><p class="video-note">La búsqueda se abre en YouTube con las palabras clave de la clase. Un adulto debe revisar el video, compararlo con el pasaje en la RVR1960 y descartarlo si usa otra traducción o añade dramatizaciones.</p></div>`;
root.innerHTML=`
<header class="site-head"><nav class="nav wrap"><a class="brand" href="/"><span>${ICO.sprout}</span>Semillitas de Fe</a><a class="back" href="/lecciones/">← Todas las lecciones</a></nav></header>
<div class="progress-shell"><div class="wrap progress-row"><span class="progress-label">Mi progreso</span>${['story','bible','video','quiz','activity'].map((s,i)=>`<button class="step-pill" data-jump="${s}">${['Historia','Biblia','Video','Quiz','Actividad'][i]}</button>`).join('')}<span class="step-pill" id="completePill">Clase</span><button class="classmode-toggle" id="classModeToggle" aria-pressed="false" title="Agranda el texto para proyectar al televisor">${ICO.tv} Modo clase</button></div><div class="bar" role="progressbar" aria-label="Progreso de la clase" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="progressBar"></span></div></div>
<main>
<section class="class-hero"><div class="wrap hero-grid"><div><span class="eyebrow">LECCIÓN ${String(lesson.number).padStart(2,'0')} DE ${LESSONS.length}</span><h1>${esc(lesson.title)}</h1><p class="promise">${esc(lesson.objective)}.</p><div class="facts"><span>${ICO.users} ${lesson.age}</span><span>${ICO.clock} ${lesson.duration}</span><span>${ICO.book} ${esc(lesson.reference)}</span></div><p class="bible-version">Referencia bíblica: ${esc(lesson.bibleVersion)}</p><button class="primary" id="startClass">Comenzar clase ↓</button></div>${heroArt}</div></section>
<section id="story"><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.book}</span><div><h2>Historia bíblica</h2><span>Relato adaptado para niños, basado en la RVR1960.</span></div></div><div class="story-grid">${lesson.story.map((part,i)=>`<article class="story-card"><b>${i+1}</b><h3>${esc(part[0])}</h3><p>${esc(part[1])}</p></article>`).join('')}</div><button class="secondary section-action" data-mark="story">✓ Terminé la historia</button></div></section>
<section class="bible-section" id="bible"><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.book}</span><div><h2>Lectura en la Biblia</h2><span>Base bíblica de la clase</span></div></div><div class="bible-card"><div><div class="bible-ref">${esc(lesson.reference)}</div><p>Busca este pasaje en una Biblia Reina-Valera 1960 (RVR1960). El maestro puede leer los versículos principales y narrar el resto con lenguaje apropiado para la edad.</p><button class="secondary section-action" data-mark="bible">✓ Lectura realizada</button></div><span class="bible-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 1.5v-16Z"/></svg></span></div></div></section>
<section class="video-section" id="video"><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.play}</span><div><h2>Video de la historia</h2><span>Revisa el contenido antes de mostrarlo al grupo</span></div></div>${bloqueVideo}<button class="secondary section-action" data-mark="video">✓ Vimos el video</button></div></section>
<section class="learned"><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.sprout}</span><div><h2>¿Qué aprendimos?</h2><span>Verdades para repetir juntos</span></div></div><div class="takeaways">${lesson.takeaways.map(x=>`<div class="takeaway">${esc(x.replace(/^[\p{Emoji}\uFE0F\u200D]+\s*/u,''))}</div>`).join('')}</div></div></section>
<section><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.chat}</span><div><h2>Preguntas para conversar</h2><span>Permite señalar o responder con gestos a los pequeños</span></div></div><div class="questions">${lesson.questions.map(q=>`<article class="question-card"><p>${esc(q)}</p></article>`).join('')}</div><div class="age-split"><div class="age-card small"><b>3 a 5 años</b><p>Pregunta de una en una. Vale responder señalando la ilustración, con un gesto o con una sola palabra.</p></div><div class="age-card big"><b>6 a 10 años</b><p>Pídeles el porqué de su respuesta y que busquen el pasaje en su propia Biblia RVR1960.</p></div></div></div></section>
<section class="quiz-section" id="quiz"><div class="wrap quiz"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.check}</span><div><h2>Mini Quiz</h2><span>Responde y descubre inmediatamente si acertaste</span></div></div><div id="quizRoot"></div></div></section>
<section class="activity-section" id="activity"><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.dice}</span><div><h2>Actividad: ${esc(lesson.activity.title)}</h2><span>Actividad didáctica basada en la historia; no es texto bíblico</span></div></div><div class="activity-board"><p>Toca cada parte cuando el grupo la complete.</p><div class="activity-list">${lesson.activity.steps.map((s,i)=>`<button class="activity-step" type="button" data-activity="${i}" aria-pressed="false">${esc(s)}</button>`).join('')}</div><div class="activity-progress" id="activityProgress" role="status" aria-live="polite"></div><div class="age-split"><div class="age-card small"><b>3 a 5 años</b><p>Asígnales el paso más sencillo y algo que hacer con las manos. Celebra el intento, no el resultado.</p></div><div class="age-card big"><b>6 a 10 años</b><p>Deja que dirijan un paso y expliquen al grupo qué aprendieron de la historia.</p></div></div></div></div></section>
<section class="print-section"><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.print}</span><div><h2>Material imprimible</h2><span>Recursos preparados para esta lección</span></div></div><div class="print-grid"><a class="print-link" href="/printables.html?leccion=${lesson.id}&hoja=pequenos"><span aria-hidden="true">${ICO.pen}</span><strong>Dibujo y trazos · 3 a 5 años</strong><small>Marco para dibujar, colorear libremente y repasar caminos</small></a><a class="print-link" href="${lesson.printable}" target="_blank" rel="noopener"><span aria-hidden="true">${ICO.print}</span><strong>Paquete completo</strong><small>Guía, actividad, tarjetas, preguntas y hoja familiar</small></a><a class="print-link" href="/printables.html"><span aria-hidden="true">${ICO.book}</span><strong>Biblioteca imprimible</strong><small>Las 39 lecciones con sus seis hojas</small></a><button class="print-link" id="printPage"><span aria-hidden="true">${ICO.print}</span><strong>Imprimir esta clase</strong><small>Historia, preguntas y versículo</small></button></div></div></section>
<section><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.heart}</span><div><h2>Versículo para memorizar</h2><span>Repite una frase cada vez y agrega movimientos</span></div></div><div class="memory-card"><small>${esc(lesson.memory.reference)} · RVR1960${lesson.memory.excerpt?" · Fragmento":""}</small><blockquote>“${esc(lesson.memory.text)}${/[.!?]$/.test(lesson.memory.text)?"":"."}”</blockquote><a class="verse-source" href="${lesson.memory.sourceUrl}" target="_blank" rel="noopener noreferrer">Leer el versículo completo en RVR1960 ↗</a><div class="memory-actions"><button id="memoryMode">${ICO.check} Memorizar</button><button id="copyVerse">${ICO.copy} Copiar</button><button id="printVerse">${ICO.print} Imprimir</button></div></div></div></section>
<section><div class="wrap"><div class="section-head"><span class="section-icon" aria-hidden="true">${ICO.heart}</span><div><h2>Momento de oración</h2><span>Oración sugerida, no una cita bíblica. Pueden usar sus propias palabras.</span></div></div><div class="prayer">${esc(lesson.prayer)}</div></div></section>
<section class="finish"><div class="wrap finish-card"><h2>¿Terminaste las partes principales?</h2><p>Cuando Historia, Biblia, Video, Actividad y Quiz estén completos, celebra el aprendizaje.</p><button class="primary finish-button" id="finishClass" disabled>¡Terminé mi clase!</button><p class="sync-note" id="syncNote"></p><div class="celebration" id="celebration"><b>✓ ¡Clase completada!</b><p>Ganaste 10 Semillitas.</p></div></div></section>
<nav class="lesson-nav wrap">${prev?`<a href="/lecciones/${prev.slug}/">← ${esc(prev.title)}</a>`:'<span></span>'}<span>Lección ${lesson.number} de ${LESSONS.length}</span>${next?`<a href="/lecciones/${next.slug}/">${esc(next.title)} →</a>`:'<a href="/lecciones/">Todas las lecciones →</a>'}</nav>
</main><footer class="site-footer"><div class="wrap footer-row"><strong>Semillitas de Fe</strong><span>Referencia bíblica: Reina-Valera 1960 (RVR1960). Relatos, ilustraciones y actividades son adaptaciones educativas.</span><small class="credit">Creado por Gerardo Sosa</small><nav class="legal-links"><a href="/acerca.html">Acerca de</a><a href="/privacidad.html">Privacidad</a><a href="/terminos.html">Términos</a><a href="/contacto.html">Contacto</a></nav></div></footer>`;

const key=`semillitas-class-${lesson.id}`,steps=['story','bible','video','activity','quiz'];
let state={};try{const saved=JSON.parse(localStorage.getItem(key)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))state=saved}catch{}if(!state.parts||typeof state.parts!=='object'||Array.isArray(state.parts))state.parts={};if(!Array.isArray(state.activity))state.activity=[];
// `updatedAt` y `semillitas-ultima-clase` son lo que permite a la portada
// ofrecer «Continúa donde quedaste» sin necesidad de tener cuenta.
const save=()=>{
  state.updatedAt=Date.now();
  try{
    localStorage.setItem(key,JSON.stringify(state));
    localStorage.setItem('semillitas-ultima-clase',JSON.stringify({id:lesson.id,slug:lesson.slug,at:state.updatedAt}));
  }catch{/* el navegador puede bloquear el almacenamiento: la clase sigue funcionando */}
};
try{localStorage.setItem('semillitas-ultima-clase',JSON.stringify({id:lesson.id,slug:lesson.slug,at:Date.now()}))}catch{}
function renderProgress(){
  const done=steps.filter(s=>state.parts[s]).length;
  const percentage=Math.round(done/steps.length*100);
  document.querySelectorAll('[data-jump]').forEach(b=>b.classList.toggle('done',!!state.parts[b.dataset.jump]));
  const bar=document.getElementById('progressBar');
  bar.style.width=`${percentage}%`;
  bar.parentElement?.setAttribute('aria-valuenow',String(percentage));
  document.getElementById('finishClass').disabled=done<steps.length;
  document.querySelectorAll('[data-mark]').forEach(b=>{const yes=!!state.parts[b.dataset.mark];b.textContent=yes?'✓ Completado':'✓ '+({story:'Terminé la historia',bible:'Lectura realizada',video:'Vimos el video'}[b.dataset.mark]);b.classList.toggle('done',yes)});
  if(state.completed){document.getElementById('completePill').classList.add('done');document.getElementById('celebration').classList.add('show')}
}
function mark(part){state.parts[part]=true;save();renderProgress()}
// Modo clase: agranda el texto para proyectar y recuerda la preferencia.
{
  const cmButton=document.getElementById('classModeToggle');
  const setClassMode=on=>{
    document.body.classList.toggle('class-mode',on);
    cmButton.setAttribute('aria-pressed',String(on));
    cmButton.innerHTML=on?`${ICO.tv} Salir del modo clase`:`${ICO.tv} Modo clase`;
    try{localStorage.setItem('semillitas-class-mode',on?'1':'0')}catch{}
  };
  cmButton.onclick=()=>setClassMode(!document.body.classList.contains('class-mode'));
  let saved='0';try{saved=localStorage.getItem('semillitas-class-mode')||'0'}catch{}
  if(saved==='1')setClassMode(true);
}
const scrollBehavior=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?'auto':'smooth';
document.getElementById('startClass').onclick=()=>document.getElementById('story').scrollIntoView({behavior:scrollBehavior()});
document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.jump).scrollIntoView({behavior:scrollBehavior()}));
document.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>mark(b.dataset.mark));
const activityButtons=[...document.querySelectorAll('[data-activity]')];
const renderActivityProgress=()=>{
  const completed=activityButtons.filter(button=>button.classList.contains('done')).length;
  document.getElementById('activityProgress').textContent=`${completed} de ${activityButtons.length} partes completadas`;
};
activityButtons.forEach((button,index)=>{
  const selected=state.activity.includes(index);
  button.classList.toggle('done',selected);
  button.setAttribute('aria-pressed',String(selected));
  button.onclick=()=>{
    const done=!button.classList.contains('done');
    button.classList.toggle('done',done);
    button.setAttribute('aria-pressed',String(done));
    state.activity=activityButtons.flatMap((item,itemIndex)=>item.classList.contains('done')?[itemIndex]:[]);
    state.parts.activity=activityButtons.length>0&&state.activity.length===activityButtons.length;
    save();
    renderActivityProgress();
    renderProgress();
  };
});
renderActivityProgress();
let qi=0,score=0,answered=false;const quizRoot=document.getElementById('quizRoot');
function renderQuiz(){if(qi>=lesson.quiz.length){quizRoot.innerHTML=`<div class="quiz-result"><strong>${score} de ${lesson.quiz.length}</strong><p>${score===lesson.quiz.length?'¡Excelente! Recordaste toda la historia.':'¡Muy bien! Repasen juntos las respuestas.'}</p></div>`;mark('quiz');return}const q=lesson.quiz[qi];quizRoot.innerHTML=`<div class="quiz-card"><div class="quiz-meta">Pregunta ${qi+1} de ${lesson.quiz.length}</div><h3>${esc(q.question)}</h3><div class="quiz-options">${q.options.map((o,i)=>`<button class="quiz-option" data-answer="${i}">${esc(o)}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite"></p><button class="secondary" id="nextQuestion" hidden>Siguiente pregunta →</button></div>`;answered=false;quizRoot.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));}
function answer(choice){if(answered)return;answered=true;const q=lesson.quiz[qi],buttons=[...quizRoot.querySelectorAll('[data-answer]')];buttons[q.answer].classList.add('correct');if(choice===q.answer){score++;quizRoot.querySelector('.quiz-feedback').textContent='✓ ¡Correcto!'}else{buttons[choice].classList.add('wrong');quizRoot.querySelector('.quiz-feedback').textContent='Buen intento. Mira la respuesta correcta.'}const nextButton=document.getElementById('nextQuestion');nextButton.hidden=false;nextButton.onclick=()=>{qi++;renderQuiz()}}
renderQuiz();
document.getElementById('printPage').onclick=()=>window.print();document.getElementById('printVerse').onclick=()=>window.print();
async function copyText(text){
  try{if(window.navigator.clipboard?.writeText){await window.navigator.clipboard.writeText(text);return true}}catch{/* intenta el método compatible con navegadores antiguos */}
  const field=document.createElement('textarea');
  field.value=text;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';
  document.body.appendChild(field);field.select();
  let copied=false;try{copied=document.execCommand?.('copy')===true}catch{}
  field.remove();return copied;
}
document.getElementById('copyVerse').onclick=async e=>{
  const text=`${lesson.memory.text}${/[.!?]$/.test(lesson.memory.text)?'':'.'} — ${lesson.memory.reference} · RVR1960${lesson.memory.excerpt?' (fragmento)':''}`;
  e.currentTarget.textContent=await copyText(text)?'✓ Copiado':'No se pudo copiar';
};
document.getElementById('memoryMode').onclick=e=>{const card=e.currentTarget.closest('.memory-card'),quote=card.querySelector('blockquote');quote.dataset.full ||= quote.textContent;quote.textContent=quote.textContent.includes('_____')?quote.dataset.full:quote.dataset.full.split(' ').map((w,i)=>i%3===2?'_____':w).join(' ');e.currentTarget.innerHTML=quote.textContent.includes('_____')?'Mostrar':`${ICO.check} Memorizar`};

let supabase=null,user=null;const syncNote=document.getElementById('syncNote');syncNote.textContent='El avance se guarda en este dispositivo. Inicia sesión desde la página principal para sincronizar la clase completada.';
/* La cuenta es opcional: la clase funciona sin ella. Por eso el cliente de
 * Supabase se pide en segundo plano y, si la CDN tarda o falla, se rinde a los
 * 8 s en vez de quedarse cargando para siempre. Antes cerrar la clase bloqueaba
 * el botón mientras el import seguía pendiente. */
{
  const cliente=import('/vendor/supabase-js.min.js?v=2.57.4');
  const tiempo=new Promise(resolve=>setTimeout(()=>resolve(null),8000));
  Promise.race([cliente,tiempo]).then(async modulo=>{
    if(!modulo)return;
    supabase=modulo.createClient('https://wadfxtlbznxmbutkihkr.supabase.co','sb_publishable_5WPEB0l9NkOyynXkuSEsEQ_dVN9JO2R',{auth:{persistSession:true,autoRefreshToken:true}});
    const {data}=await supabase.auth.getSession();
    user=data.session?.user||null;
    if(user)syncNote.textContent='Tu avance final se guardará en tu cuenta.';
  }).catch(()=>{/* sin cuenta: el avance ya quedó guardado en este dispositivo */});
}
document.getElementById('finishClass').onclick=async()=>{state.completed=true;state.seeds=10;save();renderProgress();const note=document.getElementById('syncNote');if(!user||!supabase)return;note.textContent='Guardando en tu cuenta…';const now=new Date().toISOString();const {error}=await supabase.from('lesson_progress').upsert({user_id:user.id,lesson_slug:lesson.id,status:'completed',completed_at:now,updated_at:now},{onConflict:'user_id,lesson_slug'});note.textContent=error?'La celebración quedó guardada aquí, pero no se pudo sincronizar. Intenta de nuevo más tarde.':'✓ Clase completada y guardada en tu cuenta.'};
renderProgress();
