'use strict';
/* Woorden · puntos, racha, logros y puntos débiles */

const COIN_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M6.5 9.5h11M6.5 14.5h11M9.5 6.5v11M14.5 6.5v11"/></svg>';
const FLAME_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 3.2-.5 5.1-2 6.8C8.5 10.5 7 12.2 7 15a5 5 0 0 0 10 0c0-2-1-3.6-2-4.6.2 1.6-.4 2.9-1.6 3.4.5-2.6-.4-5.4-1.4-7.2C11.4 5 11.9 3.4 12 2z"/></svg>';
const CUP_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3zm10 4v3a2 2 0 0 0 1-1.7V7h-1zM6 7v1.3A2 2 0 0 0 7 10V7H6z"/></svg>';
const POWER_NAMES={fifty:'50/50',hint:'Pista',time15:'+15 segundos',freeze:'Escudo de racha'};

/* ---------- avisos ---------- */
const TQ=[]; let tBusy=false;
function toast(t,kind){ TQ.push([t,kind]); if(!tBusy) nextToast(); }
function nextToast(){
  const x=TQ.shift(); if(!x){ tBusy=false; return; }
  tBusy=true;
  const f=H('div.toast'+(x[1]?'.'+x[1]:''),{text:x[0]}); $('toasts').appendChild(f);
  setTimeout(()=>{ f.classList.add('out'); setTimeout(()=>{ f.remove(); nextToast(); },220); },2100);
}
function fly(t,crit){ const f=H('span.fly'+(crit?'.crit':''),{text:t}); document.body.appendChild(f); setTimeout(()=>f.remove(),950); }

/* ---------- cabecera ---------- */
function hud(){
  ensureDay();
  const i=levelOf(S.xp), lo=LEVELS[i][0], hi=LEVELS[i+1]?LEVELS[i+1][0]:lo;
  $('lvlName').textContent=LEVELS[i][1];
  $('lvlNum').textContent='Nivel '+(i+1);
  $('xpFill').style.width=(LEVELS[i+1]?clamp((S.xp-lo)/(hi-lo)*100,0,100):100)+'%';
  const n=streakNow(); $('streakN').textContent=n; $('streak').classList.toggle('off',!n);
  $('streak').classList.toggle('today',S.streak.last===T());
  const me=$('meBtn'); if(me) me.textContent=S.me?initials(S.me.name):'?';
  if(typeof homeRing==='function') homeRing();
}
const initials=n=>{ const p=String(n||'').trim().split(/\s+/); return ((p[0]||'?')[0]+(p[1]?p[1][0]:(p[0]||'')[1]||'')).toUpperCase(); };
function addCoins(){}
function award(n){
  n=Math.round(n); if(n<=0) return 0;
  ensureDay(); const lv0=levelOf(S.xp);
  S.xp+=n; S.day.xp+=n; logDay().x+=n; if(R) R.xp+=n;
  const lv1=levelOf(S.xp);
  if(lv1>lv0){ sfx('level'); toast('Nivel '+(lv1+1)+': '+LEVELS[lv1][1],'gold'); if(R) R.levelUp=lv1; }
  if(!S.day.done&&S.day.xp>=goalXp()){
    const t=T();
    S.day.done=true;
    S.streak.n=(S.streak.last===t-1)?S.streak.n+1:(S.streak.last===t?S.streak.n:1);
    S.streak.last=t; S.life.maxStreak=Math.max(S.life.maxStreak||0,S.streak.n);
    toast('Mínimo de hoy cumplido · racha de '+S.streak.n+(S.streak.n===1?' día':' días'),'gold');
    /* cada día que cumples el mínimo se abre un capítulo nuevo de la historia */
    if(STORY.length&&S.story.lu!==t&&S.story.u<STORY.length&&S.story.done[STORY[S.story.u-1].id]){ S.story.u++; S.story.lu=t; toast('Capítulo nuevo de la historia: '+STORY[S.story.u-1].t,'gold'); }
    if(R) R.goal=true;
  }
  save(); hud(); fly('+'+n);
  return n;
}

