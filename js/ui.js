'use strict';
/* Woorden · pantallas: Hoy, Practicar, Apuntes y Liga; y el perfil (estadísticas, logros y ajustes) */

const VERSION='7.1';
let curTab='home', sheetStack=[];
const TABS=['home','practice','notes','league'];
const RENDERERS=()=>({home:renderHome,practice:renderPractice,notes:renderNotes,league:renderLeague});
function showTab(name){
  curTab=name; closeSheet();
  TABS.forEach(t=>{ $('tab-'+t).hidden=t!==name; $('nav-'+t).classList.toggle('on',t===name); });
  window.scrollTo(0,0);
  RENDERERS()[name]();
  hud();
  if(name==='league'&&S.me&&Date.now()-LG.at>60000) loadLeague().catch(()=>{});
}
function refreshUI(){ hud(); if(sheetStack.length) rebuildSheet(); RENDERERS()[curTab](); }
function leavePlay(){ $('play').hidden=true; $('end').hidden=true; document.body.classList.remove('playing'); refreshUI(); }
/* subpáginas: se apilan, y «atrás» vuelve a la anterior */
function openSheet(title,build){
  if(sheetStack.length) sheetStack[sheetStack.length-1].y=$('sheet').scrollTop;
  sheetStack.push({title,build,y:0}); renderSheet(0);
}
function renderSheet(y){
  const top=sheetStack[sheetStack.length-1]; if(!top){ $('sheet').hidden=true; return; }
  $('sheetTitle').textContent=top.title; const b=$('sheetBody'); b.innerHTML=''; top.build(b);
  $('sheet').hidden=false; $('sheet').scrollTop=y||0;
}
function rebuildSheet(){ renderSheet($('sheet').scrollTop); }
function backSheet(){ sheetStack.pop(); const top=sheetStack[sheetStack.length-1]; if(top) renderSheet(top.y||0); else closeSheet(); }
function closeSheet(){ sheetStack=[]; $('sheet').hidden=true; }
const bar=(pct,cls)=>H('div.bar'+(cls?'.'+cls:''),null,H('i',{style:'width:'+clamp(pct*100,0,100)+'%'}));
const bar2=(a,b)=>H('div.bar.two',null,H('i.b',{style:'width:'+clamp(b*100,0,100)+'%'}),H('i',{style:'width:'+clamp(a*100,0,100)+'%'}));
const pl=(n,one,many)=>n+' '+(n===1?one:many);
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const skName=id=>{ const s=SK[id]; if(!s) return id; return s.grp==='prep'&&id!=='prep'?(s.n==='Las demás'?'otras preposiciones':'la preposición «'+s.n+'»'):s.n; };

const avatar=(name,cls)=>H('span.av2'+(cls?'.'+cls:''),{text:initials(name)});
/* tarjeta para entrar a algo: título, una línea y, si hace falta, una barra */
function tile(title,sub,pct,go,c,wide){
  return H('button.tile2'+(wide?'.wide':''),{type:'button',onclick:go},
    H('span.t2-t',{text:title}),sub?H('span.t2-s',{text:sub}):null,
    pct==null?null:H('span.t2-bar',null,H('i',{style:'width:'+clamp(pct*100,0,100)+'%'})));
}
function rowItem(title,sub,pctDone,pctSeen,onGo,extra,cls){
  return H('div.rowitem'+(cls?'.'+cls:''),null,
    H('button.ri-main',{type:'button',onclick:onGo},H('span.ri-t',{text:title}),sub?H('span.ri-s',{text:sub}):null,pctDone==null?null:bar2(pctDone,pctSeen==null?pctDone:pctSeen)),
    extra||null);
}

/* ======================= HOY ======================= */
function greeting(){ const h=new Date().getHours(); return h<6?'Goedenacht':h<12?'Goedemorgen':h<18?'Goedemiddag':'Goedenavond'; }
const LV_NAMES=['','Lo imprescindible','El día a día','Muy frecuentes','Frecuentes','Para ampliar','Más concretas','Poco frecuentes','Especializadas'];
/* las cosas que tienen niveles, en el orden en que se enseñan */
const TRACK_ROWS=()=>['w','v'].concat(trackLevel('v')>=3||seen(wkey(XSEQ[0]))?['x']:[]).concat(['c','e','u']);
/* quién ha cumplido hoy: una fila de caras */
function todayStrip(){
  if(!S.me) return H('button.joincard',{type:'button',onclick:askProfile},H('b',{text:'Ponle nombre a tu perfil'}),H('span',{text:'Para guardar tu progreso y entrar en la liga con tus amigos'}));
  const rows=leagueRows();
  const box=H('button.todaycard',{type:'button',onclick:()=>showTab('league'),'aria-label':'Ver la liga'});
  box.appendChild(H('span.td-k',{text:rows.length>1?'Hoy han cumplido':'Tu liga'}));
  const line=H('span.td-row');
  rows.forEach(r=>line.appendChild(H('span.td-p'+(r.today?'.done':''),null,avatar(r.name,r.today?'ok':''),H('small',{text:r.me?'Tú':r.name}),H('em',{text:r.today?'Hecho':(r.dayR?r.dayR+' de '+ROUNDS:'Aún no')}))));
  if(rows.length<2) line.appendChild(H('span.td-p.hint',null,H('small',{text:'Pasa el enlace de la app a tus amigos: cuando entren con su nombre, saldrán aquí.'})));
  box.appendChild(line);
  return box;
}
/* una fila de «por dónde vas»: nivel y dominadas de ese nivel */
function trackRow(t,go){
  const i=levelInfo(t), last=i.l===i.max&&i.m===i.n;
  return H('button.pg',{type:'button',onclick:go},
    H('div.pg-h',null,H('span',{text:TRACKS[t].n}),H('b',{text:'Nivel '+i.l+' de '+i.max})),
    bar2(i.n?i.m/i.n:0,i.n?i.s/i.n:0),
    H('small',{text:last?'Todo dominado.':i.m+' de '+i.n+' dominadas'+(t==='w'?' · '+LV_NAMES[i.l]:'')+'. Al dominarlas todas, pasas al nivel '+(i.l+1)+'.'}));
}
function gramRow(){
  const b=gramBlock(), cur=curLesson(), ids=b?blockIds(b):LKEYS, ok=ids.filter(lesPassed).length;
  const sub=!b?'Todos los bloques terminados. Siguen saliendo de repaso.':(cur?'Ahora: '+LES[cur].n:'Todas aprobadas: te falta el examen del bloque.');
  return H('button.pg',{type:'button',onclick:()=>{ PR.tab='gram'; showTab('practice'); }},
    H('div.pg-h',null,H('span',{text:'Gramática'}),H('b',{text:b?'Bloque '+b+' · '+ok+' de '+ids.length:'B1+ terminado'})),
    bar(ids.length?ok/ids.length:1,'good'),H('small',{text:sub}));
}
const trackGo=t=>()=>{ if(t==='w'){ PR.tab='voc'; showTab('practice'); } else play({v:'verbs',x:'xverb',c:'countries',e:'expr',u:'util'}[t]); };
function renderHome(){
  ensureDay();
  const el=$('tab-home'); el.innerHTML='';
  dayCheck();
  const r=roundsToday(), done=S.day.done, p=planDaily(), sn=streakNow();
  el.appendChild(H('p.hi',{text:greeting()+(S.me?', '+S.me.name:'')+'!'}));
  /* la ronda del día */
  const L=p.gram.main?LES[p.gram.main]:null;
  const nv=p.verbs.nw.length+p.verbs.rv.length+(p.xv?p.xv.nw.length+p.xv.rv.length:0);
  const hero=H('section.dayc'+(done?'.done':''));
  hero.append(
    H('div.dayc-top',null,
      H('h1',{text:done?'Hoy, cumplido':'Ronda '+(r+1)+' de '+ROUNDS}),
      H('span.pips',{role:'img','aria-label':Math.min(r,ROUNDS)+' de '+ROUNDS+' rondas hechas'},[0,1].map(i=>H('i'+(i<r?'.on':''))))),
    H('p.dayc-sub',{text:done?'Racha de '+sn+(sn===1?' día':' días')+'. Cada ronda de más suma puntos para la liga.':(r?'Una ronda más y cumples el día.':'Con dos rondas al día mantienes la racha.')}),
    H('ul.dayc-list',null,
      H('li',null,H('span',{text:'Palabras'}),H('b',{text:(p.news.length?pl(p.news.length,'nueva','nuevas')+' y ':'')+p.revs.length+' de repaso'})),
      H('li',null,H('span',{text:'Tres de cada'}),H('b',{text:(nv?'verbos, ':'')+'países, expresiones y palabras útiles'})),
      L?H('li',null,H('span',{text:'Gramática'}),H('b',{text:L.n})):null),
    H('button.btn.solid.big.playbtn',{type:'button',text:done?'Otra ronda':'Jugar',onclick:()=>play('daily')}));
  el.appendChild(hero);
  el.appendChild(todayStrip());
  /* examen de bloque pendiente */
  const gb=gramBlock();
  if(gb&&blockReady(gb)) el.appendChild(H('button.rowcard.test',{type:'button',onclick:()=>play('exam',gb)},
    H('span.rc-t',{text:'Examen del bloque '+gb}),H('span.rc-s',{text:'Has aprobado todas sus lecciones. 20 preguntas; con '+EXAM_OK+' bien se abre el siguiente bloque.'}),H('span.rc-x',{text:'Empezar'})));
  /* los domingos: la prueba de la semana */
  if(isTestDay()&&learned(ALLW)>=10){
    const t=testDone();
    el.appendChild(H('button.rowcard.test',{type:'button',onclick:()=>t?toast('Ya está hecha: '+t.s+' de '+t.n+'.'):play('test')},
      H('span.rc-t',{text:'Prueba de la semana'}),H('span.rc-s',{text:t?'Hecha: '+t.s+' de '+t.n:'20 preguntas de lo de esta semana, todo escrito. Solo hoy.'}),H('span.rc-x',{text:t?'Hecha':'Empezar'})));
  }
  el.appendChild(H('button.rowcard',{type:'button',onclick:()=>play('blitz')},
    H('span.rc-t',{text:'Blitz 60'}),H('span.rc-s',{text:'Un minuto contra el reloj, con lo que ya has visto'}),H('span.rc-x',{text:'Récord '+(S.best.blitz||0)})));
  /* por dónde vas */
  const lv=levelOf(S.xp), next=LEVELS[lv+1];
  const prog=H('section.prog');
  prog.appendChild(H('h2',{text:'Por dónde vas'}));
  prog.appendChild(H('p.prog-s',{text:'Dominada = escrita bien en 3 días distintos o en 5 rondas. Un nivel se pasa dominándolo entero.'}));
  TRACK_ROWS().forEach(t=>prog.appendChild(trackRow(t,trackGo(t))));
  prog.appendChild(gramRow());
  prog.appendChild(H('div.pg',null,H('div.pg-h',null,H('span',{text:'Puntos · '+LEVELS[lv][1]}),H('b',{text:fmt(S.xp)})),bar(next?(S.xp-LEVELS[lv][0])/(next[0]-LEVELS[lv][0]):1),H('small',{text:next?'Faltan '+fmt(next[0]-S.xp)+' para '+next[1]+'.':'Nivel máximo.'})));
  el.appendChild(prog);
}

