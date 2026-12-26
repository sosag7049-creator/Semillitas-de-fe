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
if(!lesson){root.innerHTML='<main class="banda"><h1>Lección no encontrada</h1><p><a href="/lecciones/">Volver a todas las lecciones</a></p></main>';throw new Error('Unknown lesson');}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const index=LESSONS.indexOf(lesson),prev=LESSONS[index-1],next=LESSONS[index+1];
const artePortada=lesson.coverImage?portada(lesson.coverImage):null;
const heroArt=lesson.coverImage
 ? `<div class="hero-art illustrated"><img src="${esc(artePortada.src)}"${artePortada.srcset?` srcset="${esc(artePortada.srcset)}" sizes="(max-width:800px) 94vw, 620px"`:''} alt="Ilustración infantil de ${esc(lesson.title)}" width="1200" height="800" fetchpriority="high" decoding="async"></div>`
 : '';
document.title=`${lesson.title} · Clase bíblica | Semillitas de Fe`;
// Cada /lecciones/<slug>/index.html ya trae su propia descripción, más rica y
// distinta para cada clase. Solo se rellena aquí si viniera vacía, para no
// sobrescribirla con un texto genérico e igual en las 39 lecciones.
const metaDescripcion=document.querySelector('meta[name="description"]');
if(metaDescripcion&&!metaDescripcion.getAttribute('content')?.trim())
  metaDescripcion.setAttribute('content',`${lesson.title} (${lesson.reference}): ${lesson.objective}. Clase bíblica para niños de 3 a 10 años.`);
document.querySelector('link[rel="canonical"]')?.setAttribute('href',`https://semillitasbiblicas.space/lecciones/${lesson.slug}/`);

/* Video de la clase.
 * Unas clases tienen un video revisado y se incrusta. Las que todavía no lo
 * tienen —porque no se ha verificado ninguno— no muestran un reproductor
 * vacío: ofrecen una búsqueda con las palabras clave de la clase, para que
 * ningún maestro proyecte un video que no corresponde al pasaje. */
const bloqueVideo = lesson.videoId
  ? `<div class="video-wrap"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${lesson.videoId}?rel=0" title="Video: ${esc(lesson.title)} para niños" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p class="video-note">El video es de otro autor: puede usar otra traducción o añadir escenas. Míralo antes y compáralo con el pasaje. <a href="${lesson.videoUrl}" target="_blank" rel="noopener">Abrirlo en YouTube</a></p>`
  : `<p><strong>Esta clase todavía no tiene un video enlazado.</strong> Busca uno en YouTube, míralo antes de mostrarlo y descártalo si no sigue el pasaje.</p><p><a class="boton oscuro" href="${lesson.videoUrl}" target="_blank" rel="noopener">Buscar un video de esta clase</a></p>`;