/* ---------- dónde fallas ---------- */
function stat(cat,good){
  if(!cat) return;
  const s=S.stats[cat]||(S.stats[cat]={ok:0,bad:0});
  if(good) s.ok++; else s.bad++;
  if(s.ok+s.bad>40){ s.ok*=0.8; s.bad*=0.8; }
}
const PTIPS={
 basis:'En las preguntas, el verbo va justo detrás de la palabra interrogativa: Waar woon je? Hoe oud ben je? Y la edad va con zijn, nunca con hebben.',
 gustos:'graag (me gusta) → liever (prefiero) → het liefst (lo que más). Siempre detrás del verbo conjugado: Ik zwem graag.',
 opinar:'Tras dat, omdat u of, todos los verbos al final. Y hay fórmulas fijas: het met iemand eens zijn, gelijk hebben.',
 conectores:'Si la frase empieza por algo que no es el sujeto (daarom, eigenlijk, una subordinada…), el verbo va justo después. want, maar, en y of no cambian nada.',
 separ:'En presente y pasado de frase principal, el prefijo se va al final (ik bel je op). Con modal, en subordinada y en participio vuelve a pegarse: opbellen, opbel, opgebeld. Con te, en medio: op te bellen.',
 neg:'niet va hacia el final, pero delante de: el prefijo separable, el infinitivo o participio, los adjetivos y los complementos con preposición. Delante de un sustantivo sin artículo definido, geen.',
 reflex:'El pronombre reflexivo va justo detrás del verbo conjugado; con inversión, detrás del sujeto: Morgen voel ik me beter. El perfecto, siempre con hebben.',
 orden:'El verbo conjugado va siempre en segundo lugar. Si empiezas por tiempo, lugar o un conector como daarom, el sujeto pasa detrás del verbo. En el medio: tiempo, modo, lugar.',
 subord:'Tras dat, omdat, als, toen, hoewel, of, voordat… todos los verbos van al final. Si la subordinada va primero, la principal empieza por el verbo.',
 tiempos:'Perfecto = hebben/zijn en segundo lugar + participio al final. Para contar una historia paso a paso, imperfecto. El pluscuamperfecto, solo para lo que pasó antes.',
 cuant:'alles (cosas) · alle + plural · allemaal (suelto) · iedereen (personas, verbo en singular) · de hele dag (entero) · elke dag (cada).'
};
const CATS={
 dehet:{label:'Artículos de / het',tip:'Lo que no falla: todos los diminutivos (-je) son het; los plurales, siempre de; casi todo en -ing, -heid y -tie es de; en -um, -ment y las que empiezan por ge- o be- suelen ser het.',go:()=>play('dehet')},
 article:{label:'Te comes el artículo',tip:'Al escribir pones la palabra pelada o con el artículo cambiado. Apréndelas siempre pegadas: no «huis», sino «het huis». Un par de rondas de ¿De o het? lo arreglan.',go:()=>play('dehet')},
 'verbs-irr':{label:'Verbos irregulares',tip:'Van por familias de vocal: ij→ee (schrijven, schreef), ie→oo (vliegen, vloog), i→o (drinken, dronk), e→a (geven, gaf). Apréndelos de tres en tres y en voz alta.',go:()=>play('verbs','irr')},
 'verbs-reg':{label:'Verbos regulares',tip:'Regla ’t kofschip: si la raíz acaba en t, k, f, s, ch o p, va -te / -t (werkte, gewerkt). Si no, -de / -d (woonde, gewoond).',go:()=>play('verbs','reg')},
 'verbs-sep':{label:'Verbos separables',tip:'En pasado se separan (ik belde op) y en el participio ge- va en medio (opgebeld). El prefijo lleva el acento.',go:()=>play('verbs','sep')},
 countries:{label:'Países y nacionalidades',tip:'Para tu nacionalidad usa el adjetivo: Ik ben Spaans, no Spanjaard. Casi todos acaban en -s o en -isch.',go:()=>play('countries')},
 chat:{label:'Entender preguntas',tip:'Escucha la pregunta entera y fíjate en la palabra interrogativa: hoe lang (cuánto tiempo) no es hoe oud (qué edad) ni hoeveel (cuántos).',go:()=>play('daily')},
 'num-time':{label:'Las horas',tip:'half drie = 2:30, media PARA las tres. tien voor half drie = 2:20. kwart voor drie = 2:45.',go:()=>play('numbers')},
 'num-num':{label:'Los números',tip:'La unidad va primero: zevenenveertig = siete-y-cuarenta = 47. Las decenas están al final de la palabra.',go:()=>play('daily')},
 pairs:{label:'Vocales largas y cortas',tip:'Una vocal escrita doble suena larga (maan), una sola en sílaba cerrada suena corta y seca (man). Y uu, oe, eu y ui son cuatro sonidos distintos: huur, hoer, deur, huis.',go:()=>play('pairs')}
};
function catInfo(cat){
  if(CATS[cat]) return CATS[cat];
  if(cat.slice(0,2)==='w:'){
    const k=cat.slice(2); if(!THEMES[k]) return null;
    return {label:'Vocabulario · '+THEMES[k].n,tip:'Haz este tema en Practicar. Las palabras que falles vuelven al día siguiente, y luego cada vez más espaciadas hasta que se te queden.',go:()=>play('theme',k)};
  }
  if(cat.slice(0,2)==='g:'){
    const k=cat.slice(2), sk=SK[k]; if(!sk) return null;
    return {label:sk.grp==='prep'&&k!=='prep'?'Preposición «'+sk.n+'»':sk.n,tip:sk.tip,go:()=>sk.grp==='prep'?play('block','prep'):play('gram',k)};
  }
  if(cat.slice(0,4)==='puz:'){
    const k=cat.slice(4); if(!PUZ[k]) return null;
    return {label:'Frases · '+PUZ[k][0],tip:PTIPS[k]||'',go:()=>play('puzzle',k)};
  }
  if(cat==='listen') return {label:'Entender frases de oído',tip:'Escucha la frase entera antes de mirar las opciones, y repítela en voz alta. Si se te escapa, pulsa «Más despacio».',go:()=>play('daily')};
  return null;
}
function weaknesses(){
  return Object.entries(S.stats).map(([cat,s])=>{ const n=s.ok+s.bad; return {cat,n,pct:s.bad/Math.max(1,n),rate:(s.bad+1)/(n+2)}; })
    .filter(x=>x.n>=5&&x.rate>=0.25&&catInfo(x.cat)).sort((a,b)=>b.rate-a.rate).slice(0,3)
    .map(x=>Object.assign(x,{label:catInfo(x.cat).label}));
}