/* ======================= PRACTICAR ======================= */
const PR={tab:'voc'};
function renderPractice(){
  const el=$('tab-practice'); el.innerHTML='';
  el.appendChild(H('h1.pagetitle',{text:'Practicar'}));
  el.appendChild(H('p.pagesub',{text:'Para ir más allá de las rondas del día. Lo que domines aquí cuenta en todo.'}));
  const seg=H('div.seg.wide',null,[['voc','Vocabulario'],['gram','Gramática']].map(x=>H('button'+(PR.tab===x[0]?'.on':''),{type:'button',text:x[1],onclick:()=>{ PR.tab=x[0]; renderPractice(); }})));
  el.appendChild(seg);
  if(PR.tab==='voc') practiceVocab(el); else practiceGram(el);
}
const lvSub=t=>{ const i=levelInfo(t); return 'Nivel '+i.l+' · '+i.m+' de '+i.n+' dominadas'; };
const lvPct=t=>{ const i=levelInfo(t); return i.n?i.m/i.n:0; };
function practiceVocab(el){
  /* el tema que toca */
  const rec=recTheme();
  if(rec){
    const l=themeLevel(rec), ws=themeSeq(rec).filter(w=>w.lv===l);
    el.appendChild(H('button.reccard',{type:'button',onclick:()=>play('theme',rec)},
      H('span.rec-k',{text:'Te toca'}),H('span.rec-t',{text:THEMES[rec].n+' · nivel '+l}),H('span.rec-s',{text:'3 palabras nuevas y 7 de repaso · '+mastered(ws)+' de '+ws.length+' dominadas'}),H('span.rec-go',{text:'Empezar'})));
  }
  const grid=H('div.tgrid');
  grid.append(
    tile('Verbos',lvSub('v'),lvPct('v'),()=>play('verbs')),
    tile('Países',lvSub('c'),lvPct('c'),()=>play('countries')),
    tile('Expresiones',lvSub('e'),lvPct('e'),()=>play('expr')),
    tile('Palabras útiles',lvSub('u'),lvPct('u'),()=>play('util')),
    tile('Verbos con preposición',lvSub('x'),lvPct('x'),()=>play('xverb'),null,true));
  const fails=failWords();
  if(fails.length) grid.appendChild(tile('Mis fallos',pl(fails.length,'palabra que se te resiste','palabras que se te resisten'),null,()=>play('fails'),null,true));
  if(THEMES.mias&&THEMES.mias.w.length) grid.appendChild(tile('Mis palabras',learned(THEMES.mias.w)+' de '+THEMES.mias.w.length+' vistas',null,()=>play('theme','mias'),null,true));
  el.appendChild(grid);
  el.appendChild(H('h2.sec',{text:'Por temas'}));
  themeList().forEach(t=>{
    el.appendChild(rowItem(t.n,'Nivel '+t.l+' · '+t.m+' de '+t.at+' dominadas · '+t.ws.length+' palabras en total',t.at?t.m/t.at:0,t.at?t.ws.filter(w=>w.lv===t.l&&seen(w.k)).length/t.at:0,()=>play('theme',t.k),t.k===rec?H('span.badge',{text:'Te toca'}):null));
  });
  el.appendChild(H('p.sheetnote',{text:'Cada tema tiene sus niveles: cuando dominas todas las palabras de un nivel del tema, pasas al siguiente. Cada ronda, 3 nuevas y 7 de repaso.'}));
}
/* el camino de lecciones, por bloques */
function lesState(id){
  const g=glPeek(id);
  if(lesDone(id)) return {k:'done',t:'Dominada'};
  if(g.ok) return {k:'ok',t:'Aprobada · escrita bien '+Math.min(NEED_TW,g.tw||0)+' de '+NEED_TW+' días'};
  if(id===curLesson()) return {k:'cur',t:g.n?'Por aquí vas · '+Math.round(lesAcc(id)*100)+' % de acierto':'Por aquí vas'};
  return {k:'new',t:g.n?Math.round(lesAcc(id)*100)+' % de acierto':'Pendiente'};
}
const BLOCK_SUB={'A1':'Lo básico para hablar','A2':'Contar lo que has hecho','B1':'Explicar, opinar y unir frases','B1+':'Sonar natural'};
function lessonRows(el,onOpen,withExam){
  GBLOCKS.forEach(b=>{
    const ids=blockIds(b), ok=ids.filter(lesPassed).length;
    el.appendChild(H('div.blk-h',null,H('span.tag',{text:b}),H('b',{text:BLOCK_SUB[b]}),H('small',{text:ok+' de '+ids.length+(examPassed(b)?' · examen aprobado':'')})));
    ids.forEach(id=>{
      const L=LES[id], st=lesState(id);
      el.appendChild(H('button.lesrow.'+st.k,{type:'button',onclick:()=>onOpen(id)},
        H('span.lr-n',{text:String(LKEYS.indexOf(id)+1)}),H('span.lr-b',null,H('b',{text:L.n}),H('small',{text:st.t})),
        st.k==='done'||st.k==='ok'?H('span.lr-ok',{text:'✓','aria-hidden':'true'}):null));
    });
    if(withExam){
      const ready=blockReady(b), done=examPassed(b);
      el.appendChild(H('button.lesrow.exam'+(done?'.ok':(ready?'.cur':'')),{type:'button',onclick:()=>play('exam',b)},
        H('span.lr-n',{text:'★'}),H('span.lr-b',null,H('b',{text:'Examen del bloque '+b}),H('small',{text:done?'Aprobado':(ready?'Listo para hacerlo: 20 preguntas, con '+EXAM_OK+' bien lo apruebas':'Se abre al aprobar todas las lecciones del bloque')}))));
    }
  });
}
function sheetLesson(b,id){
  const L=LES[id], g=glPeek(id);
  b.appendChild(lessonCard(L,'Lección '+(LKEYS.indexOf(id)+1)+' de '+LKEYS.length+' · '+L.bl,true));
  b.appendChild(H('p.note-st',{text:lesDone(id)?'La tienes dominada.':(g.ok?'Aprobada. Para dominarla, respóndela bien por escrito en '+NEED_TW+' días distintos (o en '+NEED_TS+' rondas): llevas '+Math.min(NEED_TW,g.tw||0)+' días.':(g.n?'Tu acierto: '+Math.round(lesAcc(id)*100)+' % en las últimas '+Math.min(10,g.n)+'. Se aprueba con 9 de 10 y al menos '+LES_TYPED+' escritas bien.':'Todavía no la has practicado. Se aprueba con 9 de 10 y al menos '+LES_TYPED+' escritas bien.'))}));
  b.appendChild(H('button.btn.solid.big',{type:'button',text:'Practicar esta lección',onclick:()=>play('lesson',id)}));
}
function practiceGram(el){
  const cur=curLesson(), b=gramBlock();
  if(cur) el.appendChild(H('button.reccard',{type:'button',onclick:()=>play('lesson',cur)},
    H('span.rec-k',{text:'Te toca · lección '+(LKEYS.indexOf(cur)+1)+' · '+LES[cur].bl}),H('span.rec-t',{text:LES[cur].n}),H('span.rec-s',{text:'Explicación y 12 preguntas. Con 9 de 10 bien (y 4 escritas), pasas a la siguiente.'}),H('span.rec-go',{text:'Empezar'})));
  else if(b&&blockReady(b)) el.appendChild(H('button.reccard',{type:'button',onclick:()=>play('exam',b)},
    H('span.rec-k',{text:'Te toca'}),H('span.rec-t',{text:'Examen del bloque '+b}),H('span.rec-s',{text:'20 preguntas de todo el bloque. Con '+EXAM_OK+' bien se abre el siguiente.'}),H('span.rec-go',{text:'Empezar'})));
  lessonRows(el,id=>openSheet(LES[id].n,x=>sheetLesson(x,id)),true);
  el.appendChild(H('p.sheetnote',{text:'Puedes hacer cualquier lección, también las de bloques más adelante. En la ronda del día sale la siguiente que te queda del bloque en el que estás, y las aprobadas vuelven de repaso.'}));
}
const D={q:'',f:'all',th:'',n:80,open:null};
function dots(k){ const s=Math.min(5,stage(k)); return H('span.dots',{title:'Nivel de repaso'},[0,1,2,3,4].map(i=>H('i'+(i<s?'.on':'')))); }
function dueText(k){
  const d=dueIn(k); if(d==null) return 'Todavía no la has visto.';
  const it=S.it[k]||{}, st=isMastered(k)?'Dominada. ':(needsTyping(k)?'Aprendiendo ('+Math.min(NEED_TW,it.tw||0)+' de '+NEED_TW+' días escrita bien). ':'Aprendiendo. ');
  return st+(d<=0?'Toca repasarla hoy.':d===1?'Próximo repaso: mañana.':'Próximo repaso: dentro de '+d+' días.');
}
function sheetDict(el){
  el.appendChild(H('p.sheetnote',{text:fmt(ALLW.length)+' palabras · '+learned(ALLW)+' vistas · '+mastered(ALLW)+' dominadas'}));
  const inp=H('input.txt.search',{type:'search',placeholder:'Buscar en neerlandés o en español',value:D.q,autocomplete:'off',autocapitalize:'off',spellcheck:'false'});
  let deb=null; inp.addEventListener('input',()=>{ clearTimeout(deb); deb=setTimeout(()=>{ D.q=inp.value; D.n=80; listDict(); },160); });
  el.appendChild(inp);
  const sel=H('select.thsel',{'aria-label':'Grupo o tema'},H('option',{value:'',text:'Todas las palabras'}),
    GROUPS.map(g=>H('optgroup',{label:g.n},H('option',{value:'g:'+g.k,text:'Todos: '+g.n.toLowerCase(),selected:D.th==='g:'+g.k||null}),SUBS[g.k].map(s=>H('option',{value:s.k,text:s.n,selected:D.th===s.k||null})))));
  sel.addEventListener('change',()=>{ D.th=sel.value; D.n=80; listDict(); });
  const fl=H('div.seg',null,[['all','Todas'],['learning','Aprendiendo'],['done','Dominadas'],['new','Sin ver']].map(x=>H('button'+(D.f===x[0]?'.on':''),{type:'button',text:x[1],onclick:e=>{ D.f=x[0]; D.n=80; [...fl.children].forEach(c=>c.classList.remove('on')); e.target.classList.add('on'); listDict(); }})));
  el.append(H('div.dictctl',null,sel,H('button.btn.sm',{type:'button',text:'Añadir palabra',onclick:()=>openSheet('Añadir una palabra',sheetAdd)})),fl,H('div',{id:'dictList'}));
  listDict();
}
function listDict(){
  const box=$('dictList'); if(!box) return; box.innerHTML='';
  const q=norm(D.q);
  let list=!D.th?ALLW:(D.th.startsWith('g:')?[...new Set(SUBS[D.th.slice(2)].flatMap(s=>s.w))]:(SUBBY[D.th]?SUBBY[D.th].w:ALLW));
  if(q) list=list.filter(w=>norm(w.nl).includes(q)||norm(w.es).includes(q));
  if(D.f!=='all') list=list.filter(w=>statusOf(w.k)===D.f);
  box.appendChild(H('p.count',{text:list.length+(list.length===1?' palabra':' palabras')}));
  list.slice(0,D.n).forEach(w=>box.appendChild(wordRow(w)));
  if(list.length>D.n) box.appendChild(H('button.btn.big',{type:'button',text:'Ver más',onclick:()=>{ D.n+=120; listDict(); }}));
  if(!list.length) box.appendChild(H('p.pfoot',{text:'Nada por aquí. Prueba con otra búsqueda o añade la palabra tú mismo.'}));
}
function wordRow(w){
  const row=H('div.wrow'+(D.open===w.k?'.open':''));
  const head=H('button.wr-h',{type:'button',onclick:()=>{ D.open=D.open===w.k?null:w.k; listDict(); }},
    H('span.wr-nl',null,nlNode(w.nl)),H('span.wr-es',{text:w.es}),dots(w.k));
  row.append(head,speakBtn(w.nl,true,0.9));
  if(D.open===w.k){
    const det=H('div.wr-d');
    det.appendChild(H('p',{text:THEMES[w.th].n+' · '+dueText(w.k)}));
    if(w.nl.includes('|')) det.appendChild(H('p',{text:'También vale: '+w.nl.split('|').slice(1).join(', ')}));
    const v=w.th==='verbos'&&VERBS.find(x=>x[0]===w.nl);
    if(v) det.appendChild(H('div.forms',null,[v[0],v[2],v[3],v[4]].map(a=>H('span',{text:a.replace('|',' / ')}))),H('p',{text:'Perfecto con '+v[5]+'.'}));
    const btns=H('div.row');
    if(!isMastered(w.k)) btns.appendChild(H('button.btn.sm',{type:'button',text:'Ya me la sé',onclick:()=>{ markKnown(w.k); listDict(); }}));
    if(seen(w.k)) btns.appendChild(H('button.btn.sm.ghost',{type:'button',text:'Empezar de cero',onclick:()=>{ delete S.it[w.k]; save(); listDict(); }}));
    if(w.mine) btns.appendChild(H('button.btn.sm.ghost',{type:'button',text:'Borrar',onclick:()=>{ S.custom=S.custom.filter(c=>c[0]!==w.nl); delete S.it[w.k]; save(); loadCustom(); rebuildSheet(); }}));
    det.appendChild(btns); row.appendChild(det);
  }
  return row;
}
function sheetAdd(b){
  b.appendChild(H('p.sheetnote',{text:'Las palabras que añadas entran en tus rondas como cualquier otra. Los sustantivos, siempre con su artículo: «de fiets», «het huis».'}));
  const nl=textInput('En neerlandés, por ejemplo: de afspraak'), es=textInput('En español, por ejemplo: la cita');
  const msg=H('p.formmsg');
  const add=()=>{
    const a=nl.value.trim().replace(/\s+/g,' '), e=es.value.trim();
    if(!a||!e){ msg.textContent='Faltan las dos partes: neerlandés y español.'; return; }
    if(/[=;|]/.test(a+e)){ msg.textContent='Sin los signos = ; |'; return; }
    if(WBY[norm(a)]){ msg.textContent='«'+a+'» ya está en la lista.'; return; }
    S.custom.push([a,e]); save(true); loadCustom();
    msg.textContent='Añadida: '+a+' = '+e+'. Puedes meter otra.'; nl.value=''; es.value=''; nl.focus();
  };
  b.append(H('label.fld',null,H('span',{text:'Neerlandés'}),nl),H('label.fld',null,H('span',{text:'Español'}),es),
    H('div.row',null,H('button.btn.solid',{type:'button',text:'Añadir',onclick:add}),H('button.btn.ghost',{type:'button',text:'Escuchar',onclick:()=>say(nl.value,0.9)})),msg);
  if(S.custom.length){ b.appendChild(H('h3.sheeth',{text:'Tus palabras ('+S.custom.length+')'})); S.custom.slice().reverse().forEach(c=>b.appendChild(H('div.wrow.plain',null,H('span.wr-nl',null,nlNode(c[0])),H('span.wr-es',{text:c[1]})))); }
}