const sinEmoji=x=>x.replace(/^[\p{Emoji}\uFE0F\u200D]+\s*/u,'');
const edades=(pequenos,grandes)=>`<div class="edades"><p><b>3 a 5 años</b> ${pequenos}</p><p><b>6 a 10 años</b> ${grandes}</p></div>`;
root.innerHTML=`
<header class="barra"><a class="brand" href="/"><span class="logo" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#1d5b3e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><path d="M12 13C8 13 5 10.5 5 6.5c4 0 7 2.5 7 6.5Z" fill="#2f855a"/><path d="M12 11c0-3.8 2.8-6.5 6.5-6.5 0 3.8-2.7 6.5-6.5 6.5Z" fill="#4aa06e"/></svg></span> Semillitas de Fe</a><nav class="enlaces" aria-label="Navegación principal"><a href="/lecciones/">Lecciones</a><a href="/series/">Planes</a><a href="/juegos/">Juegos</a><a href="/printables.html">Imprimibles</a></nav></header>
<div class="progress-shell"><div class="progress-row" role="group" aria-label="Partes de la clase">${['story','bible','video','quiz','activity'].map((s,i)=>`<button class="step-pill" type="button" data-jump="${s}">${['Historia','Biblia','Video','Quiz','Actividad'][i]}</button>`).join('')}<button class="classmode-toggle" type="button" id="classModeToggle" aria-pressed="false" title="Agranda el texto para proyectar al televisor">Modo clase</button></div><div class="bar" role="progressbar" aria-label="Progreso de la clase" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="progressBar"></span></div></div>
<main>
<section class="entrada class-hero"><div><p>Clase ${lesson.number} de ${LESSONS.length}</p><h1>${esc(lesson.title)}</h1><p class="promise">${esc(lesson.objective)}.</p><p>${esc(lesson.reference)}, ${esc(lesson.bibleVersion)}. Dura ${esc(lesson.duration)} y es para niños de ${esc(lesson.age)}.</p><p><button class="boton" type="button" id="startClass">Comenzar la clase</button></p></div>${heroArt}</section>
<section class="banda" id="story"><h2>Historia bíblica</h2><p class="bajada">Relato adaptado para niños, basado en la RVR1960.</p><div class="story-grid">${lesson.story.map((part,i)=>`<article class="story-card"><b>${i+1}</b><h3>${esc(part[0])}</h3><p>${esc(part[1])}</p></article>`).join('')}</div><button class="suelto section-action" type="button" data-mark="story"></button></section>
<section class="banda corte noche" id="bible"><h2>Lectura en la Biblia</h2><p class="bible-ref">${esc(lesson.reference)}</p><p class="bajada">Busca el pasaje en una Biblia Reina-Valera 1960. Lee los versículos principales y narra el resto con palabras sencillas.</p><button class="suelto section-action" type="button" data-mark="bible"></button></section>
<section class="banda video-section" id="video"><h2>Video de la historia</h2>${bloqueVideo}<button class="suelto section-action" type="button" data-mark="video"></button></section>
<section class="banda corte sol learned"><h2>¿Qué aprendimos?</h2><p class="bajada">Verdades para repetir juntos.</p><ul class="takeaways">${lesson.takeaways.map(x=>`<li>${esc(sinEmoji(x))}</li>`).join('')}</ul></section>
<section class="banda"><h2>Preguntas para conversar</h2><ol class="questions">${lesson.questions.map(q=>`<li>${esc(q)}</li>`).join('')}</ol>${edades('Pregunta de una en una. Vale responder señalando la ilustración, con un gesto o con una sola palabra.','Pídeles el porqué de su respuesta y que busquen el pasaje en su propia Biblia.')}</section>
<section class="banda corte cielo quiz-section" id="quiz"><h2>Mini quiz</h2><div id="quizRoot"></div></section>
<section class="banda activity-section" id="activity"><h2>Actividad: ${esc(lesson.activity.title)}</h2><p class="bajada">Es un juego sobre la historia, no texto bíblico. Toca cada parte cuando el grupo la complete.</p><div class="activity-list">${lesson.activity.steps.map((s,i)=>`<button class="activity-step" type="button" data-activity="${i}" aria-pressed="false">${esc(s)}</button>`).join('')}</div><p class="activity-progress" id="activityProgress" role="status" aria-live="polite"></p>${edades('Dales el paso más sencillo y algo que hacer con las manos. Celebra el intento, no el resultado.','Deja que dirijan un paso y expliquen al grupo qué aprendieron de la historia.')}</section>
<section class="banda corte sol memory-card"><h2>Versículo para memorizar</h2><blockquote>“${esc(lesson.memory.text)}${/[.!?]$/.test(lesson.memory.text)?"":"."}”</blockquote><p>${esc(lesson.memory.reference)}, RVR1960${lesson.memory.excerpt?" (fragmento)":""}. <a class="verse-source" href="${lesson.memory.sourceUrl}" target="_blank" rel="noopener noreferrer">Leer el versículo completo</a></p><p class="fila memory-actions"><button class="boton oscuro" type="button" id="memoryMode">Memorizar</button><button class="suelto" type="button" id="copyVerse">Copiar</button><button class="suelto" type="button" id="printVerse">Imprimir</button></p></section>
<section class="banda"><h2>Momento de oración</h2><p class="prayer">${esc(lesson.prayer)}</p><p class="bajada">Es una oración sugerida, no una cita bíblica. Pueden usar sus propias palabras.</p></section>
<section class="banda print-section"><h2>Para imprimir</h2><ul class="imprimir"><li><a href="/printables.html?leccion=${lesson.id}&hoja=pequenos">Dibujo y trazos, 3 a 5 años</a> Marco para dibujar, colorear y repasar caminos.</li><li><a href="${lesson.printable}">Las seis hojas de esta clase</a> Guía, actividad, tarjetas, preguntas y hoja familiar.</li><li><button class="suelto" type="button" id="printPage">Esta página</button> Historia, preguntas y versículo.</li></ul></section>
<section class="banda corte hoja finish"><h2>¿Terminaron la clase?</h2><p class="bajada">Cuando Historia, Biblia, Video, Actividad y Quiz estén completos, celebren lo que aprendieron.</p><p><button class="boton finish-button" type="button" id="finishClass" disabled>¡Terminé mi clase!</button></p><p class="sync-note" id="syncNote"></p><div class="celebration" id="celebration"><b>¡Clase completada!</b><p>Ganaste 10 Semillitas.</p></div></section>
<nav class="vecinas" aria-label="Otras clases">${prev?`<a href="/lecciones/${prev.slug}/"><small>Clase anterior</small>${esc(prev.title)}</a>`:'<span></span>'}${next?`<a href="/lecciones/${next.slug}/"><small>Clase siguiente</small>${esc(next.title)}</a>`:'<a href="/lecciones/"><small>Volver a</small>Todas las clases</a>'}</nav>
</main><footer class="pie"><p>Semillitas de Fe. Creado por Gerardo Sosa.</p><nav aria-label="Información del sitio"><a href="/maestros/">Guía del maestro</a><a href="/acerca.html">Acerca de</a><a href="/privacidad.html">Privacidad</a><a href="/terminos.html">Términos</a><a href="/contacto.html">Contacto</a></nav></footer>`;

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
  document.querySelectorAll('[data-mark]').forEach(b=>{const yes=!!state.parts[b.dataset.mark];b.textContent=({story:['Marcar la historia como contada','✓ Historia contada'],bible:['Marcar la lectura como hecha','✓ Lectura hecha'],video:['Marcar el video como visto','✓ Video visto']}[b.dataset.mark])[yes?1:0];b.classList.toggle('done',yes)});
  if(state.completed){document.getElementById('celebration').classList.add('show')}
}
function mark(part){state.parts[part]=true;save();renderProgress()}
// Modo clase: agranda el texto para proyectar y recuerda la preferencia.
{
  const cmButton=document.getElementById('classModeToggle');
  const setClassMode=on=>{
    document.body.classList.toggle('class-mode',on);
    cmButton.setAttribute('aria-pressed',String(on));
    cmButton.textContent=on?'Salir del modo clase':'Modo clase';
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
function renderQuiz(){if(qi>=lesson.quiz.length){quizRoot.innerHTML=`<div class="quiz-result"><strong>${score} de ${lesson.quiz.length}</strong><p>${score===lesson.quiz.length?'¡Excelente! Recordaste toda la historia.':'¡Muy bien! Repasen juntos las respuestas.'}</p></div>`;mark('quiz');return}const q=lesson.quiz[qi];quizRoot.innerHTML=`<div class="quiz-card"><div class="quiz-meta">Pregunta ${qi+1} de ${lesson.quiz.length}</div><h3>${esc(q.question)}</h3><div class="quiz-options">${q.options.map((o,i)=>`<button class="quiz-option" data-answer="${i}">${esc(o)}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite"></p><button class="boton oscuro" type="button" id="nextQuestion" hidden>Siguiente</button></div>`;answered=false;quizRoot.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));}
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
  e.currentTarget.textContent=await copyText(text)?'Copiado':'No se pudo copiar';
};
document.getElementById('memoryMode').onclick=e=>{const card=e.currentTarget.closest('.memory-card'),quote=card.querySelector('blockquote');quote.dataset.full ||= quote.textContent;quote.textContent=quote.textContent.includes('_____')?quote.dataset.full:quote.dataset.full.split(' ').map((w,i)=>i%3===2?'_____':w).join(' ');e.currentTarget.textContent=quote.textContent.includes('_____')?'Mostrar todo':'Memorizar'};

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