/* ---------- logros ---------- */
const lf=k=>()=>S.life[k]||0;
const nWordsSeen=()=>learned(ALLW), nWordsDone=()=>mastered(ALLW);
const ACH=[
 {id:'ok100',n:'Primeros pasos',d:'100 respuestas correctas',c:30,t:100,v:lf('ok')},
 {id:'ok1000',n:'Máquina',d:'1.000 respuestas correctas',c:120,t:1000,v:lf('ok')},
 {id:'ok5000',n:'Imparable',d:'5.000 respuestas correctas',c:300,t:5000,v:lf('ok')},
 {id:'ok20000',n:'Veinte mil leguas',d:'20.000 respuestas correctas',c:800,t:20000,v:lf('ok')},
 {id:'str3',n:'Constancia',d:'Racha de 3 días',c:40,t:3,v:lf('maxStreak')},
 {id:'str7',n:'Una semana entera',d:'Racha de 7 días',c:90,t:7,v:lf('maxStreak')},
 {id:'str30',n:'Hábito de hierro',d:'Racha de 30 días',c:400,t:30,v:lf('maxStreak')},
 {id:'str100',n:'Cien días',d:'Racha de 100 días',c:1000,t:100,v:lf('maxStreak')},
 {id:'str365',n:'Un año entero',d:'Racha de 365 días',c:3650,t:365,v:lf('maxStreak')},
 {id:'cmb15',n:'En racha',d:'Combo de 15',c:50,t:15,v:lf('maxCombo')},
 {id:'cmb30',n:'Intocable',d:'Combo de 30',c:150,t:30,v:lf('maxCombo')},
 {id:'cmb50',n:'Ni una',d:'Combo de 50',c:300,t:50,v:lf('maxCombo')},
 {id:'blz20',n:'Rayo',d:'20 aciertos en un Blitz',c:50,t:20,v:()=>S.best.blitz||0},
 {id:'blz35',n:'Relámpago',d:'35 aciertos en un Blitz',c:150,t:35,v:()=>S.best.blitz||0},
 {id:'dh30',n:'Ni de ni het',d:'30 aciertos en una ronda de ¿De o het?',c:80,t:30,v:()=>S.best.dehet||0},
 {id:'vb25',n:'Conjugador',d:'25 verbos con las cuatro formas bien',c:70,t:25,v:lf('verbs')},
 {id:'vbAll',n:'Rey de los verbos',d:'Dominar los '+VERBS.length+' verbos',c:600,t:VERBS.length,v:()=>mastered(VERBS,v=>'v:'+v[0])},
 {id:'land',n:'Ciudadano del mundo',d:'Dominar los '+LANDEN.length+' países',c:250,t:LANDEN.length,v:()=>mastered(LANDEN,l=>'c:'+l[1])},
 {id:'puz30',n:'Arquitecto',d:'30 frases montadas a la primera',c:90,t:30,v:lf('puzFirst')},
 {id:'puz150',n:'Maestro de obras',d:'150 frases montadas a la primera',c:250,t:150,v:lf('puzFirst')},
 {id:'time20',n:'Reloj holandés',d:'20 horas acertadas de oído',c:60,t:20,v:lf('times')},
 {id:'s100',n:'Cien palabras',d:'100 palabras vistas',c:60,t:100,v:nWordsSeen},
 {id:'s500',n:'Quinientas',d:'500 palabras vistas',c:200,t:500,v:nWordsSeen},
 {id:'s1000',n:'Mil palabras',d:'1.000 palabras vistas',c:400,t:1000,v:nWordsSeen},
 {id:'m100',n:'Cien dominadas',d:'100 palabras dominadas',c:120,t:100,v:nWordsDone},
 {id:'m500',n:'Medio diccionario',d:'500 palabras dominadas',c:400,t:500,v:nWordsDone},
 {id:'m1000',n:'Diccionario andante',d:'1.000 palabras dominadas',c:900,t:1000,v:nWordsDone},
 {id:'g5',n:'Gramático',d:'5 destrezas de gramática dominadas',c:150,t:5,v:()=>skillsDone()},
 {id:'g15',n:'Taalunie',d:'15 destrezas de gramática dominadas',c:500,t:15,v:()=>skillsDone()},
 {id:'gop',n:'Op en top',d:'Dominar la preposición op',c:120,t:1,v:()=>skillState('prep:op').done?1:0},
 {id:'st7',n:'Lector',d:'7 capítulos de la historia',c:80,t:7,v:()=>Object.keys(S.story.done).length},
 {id:'stAll',n:'Fin de temporada',d:'Toda la primera temporada',c:300,t:Math.max(1,STORY.length),v:()=>Object.keys(S.story.done).length},
 {id:'lvl5',n:'Buurman',d:'Llegar al nivel 5',c:100,t:5,v:()=>levelOf(S.xp)+1},
 {id:'lvl10',n:'Kaaskop',d:'Llegar al nivel 10',c:400,t:10,v:()=>levelOf(S.xp)+1},
 {id:'lvl15',n:'Koning van de polder',d:'Llegar al nivel máximo',c:1500,t:15,v:()=>levelOf(S.xp)+1},
 {id:'ses10',n:'Ya es costumbre',d:'10 sesiones diarias completadas',c:60,t:10,v:lf('sessions')},
 {id:'ses100',n:'Cien sesiones',d:'100 sesiones diarias completadas',c:500,t:100,v:lf('sessions')},
];
const skillsDone=()=>SKEYS.filter(id=>id!=='prep'&&skillState(id).done).length;
let achT=0;
function ev(){ checkAch(); }
function checkAch(force){
  const now=Date.now(); if(!force&&now-achT<1500) return; achT=now;
  const got=[];
  ACH.forEach(a=>{ if(!S.ach[a.id]&&a.v()>=a.t){ S.ach[a.id]=T(); got.push(a); } });
  if(!got.length) return;
  toast(got.length===1?'Logro: '+got[0].n:got.length+' logros nuevos','gold');
  save();
}