function timeText(sec){ const h=Math.floor(sec/3600), m=Math.round(sec%3600/60); return h?h+' h '+m+' min':m+' min'; }
function sheetStats(b){
  const ok=S.life.ok||0, bad=S.life.bad||0, tot=ok+bad, days=Object.values(S.log).filter(l=>l.x>0).length;
  const lv=levelOf(S.xp), next=LEVELS[lv+1];
  b.appendChild(H('div.lvcard',null,H('p.lv-k',{text:'Nivel '+(lv+1)}),H('p.lv-n',{text:LEVELS[lv][1]}),
    bar(next?(S.xp-LEVELS[lv][0])/(next[0]-LEVELS[lv][0]):1),
    H('p.lv-s',{text:fmt(S.xp)+' puntos'+(next?' · faltan '+fmt(next[0]-S.xp)+' para '+next[1]:' · nivel máximo')})));
  const st=(n,l)=>H('div.stat',null,H('b',{text:n}),H('span',{text:l}));
  b.appendChild(H('div.stats',null,
    st(streakNow(),'días de racha'),st(S.life.maxStreak||0,'mejor racha'),
    st(learned(ALLW),'palabras vistas'),st(mastered(ALLW),'palabras dominadas'),
    st(lessonsPassed()+' de '+LKEYS.length,'lecciones aprobadas'),st(ALLW.filter(w=>{ const it=S.it[w.k]; return it&&!isMastered(w.k)&&(it.tw||0)>=1; }).length,'palabras en camino (ya escritas bien un día)'),
    st(tot?Math.round(ok/tot*100)+' %':'—','de acierto'),st(timeText(S.life.secs||0),'jugando'),
    st(mastered(VERBS,v=>'v:'+v[0]),'verbos dominados'),st(mastered(LANDEN,l=>'c:'+l[1]),'países dominados'),
    st(days,'días con juego'),st(S.life.sessions||0,'rondas del día')));
  testChart(b);

  /* palabras nuevas por día */
  { const t=T(), d14=[]; for(let i=13;i>=0;i--) d14.push([t-i,(S.log[t-i]||{}).n||0]);
    const sum=d14.reduce((a,d)=>a+d[1],0), act=d14.filter(d=>d[1]>0).length;
    b.appendChild(H('h2.sec',{text:'Palabras nuevas por día'}));
    b.appendChild(H('div.stats.three',null,st(d14[13][1],'hoy'),st(act?Math.round(sum/act):0,'de media (días que juegas)'),st(fmt(learned(ALLW))+' / '+fmt(ALLW.length),'vistas en total')));
    const mx=Math.max(10,...d14.map(d=>d[1]));
    const ch=H('div.xpchart.words',{role:'img','aria-label':'Palabras nuevas por día, últimos 14 días'});
    d14.forEach(d=>ch.appendChild(H('div.xb',{title:dayLabel(d[0])+': '+d[1]+' palabras'},d[1]?H('em',{text:String(d[1])}):null,H('i.hit',{style:'height:'+(d[1]/mx*100)+'%'}),H('small',{text:String(dayDate(d[0]).getUTCDate())}))));
    b.appendChild(ch);
    /* cómo van: vistas, aprendiendo, dominadas por grupo */
    b.appendChild(H('h2.sec',{text:'Cómo vas por grupos'}));
    const rows=[['Sustantivos',[...new Set(SUBS.sust.flatMap(s=>s.w))]],['Verbos (significado)',[...new Set(SUBS.verb.flatMap(s=>s.w))]],['Adjetivos',[...new Set(SUBS.adj.flatMap(s=>s.w))]],['Palabras útiles',[...new Set(SUBS.util.flatMap(s=>s.w))]],['Expresiones',[...new Set(SUBS.expr.flatMap(s=>s.w))]]];
    rows.forEach(([n,ws])=>{ const sv=learned(ws), m=mastered(ws);
      b.appendChild(H('div.catrow',null,H('div.cr-h',null,H('span',{text:n}),H('b',{text:m+' dominadas · '+sv+' de '+ws.length+' vistas'})),
        H('div.bar2',null,H('i.m',{style:'width:'+(m/ws.length*100)+'%'}),H('i.s',{style:'width:'+((sv-m)/ws.length*100)+'%'})))); });
    b.appendChild(H('p.legend',null,H('i.lg.m'),' dominadas ',H('i.lg.s'),' vistas, aprendiéndolas'));
  }

  /* calendario */
  b.appendChild(H('h2.sec',{text:'Tus últimas semanas'}));
  const W=16, t=T(), dow=(new Date().getDay()+6)%7, goal=goalXp();
  const heat=H('div.heat',{role:'img','aria-label':'Calendario de actividad de las últimas '+W+' semanas'});
  for(let c=0;c<W;c++){ const col=H('div.hcol');
    for(let r=0;r<7;r++){ const dn=t-dow-(W-1-c)*7+r, x=dn>t?-1:((S.log[dn]||{}).x||0);
      const lvl=x<0?'f':x===0?0:x<goal*0.5?1:x<goal?2:x<goal*2?3:4;
      col.appendChild(H('i.h'+lvl,{title:x<0?'':dayLabel(dn)+': '+x+' XP'})); }
    heat.appendChild(col); }
  b.appendChild(heat);
  b.appendChild(H('p.legend',null,'Menos ',H('i.h0'),H('i.h1'),H('i.h2'),H('i.h3'),H('i.h4'),' Más puntos'));

  /* XP por día */
  b.appendChild(H('h2.sec',{text:'Puntos de los últimos 14 días'}));
  const days14=[]; for(let i=13;i>=0;i--) days14.push([t-i,(S.log[t-i]||{}).x||0]);
  const mx=Math.max(goal*1.2,...days14.map(d=>d[1]));
  const chart=H('div.xpchart',{role:'img','aria-label':'XP por día, últimos 14 días'});
  days14.forEach(d=>chart.appendChild(H('div.xb',{title:dayLabel(d[0])+': '+d[1]+' XP'},H('i'+(d[1]>=goal?'.hit':''),{style:'height:'+(d[1]/mx*100)+'%'}),H('small',{text:String(dayDate(d[0]).getUTCDate())}))));
  b.appendChild(chart);

  /* acierto por categoría */
  const cats=Object.entries(S.stats).map(([cat,s])=>({cat,n:s.ok+s.bad,ok:s.ok/Math.max(1,s.ok+s.bad),info:catInfo(cat)})).filter(c=>c.n>=5&&c.info).sort((a,b)=>a.ok-b.ok);
  b.appendChild(H('h2.sec',{text:'Dónde aciertas y dónde no'}));
  if(!cats.length) b.appendChild(H('p.pfoot',{text:'Aún no hay datos suficientes. Con un par de rondas empezará a llenarse.'}));
  cats.slice(0,10).forEach(c=>b.appendChild(H('div.catrow',null,H('div.cr-h',null,H('span',{text:c.info.label}),H('b',{text:Math.round(c.ok*100)+' %'})),bar(c.ok,c.ok<0.6?'bad':(c.ok<0.8?'mid':'good')))));

  /* curiosidades */
  b.appendChild(H('h2.sec',{text:'Curiosidades'}));
  const facts=[];
  const nem=Object.entries(S.nem||{}).filter(e=>/^[wvc]:/.test(e[0])&&!isMastered(e[0])).sort((a,b)=>b[1]-a[1])[0];
  if(nem) facts.push(['Tu némesis',first(nem[0].slice(2))+' · fallada '+nem[1]+(nem[1]===1?' vez':' veces')]);
  const longest=ALLW.filter(w=>isMastered(w.k)&&!w.nl.includes(' ')).sort((a,b)=>b.nl.length-a.nl.length)[0];
  if(longest) facts.push(['La palabra más larga que dominas',longest.nl+' ('+longest.nl.length+' letras)']);
  const hrs=Object.entries(S.life.h||{}).sort((a,b)=>b[1]-a[1])[0];
  if(hrs) facts.push(['Tu hora de jugar','De '+hrs[0]+':00 a '+((+hrs[0]+1)%24)+':00']);
  facts.push(['Respuestas en total',fmt(tot)],['Mejor combo','×'+(S.life.maxCombo||0)],['Récord en Blitz',String(S.best.blitz||0)],
    ['Verbos dominados',mastered(VERBS,v=>'v:'+v[0])+' de '+VERBS.length]);
  /* a este ritmo: palabras nuevas por día en las dos últimas semanas */
  { const t=T(); let n=0; for(let d=t-13;d<=t;d++) n+=(S.log[d]||{}).n||0; const left=ALLW.filter(w=>!seen(w.k)).length;
    if(n>=5&&left){ const days=Math.ceil(left/(n/14)), when=dayDate(t+days); facts.unshift(['A este ritmo verás todo el vocabulario',days<60?'en '+days+' días':'hacia '+MESES[when.getUTCMonth()]+' de '+when.getUTCFullYear()]); } }
  b.appendChild(H('dl.facts',null,facts.map(f=>H('div',null,H('dt',{text:f[0]}),H('dd',{text:f[1]})))));
}
function sheetAch(b){
  b.appendChild(H('p.pagesub',{text:ACH.filter(a=>S.ach[a.id]).length+' de '+ACH.length+' conseguidos'}));
  const list=ACH.map(a=>({a,got:!!S.ach[a.id],v:Math.min(a.t,a.v())})).sort((x,y)=>(y.got-x.got)||(y.v/y.a.t-x.v/x.a.t));
  const g=H('div.list');
  list.forEach(({a,got,v})=>g.appendChild(H('div.ach'+(got?'.got':''),null,H('span.achic',{html:CUP_SVG}),
    H('div.ax',null,H('div.an',{text:a.n}),H('div.ad',{text:a.d}),bar(v/a.t),H('div.ap',{text:got?'Conseguido':fmt(v)+' / '+fmt(a.t)})))));
  b.appendChild(g);
}
function onVoices(){ const top=sheetStack[sheetStack.length-1]; if(top&&top.build===sheetSettings&&$('play').hidden) rebuildSheet(); }
function sheetSettings(b){
  /* voz */
  b.appendChild(H('h2.sec',{text:'Voz'}));
  if(AUK.size){
    b.appendChild(H('div.setcol',null,H('label.chk',null,H('input',{type:'checkbox',checked:S.opt.nat!==false||null,onchange:e=>{ S.opt.nat=e.target.checked; save(); }}),' Voces naturales: tres voces grabadas que se van turnando')));
    b.appendChild(H('div.row',null,H('button.btn.sm',{type:'button',text:'Probar',onclick:()=>say('Goedemorgen! Ik ga elke dag met de fiets naar mijn werk.',1)})));
    b.appendChild(H('p.setnote',{text:'Cada frase se descarga la primera vez que suena. Sin conexión, o en las palabras que añades tú, lee la voz del móvil.'}));
    b.appendChild(H('h3.sheeth',{text:'Voz del móvil'}));
  }
  if(!window.speechSynthesis) b.appendChild(H('p.sheetnote.warn',{text:'Este navegador no puede leer en voz alta.'}));
  else if(!voices.length) b.appendChild(H('p.sheetnote.warn',{text:'No hay voz neerlandesa en este dispositivo. iPhone: Ajustes › Accesibilidad › Contenido hablado › Voces › Neerlandés (descarga una de calidad «mejorada»). Android: Ajustes › Idiomas › Salida de texto a voz › instalar neerlandés.'}));
  else{
    const sel=H('select',{'aria-label':'Voz neerlandesa'},voices.map((v,i)=>H('option',{value:i,text:v.name.replace(/Microsoft |Google /,'')+' ('+(v.lang||'').replace('_','-')+')',selected:v===voice||null})));
    sel.addEventListener('change',()=>{ voice=voices[sel.value]; S.opt.vname=voice.name; save(); hush(); sayTTS('Hallo! Zo klinkt deze stem.',1); });
    b.appendChild(H('div.setrow',null,sel,H('button.btn.sm',{type:'button',text:'Probar',onclick:()=>{ hush(); sayTTS('Goedemorgen! Ik ga elke dag met de fiets naar mijn werk.',1); }})));
    b.appendChild(H('p.setnote',{text:'Si hay varias, prueba cuál suena más natural: las que ponen «mejorada», «premium» o «natural» son las buenas.'}));
  }
  b.appendChild(H('p.setnote',{text:'¿Se entiende mal? En el iPhone: Ajustes › Accesibilidad › Contenido leído › Voces › Neerlandés, y descarga «Xander (mejorada)» o «Claire (mejorada)». Luego elígela aquí.'}));
  const rates=[[0.65,'Lenta'],[0.8,'Normal'],[0.95,'Rápida']];
  b.appendChild(H('div.setrow',null,H('span.setlbl',{text:'Velocidad'}),H('div.seg',null,rates.map(r=>H('button'+(Math.abs((S.opt.rate||0.8)-r[0])<0.01?'.on':''),{type:'button',text:r[1],onclick:()=>{ S.opt.rate=r[0]; save(); rebuildSheet(); say('Zo snel praat ik nu.',1); }})))));
  const chk=(label,key)=>H('label.chk',null,H('input',{type:'checkbox',checked:S.opt[key]||null,onchange:e=>{ S.opt[key]=e.target.checked; save(); }}),' '+label);
  b.appendChild(H('div.setcol',null,chk('Leer la respuesta en voz alta después de contestar','voice'),chk('Efectos de sonido','sfx')));

  /* copia */
  b.appendChild(H('h2.sec',{text:'Copia de seguridad'}));
  b.appendChild(H('p.setnote',{text:S.me?'Tu progreso ya se guarda solo en tu perfil. Esto es una copia extra, por si acaso.':'Sin perfil, tu progreso se guarda solo en este móvil. Copia el código de vez en cuando y guárdalo.'}));
  const ta=H('textarea.code',{rows:3,placeholder:'Pega aquí un código para restaurar',spellcheck:'false',autocapitalize:'off',autocomplete:'off'});
  const msg=H('p.formmsg');
  b.appendChild(H('div.row',null,
    H('button.btn.solid.sm',{type:'button',text:'Copiar mi progreso',onclick:()=>{ const code=exportCode(); ta.value=code; ta.select();
      (navigator.clipboard?navigator.clipboard.writeText(code):Promise.reject()).then(()=>{ msg.textContent='Código copiado. Pégalo en un sitio seguro.'; }).catch(()=>{ try{ document.execCommand('copy'); msg.textContent='Código copiado. Pégalo en un sitio seguro.'; }catch(e){ msg.textContent='Selecciona el código de abajo y cópialo a mano.'; } }); }}),
    H('button.btn.sm',{type:'button',text:'Restaurar desde un código',onclick:()=>{ const v=ta.value.trim(); if(!v){ msg.textContent='Pega primero el código en el recuadro.'; return; }
      if((()=>{ const me=S.me; const ok=importCode(v); if(ok){ S.me=me; save(true); } return ok; })()){ loadCustom(); applySkin(); queueSync(true); msg.textContent='Progreso restaurado.'; toast('Progreso restaurado'); hud(); } else msg.textContent='Ese código no es válido. Comprueba que esté entero.'; }})));
  b.append(ta,msg);

  /* instalar */
  b.appendChild(H('h2.sec',{text:'Tenerla como app'}));
  b.appendChild(H('p.setnote',{text:'iPhone (Safari): botón de compartir › «Añadir a pantalla de inicio». Android (Chrome): menú de los tres puntos › «Instalar app» o «Añadir a pantalla de inicio». Después funciona también sin conexión.'}));

  /* borrar */
  b.appendChild(H('h2.sec',{text:'Empezar de cero'}));
  let armed=false;
  const rb=H('button.btn.sm.danger',{type:'button',text:'Borrar todo mi progreso',onclick:()=>{
    if(!armed){ armed=true; rb.textContent='¿Seguro? Toca otra vez para borrar'; setTimeout(()=>{ armed=false; rb.textContent='Borrar todo mi progreso'; },4000); return; }
    const me=S.me; S=fill(blank()); S.welcomed=true; S.seen6=true; S.seen7=true; S.seen71=true; S.me=me; save(true); loadCustom(); applySkin(); queueSync(true); showTab('home'); toast('Progreso borrado');
  }});
  b.append(rb,H('p.setnote.ver',{text:'Woorden '+VERSION+' · '+fmt(ALLW.length)+' palabras · '+VERBS.length+' verbos · '+LKEYS.length+' lecciones de gramática'}));
}


/* ======================= LIGA ======================= */
function onLeague(){ if($('play').hidden&&!sheetStack.length&&(curTab==='league'||curTab==='home')) RENDERERS()[curTab](); }
function renderLeague(){
  const el=$('tab-league'); el.innerHTML='';
  el.appendChild(H('h1.pagetitle',{text:'Liga'}));
  if(!S.me){
    el.appendChild(H('p.pagesub',{text:'Cada semana, de lunes a domingo, gana quien más puntos hace. Y cada día se ve quién ha hecho sus dos rondas.'}));
    el.appendChild(H('button.joincard',{type:'button',onclick:askProfile},H('b',{text:'Ponle nombre a tu perfil'}),H('span',{text:'Tu progreso de este móvil se guarda en tu perfil y entras en la liga'})));
    return;
  }
  const t=T(), ws=weekStart(t), left=ws+6-t, rows=leagueRows(), top=Math.max(1,...rows.map(r=>r.wk));
  el.appendChild(H('p.pagesub',{text:'Semana del '+dayLabel(ws)+' al '+dayLabel(ws+6)+' · '+(left?(left===1?'queda 1 día':'quedan '+left+' días'):'acaba hoy')}));
  const list=H('div.league');
  rows.forEach((r,i)=>list.appendChild(H('button.lg-row'+(r.me?'.mine':''),{type:'button',onclick:()=>openSheet(r.me?'Tus números':r.name,b=>sheetPlayer(b,r))},
    H('span.lg-pos',{text:String(i+1)}),avatar(r.name,r.today?'ok':''),
    H('span.lg-n',null,H('b',{text:r.me?r.name+' (tú)':r.name}),
      H('small.lg-lv',{text:lvLine(r.s)}),
      H('small',{text:(r.today?'Hoy: cumplido':(r.dayR?'Hoy: '+r.dayR+' de '+ROUNDS+' rondas':'Hoy: aún no'))+(r.streak?' · racha de '+r.streak:'')}),
      H('span.lg-bar',null,H('i',{style:'width:'+(r.wk/top*100)+'%'}))),
    H('span.lg-x',null,H('b',{text:fmt(r.wk)}),H('small',{text:'puntos'})))));
  el.appendChild(list);
  const prev=rows.filter(r=>r.pw>0).sort((a,b)=>b.pw-a.pw);
  if(prev.length) el.appendChild(H('p.lg-prev',{text:'La semana pasada '+(prev[0].me?'ganaste tú':'ganó '+prev[0].name)+', con '+fmt(prev[0].pw)+' puntos'+(prev[1]?' ('+prev.slice(1).map(r=>(r.me?'tú':r.name)+' '+fmt(r.pw)).join(', ')+').':'.')}));
  if(rows.length<2) el.appendChild(H('p.sheetnote',{text:'Todavía estás solo. Pasa el enlace de la app a tus amigos: en cuanto entren con su nombre, aparecen aquí.'}));
  el.appendChild(H('p.lg-foot',null,
    NET.err?'No se ha podido conectar ('+NET.err+'). ':(LG.at?'Actualizada '+agoText(LG.at)+'. ':''),
    H('button.linkbtn',{type:'button',text:'Actualizar',onclick:e=>{ e.target.textContent='Actualizando…'; doSync().then(()=>renderLeague()); }})));
  el.appendChild(H('p.sheetnote',{text:'Los puntos son los mismos que ganas jugando. La liga se pone a cero cada lunes; tus puntos totales, tu nivel y tu racha no.'}));
}
/* una línea con los niveles de un jugador: palabras, verbos y gramática */
function lvLine(s){ const l=(s||{}).lv; if(!l) return ''; return [l.w?'Palabras N'+l.w.l:'',l.v?'Verbos N'+l.v.l:'',l.g?'Gramática '+(l.g.b||'✓'):''].filter(Boolean).join(' · '); }
function agoText(ts){ const m=Math.round((Date.now()-ts)/60000); return m<1?'ahora mismo':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' días'; }
function sheetPlayer(b,r){
  const s=r.s||{}, st=(n,l)=>H('div.stat',null,H('b',{text:n}),H('span',{text:l}));
  const lv=Math.max(1,s.lvl||1);
  b.appendChild(H('div.lvcard',null,H('p.lv-k',{text:'Nivel '+lv}),H('p.lv-n',{text:LEVELS[Math.min(LEVELS.length,lv)-1][1]}),H('p.lv-s',{text:fmt(s.xp||0)+' puntos en total'})));
  b.appendChild(H('div.stats',null,
    st(fmt(r.wk),'puntos esta semana'),st(fmt(r.pw),'la semana pasada'),
    st(r.streak,'días de racha'),st(s.best||0,'mejor racha'),
    st(fmt(s.mast||0),'palabras dominadas'),st(fmt(s.seen||0),'palabras vistas'),
    st(s.rules||0,'lecciones aprobadas'),st(s.acc==null?'—':s.acc+' %','de acierto'),
    st(s.test?s.test.s+' / '+s.test.n:'—','última prueba semanal'),st(s.blitz||0,'récord en Blitz'),
    st(s.n14||0,'palabras nuevas en 14 días'),st(timeText(s.secs||0),'jugando')));
  if(s.lv){
    b.appendChild(H('h2.sec',{text:'Niveles'}));
    const tbl=H('div.lvtab');
    [['w','Palabras'],['v','Verbos'],['c','Países'],['e','Expresiones'],['u','Palabras útiles']].forEach(([k,n])=>{ const x=s.lv[k]; if(x) tbl.appendChild(H('div.lvt-r',null,H('span',{text:n}),H('b',{text:'Nivel '+x.l}),H('small',{text:x.m+' de '+x.n+' dominadas'}))); });
    if(s.lv.g) tbl.appendChild(H('div.lvt-r',null,H('span',{text:'Gramática'}),H('b',{text:s.lv.g.b||'Terminada'}),H('small',{text:s.lv.g.p+' lecciones aprobadas'})));
    b.appendChild(tbl);
  }
  if(r.me) b.appendChild(H('button.btn.big',{type:'button',text:'Ver todas mis estadísticas',onclick:()=>openSheet('Estadísticas',sheetStats)}));
}
/* notas de la prueba semanal: las últimas ocho */
function testChart(b){
  const ks=Object.keys(S.tests||{}).map(Number).sort((a,c)=>a-c).slice(-8);
  b.appendChild(H('h2.sec',{text:'Prueba de la semana'}));
  if(!ks.length){ b.appendChild(H('p.pfoot',{text:'Aún no has hecho ninguna. Sale los domingos en la pantalla de inicio: 20 preguntas de lo de esa semana, todo escrito. Aquí verás si subes.'})); return; }
  const ch=H('div.xpchart.words',{role:'img','aria-label':'Nota de la prueba semanal, últimas semanas'});
  ks.forEach(k=>{ const x=S.tests[k], p=x.n?x.s/x.n:0; ch.appendChild(H('div.xb',{title:dayLabel(k)+': '+x.s+' de '+x.n},H('em',{text:x.s+'/'+x.n}),H('i.hit',{style:'height:'+(p*100)+'%'}),H('small',{text:dayLabel(k)}))); });
  b.appendChild(ch);
}