/* ---------- ventana flotante ---------- */
function openModal(node,opts){
  const m=$('modal'); m.innerHTML=''; m.hidden=false; m.className='modal'+(opts&&opts.cls?' '+opts.cls:'');
  const box=H('div.mbox',null,node); m.appendChild(box);
  m.onclick=e=>{ if(e.target===m&&!(opts&&opts.sticky)) closeModal(); };
  return box;
}
function closeModal(){ const m=$('modal'); m.hidden=true; m.innerHTML=''; if(typeof afterModal==='function'){ const f=afterModal; afterModal=null; f(); } }
let afterModal=null;
const CORNER='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M2 2c14 0 22 4 26 12-6-3-11-3-15 0 5 1 8 4 9 9-4-4-8-5-12-3 1-7-2-12-8-18z" fill="currentColor"/><circle cx="6" cy="6" r="2.2" fill="currentColor"/></svg>';

/* ---------- colores que ya tuvieras de antes ---------- */
const SKINS=[['delft','Delft'],['polder','Pólder'],['oranje','Koningsdag'],['tulp','Tulipán'],['gracht','Gracht'],['goud','Gouden Eeuw']];
function applySkin(){ if(S.skin&&S.skin!=='delft') document.documentElement.dataset.skin=S.skin; else delete document.documentElement.dataset.skin; }

/* ---------- escudo de racha (si te quedaba alguno) ---------- */
function applyFreeze(){
  const t=T();
  if(S.streak.n>0&&S.streak.last===t-2&&(S.inv.freeze||0)>0){
    S.inv.freeze--; S.streak.last=t-1; save();
    setTimeout(()=>toast('Escudo de racha usado: tu racha de '+S.streak.n+' días sigue viva','gold'),800);
  }
}