/* ======================= PERFIL ======================= */
function sheetProfile(b){
  const lv=levelOf(S.xp), next=LEVELS[lv+1];
  b.appendChild(H('div.lvcard',null,H('p.lv-k',{text:(S.me?S.me.name+' · ':'')+'Nivel '+(lv+1)}),H('p.lv-n',{text:LEVELS[lv][1]}),
    bar(next?(S.xp-LEVELS[lv][0])/(next[0]-LEVELS[lv][0]):1),
    H('p.lv-s',{text:fmt(S.xp)+' puntos'+(next?' · faltan '+fmt(next[0]-S.xp)+' para '+next[1]:' · nivel máximo')})));
  b.appendChild(rowItem('Estadísticas','Palabras, reglas, días y prueba semanal',null,null,()=>openSheet('Estadísticas',sheetStats)));
  b.appendChild(rowItem('Logros',ACH.filter(a=>S.ach[a.id]).length+' de '+ACH.length+' conseguidos',null,null,()=>openSheet('Logros',sheetAch)));
  b.appendChild(rowItem('Ajustes','Voz y copia de seguridad',null,null,()=>openSheet('Ajustes',sheetSettings)));
  b.appendChild(H('h3.sheeth',{text:'Tu perfil'}));
  if(!S.me){ b.appendChild(H('button.joincard',{type:'button',onclick:askProfile},H('b',{text:'Ponle nombre a tu perfil'}),H('span',{text:'Para guardar tu progreso y entrar en la liga'}))); return; }
  const stt=H('p.setnote',{text:NET.err?'Sin guardar en la nube: '+NET.err+'. Se reintenta solo; en este móvil no se pierde nada.':(NET.last?'Progreso guardado en tu perfil '+agoText(NET.last)+'.':'Tu progreso se guarda en tu perfil al acabar cada ronda.')});
  b.appendChild(stt);
  b.appendChild(H('p.setnote',{text:'Para entrar desde otro móvil: mismo enlace, mismo nombre («'+S.me.name+'») y tu código.'}));
  let armed=false;
  const out=H('button.btn.sm.ghost',{type:'button',text:'Salir de este perfil',onclick:async()=>{
    if(!armed){ armed=true; out.textContent='¿Seguro? Toca otra vez'; setTimeout(()=>{ armed=false; out.textContent='Salir de este perfil'; },4000); return; }
    out.disabled=true; out.textContent='Guardando…';
    if(!(await doSync())){ out.disabled=false; out.textContent='Salir de este perfil'; toast('Sin conexión no puedo guardar tu progreso antes de salir. Prueba luego.'); return; }
    S=fill(blank()); save(true); loadCustom(); applySkin(); personalize(); closeSheet(); showTab('home'); askProfile();
  }});
  b.appendChild(H('div.row',null,H('button.btn.sm',{type:'button',text:'Guardar ahora',onclick:e=>{ e.target.disabled=true; doSync().then(ok=>{ toast(ok?'Guardado':'No se pudo guardar: '+(NET.err||'sin conexión')); rebuildSheet(); }); }}),out));
}
/* entrar: nombre y código. La primera vez crea el perfil; si ya existe, lo recupera */
function askProfile(){
  const nm=textInput('Tu nombre'), cd=textInput('Código (4 o más letras o números)');
  nm.setAttribute('autocapitalize','words'); nm.maxLength=20; cd.maxLength=30;
  const msg=H('p.formmsg'), go=H('button.btn.solid.big',{type:'button',text:'Entrar'});
  const extra=H('div.row.center');
  const box=H('div.welcome',null,
    H('p.mtitle',{text:'¿Quién juega?'}),
    H('p.msub',{text:'Con tu nombre y un código tu progreso queda guardado y entras en la liga. Si ya tienes perfil, pon los mismos y lo recuperas.'}),
    H('label.fld',null,H('span',{text:'Nombre'}),nm),H('label.fld',null,H('span',{text:'Código'}),cd),
    msg,go,extra,
    H('button.linkbtn',{type:'button',text:'Ahora no',onclick:()=>{ closeModal(); }}));
  const ERR={invalid:'El nombre necesita de 2 a 20 letras y el código, 4 o más.',code:'Ya hay un perfil con ese nombre y otro código. Si es el tuyo, revisa el código; si no, elige otro nombre.',full:'La liga está completa.',old:'Este navegador es antiguo y no puede abrir ese perfil. Actualízalo o usa otro.',net:'No he podido conectar. Comprueba la conexión y prueba otra vez.'};
  const run=async choice=>{
    const name=nm.value.trim().replace(/\s+/g,' '), code=cd.value.trim();
    if(name.length<2||code.length<4){ msg.textContent=ERR.invalid; return; }
    go.disabled=true; go.textContent='Entrando…'; msg.textContent=''; extra.innerHTML='';
    const r=await joinProfile(name,code,choice);
    go.disabled=false; go.textContent='Entrar';
    if(r.ask){
      msg.textContent='Ese perfil ya existe y tiene '+fmt(r.ask.remoteXp)+' puntos. En este móvil hay otro progreso con '+fmt(r.ask.localXp)+' puntos. ¿Con cuál te quedas?';
      extra.append(H('button.btn.sm',{type:'button',text:'El del perfil ('+fmt(r.ask.remoteXp)+')',onclick:()=>run('remote')}),H('button.btn.sm',{type:'button',text:'El de este móvil ('+fmt(r.ask.localXp)+')',onclick:()=>run('local')}));
      return;
    }
    if(!r.ok){ msg.textContent=(ERR[r.error]||ERR.net)+(r.detail?' ('+r.detail+')':''); return; }
    closeModal(); refreshUI();
    toast(r.adopted?'Perfil recuperado, con tu progreso':(r.isNew?'Perfil creado. Tu progreso ya está guardado':'Dentro. Tu progreso ya está guardado'),'gold');
  };
  go.addEventListener('click',()=>run());
  cd.addEventListener('keydown',e=>{ if(e.key==='Enter') run(); });
  openModal(box,{sticky:true});
  setTimeout(()=>{ try{ nm.focus(); }catch(e){} },100);
}

/* ======================= ARRANQUE ======================= */
function welcome(){
  const box=H('div.welcome',null,
    H('p.mtitle',{text:'Welkom bij Woorden'}),
    H('p.msub',{text:'Neerlandés para hispanohablantes: un poco cada día, de lo básico hacia arriba.'}),
    H('ul.wlist',null,
      H('li',null,H('b',{text:'Dos rondas al día.'}),' Cada una trae palabras nuevas y de repaso, verbos, países, expresiones y una lección corta de gramática.'),
      H('li',null,H('b',{text:'Lo nuevo se presenta y lo escribes.'}),' Después te lo pregunto con opciones o de oído, y en los días siguientes, escrito.'),
      H('li',null,H('b',{text:'Dominado, de verdad.'}),' Algo cuenta como dominado cuando lo has escrito bien tres días distintos.'),
      H('li',null,H('b',{text:'Liga.'}),' Cada semana, quién hace más puntos; cada día, quién ha cumplido.')),
    H('button.btn.solid.big',{type:'button',text:'Empezar',onclick:()=>{ S.welcomed=true; S.seen6=true; S.seen7=true; S.seen71=true; save(); closeModal(); if(!S.me) askProfile(); }}));
  openModal(box,{sticky:true});
}
/* novedades de la versión 7, para quien ya usaba la app */
function whatsNew(){
  const box=H('div.welcome',null,
    H('p.mtitle',{text:'Ahora, por niveles'}),
    H('p.msub',{text:'Tus puntos, tu racha y lo que ya dominas siguen igual.'}),
    H('ul.wlist',null,
      H('li',null,H('b',{text:'Cada cosa tiene sus niveles:'}),' palabras, verbos, países, expresiones y palabras útiles. Un nivel solo se pasa dominándolo entero, y ya no se vuelve atrás.'),
      H('li',null,H('b',{text:'Dominada = escrita bien en 3 días distintos o en 5 rondas.'}),' Si practicas mucho un día, cuenta.'),
      H('li',null,H('b',{text:'Lo raro, al final.'}),' Lo que viste antes y es de un nivel al que aún no has llegado espera su turno.'),
      H('li',null,H('b',{text:'La ronda va mezclada,'}),' y lo nuevo vuelve a salir repartido por la ronda.'),
      H('li',null,H('b',{text:'Gramática hasta B1:'}),' 56 lecciones en 4 bloques, con más teoría, preguntas más difíciles y un examen por bloque.')),
    H('button.btn.solid.big',{type:'button',text:'Vamos',onclick:()=>{ S.seen6=true; S.seen7=true; S.seen71=true; save(); closeModal(); if(!S.me) askProfile(); }}));
  openModal(box,{sticky:true});
}
function init(){
  loadCustom(); applySkin(); ensureDay(); applyFreeze(); personalize(); dayCheck();
  S.life.maxStreak=Math.max(S.life.maxStreak||0,streakNow());
  $('flame').innerHTML=FLAME_SVG;
  TABS.forEach(t=>$('nav-'+t).addEventListener('click',()=>showTab(t)));
  $('meBtn').addEventListener('click',()=>openSheet('Perfil',sheetProfile));
  $('streak').addEventListener('click',()=>toast(streakNow()?'Racha de '+streakNow()+(streakNow()===1?' día':' días')+'. Se mantiene con dos rondas al día.':'Haz hoy dos rondas para empezar una racha.'));
  $('sheetBack').addEventListener('click',()=>{ backSheet(); if(!sheetStack.length) refreshUI(); });
  $('quit').addEventListener('click',()=>endRun(true));
  checkAch(true); showTab('home');
  if(!S.welcomed) welcome(); else if(!S.seen71) whatsNew(); else if(!S.me) askProfile();
  if(window.__bootOk) window.__bootOk();
  startSync();
  /* si la app se queda abierta de un día para otro, se pone al día al volver; y al salir, se guarda en el perfil */
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){ if(S.me&&!R&&Date.now()-NET.last>120000) doSync(); return; }
    if(S.day.d!==T()&&!R){ ensureDay(); applyFreeze(); refreshUI(); }
    if(S.me&&Date.now()-LG.at>300000) loadLeague().catch(()=>{});
  });
  addEventListener('online',()=>{ if(S.me) doSync(); });
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')) navigator.serviceWorker.register('sw.js').catch(()=>{});
}
init();
