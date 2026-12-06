'use strict';
/* Woorden · pantallas: Hoy, Practicar, Apuntes y Liga; y el perfil (estadísticas, logros y ajustes) */

const VERSION='6.0';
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

/* cuántas reglas de gramática hay y cuántas dominas (contando los grupos de frases) */
const rulesAll=()=>BLOCKS.reduce((a,b)=>a+blockState(b.k).n,0);
const rulesDone=()=>BLOCKS.reduce((a,b)=>a+blockState(b.k).done,0);
const skillsReal=()=>SKEYS.filter(id=>id!=='prep'&&hasStuff(id));
const plays=k=>(S.gp||{})[k]||0;
const avatar=(name,cls)=>H('span.av2'+(cls?'.'+cls:''),{text:initials(name)});

/* ======================= HOY ======================= */
function greeting(){ const h=new Date().getHours(); return h<6?'Goedenacht':h<12?'Goedemorgen':h<18?'Goedemiddag':'Goedenavond'; }
function ringSvg(){
  return '<svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" id="ringFg" cx="60" cy="60" r="50" transform="rotate(-90 60 60)" stroke-dasharray="314.16" stroke-dashoffset="314.16"/></svg>';
}
function homeRing(){
  const fg=$('ringFg'); if(!fg) return;
  const g=goalXp(), p=Math.min(1,S.day.xp/g);
  fg.setAttribute('stroke-dashoffset',String(314.16*(1-p)));
  $('ringXp').textContent=S.day.xp; $('ringGoal').textContent='de '+g+' puntos';
}
/* días desde la última vez que hiciste algo de un área: v vocabulario, g gramática, l oído, c conversación, f frases */
function daysSince(area){ const t=T(); for(let d=t;d>=t-60;d--){ const L=S.log[d]; if(L&&L.a&&L.a[area]) return t-d; } return 99; }
/* qué te recomiendo ahora: tus errores; lo que llevas días sin tocar; lo que no has empezado; y si no, equilibrar */
function guide(){
  const t=T();
  if(S.own&&SK.mios&&SK.mios.items.length&&!skillState('mios').done&&skillState('mios').ls!==t)
    return {title:'Tus errores de los textos',why:'Frases de lo que me has mandado para corregir. Vuelven hasta que las aciertes casi todas.',go:()=>play('gram','mios'),c:6};
  { const d=new Date(), m=d.getMonth(), day=d.getDate(), fd=SUBBY['th:feestdagen'];
    if(fd&&((m===10&&day>=10)||(m===11&&day<=5))&&fd.w.filter(w=>!seen(w.k)).length>5&&!(td().k['rec:fd']))
      return {title:'Sinterklaas',why:'Hasta el 5 de diciembre: el vocabulario de las fiestas (lootjes, pepernoten, het gedicht…).',go:()=>{ td().k['rec:fd']=1; play('sub','th:feestdagen'); },c:2}; }
  const bs=BLOCKS.map(b=>({b,st:blockState(b.k)}));
  const stale=bs.filter(x=>x.st.answers).map(x=>Object.assign(x,{d:t-x.st.last})).sort((a,b)=>b.d-a.d)[0];
  if(stale&&stale.d>=3) return {title:stale.b.n,why:'Llevas '+stale.d+' días sin practicarlo.',go:()=>play('block',stale.b.k),c:stale.b.c};
  const never=bs.find(x=>!x.st.answers);
  if(never) return {title:never.b.n,why:'Todavía no lo has probado. Entras y practicas: lo que falles, te lo explico.',go:()=>play('block',never.b.k),c:never.b.c};
  if(daysSince('v')>=3) return {title:'Vocabulario',why:'Llevas '+daysSince('v')+' días sin palabras nuevas.',go:()=>play('random'),c:1};
  /* lo que menos has hecho esta semana */
  const a={v:0,g:0,f:0,l:0,c:0}; let tot=0;
  for(let d=t-6;d<=t;d++){ const L=S.log[d]; if(L&&L.a) for(const k in L.a){ a[k]=(a[k]||0)+L.a[k]; tot+=L.a[k]; } }
  if(tot>=40&&a.g/tot<0.25){ const w=bs.slice().sort((x,y)=>(x.st.done/x.st.n)-(y.st.done/y.st.n))[0]; return {title:w.b.n,why:'Esta semana solo el '+Math.round(a.g/tot*100)+' % de lo que has hecho ha sido gramática.',go:()=>play('block',w.b.k),c:w.b.c}; }
  const ng=nounGroups()[0];
  return ng?{title:ng.n,why:'Es el grupo de palabras que menos has visto: '+learned(ng.w)+' de '+ng.w.length+'.',go:()=>play('sub',ng.k),c:1}:null;
}
/* los grupos de sustantivos, con lo que menos has hecho arriba */
function nounGroups(){
  const gp=S.gp||{};
  return SUBS.sust.map(s=>({s,f:learned(s.w)/s.w.length,p:gp['sub:'+s.k]||0})).sort((a,b)=>(a.p-b.p)||(a.f-b.f)).map(x=>x.s);
}
function guideCard(g,label){
  return H('button.guide.c'+(g.c||1),{type:'button',onclick:g.go},
    H('span.gd-k',{text:label||'Te recomiendo'}),H('span.gd-t',{text:g.title}),H('span.gd-w',{text:g.why}),H('span.gd-go',{text:'Empezar'}));
}
/* azulejo grande de color: lo que se toca para practicar */
function tile(title,sub,pct,go,c,wide){
  return H('button.tile2.c'+(c||1)+(wide?'.wide':''),{type:'button',onclick:go},
    H('span.t2-t',{text:title}),sub?H('span.t2-s',{text:sub}):null,
    pct==null?null:H('span.t2-bar',null,H('i',{style:'width:'+clamp(pct*100,0,100)+'%'})));
}
/* quién ha cumplido hoy: una fila de caras */
function todayStrip(){
  if(!S.me) return H('button.joincard',{type:'button',onclick:askProfile},H('b',{text:'Ponle nombre a tu perfil'}),H('span',{text:'Para guardar tu progreso y entrar en la liga con tus amigos'}));
  const rows=leagueRows();
  const box=H('button.todaycard',{type:'button',onclick:()=>showTab('league'),'aria-label':'Ver la liga'});
  box.appendChild(H('span.td-k',{text:rows.length>1?'Hoy han cumplido':'Tu liga'}));
  const line=H('span.td-row');
  rows.forEach(r=>line.appendChild(H('span.td-p'+(r.today?'.done':''),null,avatar(r.name,r.today?'ok':''),H('small',{text:r.me?'Tú':r.name}),H('em',{text:r.today?'Hecho':(r.dayXp?fmt(r.dayXp)+' / '+fmt(r.dayGoal):'Aún no')}))));
  if(rows.length<2) line.appendChild(H('span.td-p.hint',null,H('small',{text:'Pasa el enlace de la app a tus amigos: cuando entren con su nombre, saldrán aquí.'})));
  box.appendChild(line);
  return box;
}
function renderHome(){
  ensureDay();
  const el=$('tab-home'); el.innerHTML='';
  const p=planRound(), done=S.day.done, r=td().r, mins=Math.max(2,Math.round(p.N*0.3));
  const hero=H('div.hero'+(done?'.done':''));
  hero.append(
    H('p.hero-hi',{text:greeting()+(S.me?', '+S.me.name:'')+'!'}),
    H('h1',{text:done?'Mínimo de hoy cumplido':'Mínimo de hoy'}),
    H('div.ringwrap',null,H('span',{html:ringSvg()}),H('div.ringtxt',null,H('b',{id:'ringXp',text:'0'}),H('small',{id:'ringGoal',text:''}))),
    H('button.btn.solid.big.playbtn',{type:'button',text:done?'Otra ronda':(r?'Seguir: ronda '+(r+1):'Jugar'),onclick:()=>play('daily')}),
    H('p.hero-foot',{text:p.N+' preguntas · unos '+mins+' minutos'+(done?'':' · son unas 3 rondas')}));
  el.appendChild(hero);
  requestAnimationFrame(homeRing);
  el.appendChild(todayStrip());

  /* una sola tarjeta más: la prueba de la semana (de jueves a domingo), el capítulo pendiente o la recomendación */
  const dow=(new Date().getDay()+6)%7, c=storyCur();
  if(!testDone()&&dow>=3&&(S.xp||0)>=300)
    el.appendChild(guideCard({title:'Prueba de la semana',why:'20 preguntas de lo que ya has visto. La nota cuenta para la liga.',go:()=>play('test'),c:4},'Esta semana toca'));
  else if(c&&storyPending()){
    const n=STORY.indexOf(c)+1;
    el.appendChild(H('button.storycard.new',{type:'button',onclick:()=>openStory(c.id)},
      H('span.sc-k',{text:'Historia · capítulo '+n+' de '+STORY.length}),H('b.sc-t',{text:c.t}),H('span.sc-d',{text:(c.te||'')+' · para leer hoy'})));
  }else{ const rec=guide(); if(rec) el.appendChild(guideCard(rec,'Además, te recomiendo')); }
}

/* ======================= PRACTICAR ======================= */
function renderPractice(){
  const el=$('tab-practice'); el.innerHTML='';
  el.appendChild(H('h1.pagetitle',{text:'Practicar'}));
  const g=guide(); if(g) el.appendChild(guideCard(g));
  const words=ALLW.length, seenW=learned(ALLW), skn=rulesAll(), skd=rulesDone();
  const wr=ALLPUZ.filter(p=>seen('f:'+p.n)).length;
  const grid=H('div.tgrid');
  grid.append(
    tile('Vocabulario',fmt(mastered(ALLW))+' dominadas · '+fmt(seenW)+' vistas',seenW/words,()=>openSheet('Vocabulario',sheetVocab),1),
    tile('Gramática',skd+' de '+skn+' reglas dominadas',skn?skd/skn:0,()=>openSheet('Gramática',sheetGrammar),2),
    tile('Frases completas','Te la doy en español y la escribes entera',wr/ALLPUZ.length,()=>play('write'),3),
    tile('Historia de Mateo',Object.keys(S.story.done).length+' de '+STORY.length+' capítulos',Object.keys(S.story.done).length/Math.max(1,STORY.length),()=>openStory(),5));
  el.appendChild(grid);
  const td_=testDone();
  el.appendChild(tile('Prueba de la semana',td_?'Hecha: '+td_.s+' de '+td_.n+'. El lunes hay otra.':'20 preguntas de lo que ya has visto, con nota',null,()=>play('test'),4,true));
}
function rowItem(title,sub,pctDone,pctSeen,onGo,extra,cls){
  return H('div.rowitem'+(cls?'.'+cls:''),null,
    H('button.ri-main',{type:'button',onclick:onGo},H('span.ri-t',{text:title}),sub?H('span.ri-s',{text:sub}):null,pctDone==null?null:bar2(pctDone,pctSeen==null?pctDone:pctSeen)),
    extra||null);
}
const wcount=ws=>{ const n=ws.length, d=mastered(ws), s=learned(ws); return {n,d,s,txt:pl(s,'vista','vistas')+' · '+pl(d,'dominada','dominadas')+' · '+n+' en total'}; };
function sheetVocab(b){
  b.appendChild(tile('Al azar: de todo','Palabras nuevas y repasos de cualquier tema',null,()=>play('random'),1,true));
  const gw=k=>[...new Set(SUBS[k].flatMap(s=>s.w))], items=[];
  const sw=gw('sust'), np=plays('group:sust')+SUBS.sust.reduce((a,s)=>a+plays('sub:'+s.k),0);
  items.push({p:np,f:learned(sw)/sw.length,el:tile('Sustantivos',fmt(learned(sw))+' de '+fmt(sw.length)+' vistas',learned(sw)/sw.length,()=>openSheet('Sustantivos',sheetNouns),1)});
  { const vs=VERBS.filter(v=>seen('v:'+v[0])).length; items.push({p:plays('verbs:all'),f:vs/VERBS.length,el:tile('Verbos','Significado, las 4 formas y hebben o zijn',vs/VERBS.length,()=>play('verbs','all'),3)}); }
  [['adj',4],['util',5],['expr',2]].forEach(([k,c])=>{
    const g=GROUPS.find(x=>x.k===k), ws=gw(k); if(!ws.length) return;
    items.push({p:plays('group:'+k),f:learned(ws)/ws.length,el:tile(g.n,learned(ws)+' de '+ws.length+' vistas',learned(ws)/ws.length,()=>play('group',k),c)});
  });
  const ld=learned(LANDEN,l=>'c:'+l[1]);
  items.push({p:plays('countries:'),f:ld/LANDEN.length,el:tile('Países y nacionalidades',ld+' de '+LANDEN.length+' vistos',ld/LANDEN.length,()=>play('countries'),6)});
  const grid=H('div.tgrid');
  items.sort((x,y)=>(x.p-y.p)||(x.f-y.f)).forEach(x=>grid.appendChild(x.el));
  if(THEMES.mias&&THEMES.mias.w.length) grid.appendChild(tile('Mis palabras',learned(THEMES.mias.w)+' de '+THEMES.mias.w.length+' vistas',learned(THEMES.mias.w)/THEMES.mias.w.length,()=>play('theme','mias'),1));
  const fails=failWords();
  if(fails.length) grid.appendChild(tile('Mis fallos',pl(fails.length,'palabra','palabras')+' que se te resisten',null,()=>play('fails'),6));
  grid.appendChild(tile('Blitz 60','Un minuto contra el reloj · récord '+(S.best.blitz||0),null,()=>play('blitz'),2));
  b.appendChild(grid);
  b.appendChild(H('p.sheetnote',{text:'Arriba, lo que menos has practicado. Una palabra nueva se elige la primera vez; desde ahí, siempre se escribe. Cuenta como dominada cuando la has escrito bien tres días distintos.'}));
}
function sheetNouns(b){
  const all=[...new Set(SUBS.sust.flatMap(s=>s.w))];
  b.appendChild(tile('Todos los sustantivos',fmt(learned(all))+' de '+fmt(all.length)+' vistas',learned(all)/all.length,()=>play('group','sust'),1,true));
  b.appendChild(H('p.sheetnote',{text:'Arriba, lo que menos has hecho.'}));
  const grid=H('div.tgrid');
  nounGroups().forEach((s,i)=>grid.appendChild(tile(s.n,learned(s.w)+' de '+s.w.length+' vistas',learned(s.w)/s.w.length,()=>play('sub',s.k),(i%6)+1)));
  b.appendChild(grid);
}
function skillRow(id,noPlay){
  const sk=SK[id], st=skillState(id);
  const size=sk.gen&&!sk.items.length?'frases nuevas cada vez':(sk.gen?sk.items.length+' frases y más que se generan':pl(sk.items.length,'frase','frases'));
  const title=sk.grp==='prep'&&id!=='prep'?(sk.n==='Las demás'?'Las demás preposiciones':sk.n):sk.n;
  return rowItem(title,(st.n?st.label:'Sin empezar')+(noPlay?'':' · '+size),st.n>=5?st.acc:0,null,noPlay?null:()=>play('gram',id),st.done?H('span.badge',{text:'Dominada'}):null,[st.done?'mastered':'',noPlay?'static':''].filter(Boolean).join('.'));
}
function sheetGrammar(b){
  const grid=H('div.tgrid');
  if(S.own&&SK.mios&&SK.mios.items.length&&!skillState('mios').done){ const st=skillState('mios'); grid.appendChild(tile('Tus errores',st.n?st.label:'Frases de tus textos',st.n>=5?st.acc:0,()=>play('gram','mios'),6,true)); }
  BLOCKS.map(bk=>({bk,st:blockState(bk.k),p:plays('block:'+bk.k)})).sort((x,y)=>(x.p-y.p)||(x.st.answers-y.st.answers)).forEach(({bk,st},i,arr)=>{
    const sub=st.answers?st.done+' de '+st.n+(bk.k==='frases'?' grupos':' reglas')+' dominadas':bk.d;
    grid.appendChild(tile(bk.n,sub,st.answers?st.done/st.n:null,()=>play('block',bk.k),bk.c,i===arr.length-1&&arr.length%2===1));
  });
  b.appendChild(grid);
  b.appendChild(H('p.sheetnote',{text:'Arriba, lo que menos has practicado. Cada bloque mezcla todo lo suyo e insiste en lo que más fallas; lo nuevo, primero te lo explico.'}));
  b.appendChild(H('button.linkbtn.more',{type:'button',text:'Ver el progreso de cada regla',onclick:()=>openSheet('Cada regla',sheetRules)}));
  b.appendChild(H('button.linkbtn.more',{type:'button',text:'Ver la teoría en Apuntes',onclick:()=>{ closeSheet(); showTab('notes'); }}));
}
function sheetRules(b){
  b.appendChild(H('p.sheetnote',{text:'Una regla está dominada cuando aciertas 9 de cada 10 de tus últimas 20 respuestas.'}));
  BLOCKS.forEach(bk=>{
    b.appendChild(H('h3.sheeth.c'+bk.c,{text:bk.n}));
    if(bk.k==='frases'){ Object.keys(PUZ).forEach(k=>{ const st=skillState('puz:'+k); b.appendChild(rowItem(PUZ[k][0],st.n?st.label:'Sin empezar',st.n>=5?st.acc:0,null,()=>play('puzzle',k),st.done?H('span.badge',{text:'Dominada'}):null,st.done?'mastered':'')); }); return; }
    if(bk.k==='verbos'){ const st=skillState('v4'); b.appendChild(rowItem('Las cuatro formas',st.n?st.label:'Sin empezar',st.n>=5?st.acc:0,null,()=>play('verbs','all'),st.done?H('span.badge',{text:'Dominada'}):null)); }
    if(bk.k==='articulos') b.appendChild(rowItem('¿De o het? contrarreloj','Un minuto · récord: '+(S.best.dehet||0),null,null,()=>play('dehet')));
    blockSkills(bk.k).filter(id=>id!=='v4').forEach(id=>b.appendChild(skillRow(id,bk.k==='prep')));
  });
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
    st(rulesDone()+' de '+rulesAll(),'reglas dominadas'),st(ALLW.filter(w=>{ const it=S.it[w.k]; return it&&!isMastered(w.k)&&(it.tw||0)>=1; }).length,'palabras en camino (ya escritas bien 1 o 2 días)'),
    st(tot?Math.round(ok/tot*100)+' %':'—','de acierto'),st(timeText(S.life.secs||0),'jugando'),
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
  b.appendChild(H('p.legend',null,'Menos ',H('i.h0'),H('i.h1'),H('i.h2'),H('i.h3'),H('i.h4'),' Más · el tono fuerte es mínimo cumplido'));

  /* XP por día */
  b.appendChild(H('h2.sec',{text:'Puntos de los últimos 14 días'}));
  const days14=[]; for(let i=13;i>=0;i--) days14.push([t-i,(S.log[t-i]||{}).x||0]);
  const mx=Math.max(goal*1.2,...days14.map(d=>d[1]));
  const chart=H('div.xpchart',{role:'img','aria-label':'XP por día, últimos 14 días'});
  chart.appendChild(H('span.goal',{style:'bottom:'+(goal/mx*100)+'%'},H('small',{text:'mínimo '+goal})));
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
  facts.push(['Respuestas en total',fmt(tot)],['Mejor combo','×'+(S.life.maxCombo||0)],['Récord en Blitz',String(S.best.blitz||0)],['Récord en ¿De o het?',String(S.best.dehet||0)],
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
  if(!window.speechSynthesis) b.appendChild(H('p.sheetnote.warn',{text:'Este navegador no puede leer en voz alta.'}));
  else if(!voices.length) b.appendChild(H('p.sheetnote.warn',{text:'No hay voz neerlandesa en este dispositivo. iPhone: Ajustes › Accesibilidad › Contenido hablado › Voces › Neerlandés (descarga una de calidad «mejorada»). Android: Ajustes › Idiomas › Salida de texto a voz › instalar neerlandés.'}));
  else{
    const sel=H('select',{'aria-label':'Voz neerlandesa'},voices.map((v,i)=>H('option',{value:i,text:v.name.replace(/Microsoft |Google /,'')+' ('+(v.lang||'').replace('_','-')+')',selected:v===voice||null})));
    sel.addEventListener('change',()=>{ voice=voices[sel.value]; S.opt.vname=voice.name; save(); say('Hallo! Zo klinkt deze stem.',1); });
    b.appendChild(H('div.setrow',null,sel,H('button.btn.sm',{type:'button',text:'Probar',onclick:()=>say('Goedemorgen! Ik ga elke dag met de fiets naar mijn werk.',1)})));
    b.appendChild(H('p.setnote',{text:'Si hay varias, prueba cuál suena más natural: las que ponen «mejorada», «premium» o «natural» son las buenas.'}));
  }
  b.appendChild(H('p.setnote',{text:'¿Se entiende mal? En el iPhone: Ajustes › Accesibilidad › Contenido leído › Voces › Neerlandés, y descarga «Xander (mejorada)» o «Claire (mejorada)». Luego elígela aquí.'}));
  const rates=[[0.65,'Lenta'],[0.8,'Normal'],[0.95,'Rápida']];
  b.appendChild(H('div.setrow',null,H('span.setlbl',{text:'Velocidad'}),H('div.seg',null,rates.map(r=>H('button'+(Math.abs((S.opt.rate||0.8)-r[0])<0.01?'.on':''),{type:'button',text:r[1],onclick:()=>{ S.opt.rate=r[0]; save(); rebuildSheet(); say('Zo snel praat ik nu.',1); }})))));
  const chk=(label,key)=>H('label.chk',null,H('input',{type:'checkbox',checked:S.opt[key]||null,onchange:e=>{ S.opt[key]=e.target.checked; save(); }}),' '+label);
  b.appendChild(H('div.setcol',null,chk('Leer la respuesta en voz alta después de contestar','voice'),chk('Efectos de sonido','sfx')));

  /* sesión */
  b.appendChild(H('h2.sec',{text:'Ritmo'}));
  const sizes=[['short','Suave','rondas de 15 · mínimo 400 puntos'],['normal','Normal','rondas de 20 · mínimo 550 puntos'],['long','Intenso','rondas de 25 · mínimo 800 puntos']];
  b.appendChild(H('div.sizes',null,sizes.map(s=>H('button'+(S.opt.size===s[0]?'.on':''),{type:'button',onclick:()=>{ S.opt.size=s[0]; save(); rebuildSheet(); hud(); }},H('b',{text:s[1]}),H('span',{text:s[2]})))));

  if(S.skins&&S.skins.length>1){
    b.appendChild(H('h2.sec',{text:'Color de la app'}));
    b.appendChild(H('div.seg.scroll',null,SKINS.filter(k=>S.skins.includes(k[0])).map(k=>H('button'+(S.skin===k[0]?'.on':''),{type:'button',text:k[1],onclick:()=>{ S.skin=k[0]; save(); applySkin(); rebuildSheet(); }}))));
  }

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
    const me=S.me; S=fill(blank()); S.welcomed=true; S.seen6=true; S.me=me; save(true); loadCustom(); applySkin(); queueSync(true); showTab('home'); toast('Progreso borrado');
  }});
  b.append(rb,H('p.setnote.ver',{text:'Woorden '+VERSION+' · '+fmt(ALLW.length)+' palabras · '+fmt(ALLG.length+SK.prep.items.length)+' frases de gramática · '+fmt(ALLPUZ.length)+' para montar'}));
}


/* ======================= LIGA ======================= */
function onLeague(){ if($('play').hidden&&!sheetStack.length&&(curTab==='league'||curTab==='home')) RENDERERS()[curTab](); }
function renderLeague(){
  const el=$('tab-league'); el.innerHTML='';
  el.appendChild(H('h1.pagetitle',{text:'Liga'}));
  if(!S.me){
    el.appendChild(H('p.pagesub',{text:'Cada semana, de lunes a domingo, gana quien más puntos hace. Y cada día se ve quién ha cumplido el mínimo.'}));
    el.appendChild(H('button.joincard',{type:'button',onclick:askProfile},H('b',{text:'Ponle nombre a tu perfil'}),H('span',{text:'Tu progreso de este móvil se guarda en tu perfil y entras en la liga'})));
    return;
  }
  const t=T(), ws=weekStart(t), left=ws+6-t, rows=leagueRows(), top=Math.max(1,...rows.map(r=>r.wk));
  el.appendChild(H('p.pagesub',{text:'Semana del '+dayLabel(ws)+' al '+dayLabel(ws+6)+' · '+(left?(left===1?'queda 1 día':'quedan '+left+' días'):'acaba hoy')}));
  const list=H('div.league');
  rows.forEach((r,i)=>list.appendChild(H('button.lg-row'+(r.me?'.mine':''),{type:'button',onclick:()=>openSheet(r.me?'Tus números':r.name,b=>sheetPlayer(b,r))},
    H('span.lg-pos',{text:String(i+1)}),avatar(r.name,r.today?'ok':''),
    H('span.lg-n',null,H('b',{text:r.me?r.name+' (tú)':r.name}),
      H('small',{text:(r.today?'Hoy: cumplido':(r.dayXp?'Hoy: '+fmt(r.dayXp)+' de '+fmt(r.dayGoal):'Hoy: aún no'))+(r.streak?' · racha de '+r.streak:'')}),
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
function agoText(ts){ const m=Math.round((Date.now()-ts)/60000); return m<1?'ahora mismo':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' días'; }
function sheetPlayer(b,r){
  const s=r.s||{}, st=(n,l)=>H('div.stat',null,H('b',{text:n}),H('span',{text:l}));
  const lv=Math.max(1,s.lvl||1);
  b.appendChild(H('div.lvcard',null,H('p.lv-k',{text:'Nivel '+lv}),H('p.lv-n',{text:LEVELS[Math.min(LEVELS.length,lv)-1][1]}),H('p.lv-s',{text:fmt(s.xp||0)+' puntos en total'})));
  b.appendChild(H('div.stats',null,
    st(fmt(r.wk),'puntos esta semana'),st(fmt(r.pw),'la semana pasada'),
    st(r.streak,'días de racha'),st(s.best||0,'mejor racha'),
    st(fmt(s.mast||0),'palabras dominadas'),st(fmt(s.seen||0),'palabras vistas'),
    st(s.rules||0,'reglas dominadas'),st(s.acc==null?'—':s.acc+' %','de acierto'),
    st(s.test?s.test.s+' / '+s.test.n:'—','última prueba semanal'),st(s.blitz||0,'récord en Blitz'),
    st(s.n14||0,'palabras nuevas en 14 días'),st(timeText(s.secs||0),'jugando')));
  if(r.me) b.appendChild(H('button.btn.big',{type:'button',text:'Ver todas mis estadísticas',onclick:()=>openSheet('Estadísticas',sheetStats)}));
}
/* notas de la prueba semanal: las últimas ocho */
function testChart(b){
  const ks=Object.keys(S.tests||{}).map(Number).sort((a,c)=>a-c).slice(-8);
  b.appendChild(H('h2.sec',{text:'Prueba de la semana'}));
  if(!ks.length){ b.appendChild(H('p.pfoot',{text:'Aún no has hecho ninguna. Está en Practicar: 20 preguntas de lo que ya has visto, una vez por semana. Aquí verás si subes.'})); return; }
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
  b.appendChild(rowItem('Ajustes','Voz, ritmo y copia de seguridad',null,null,()=>openSheet('Ajustes',sheetSettings)));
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
    H('p.msub',{text:'Neerlandés para hispanohablantes: un rato cada día.'}),
    H('ul.wlist',null,
      H('li',null,H('b',{text:'Un botón: Jugar.'}),' Cada ronda mezcla palabras nuevas, repasos, gramática, frases y oído. El mínimo del día son unas tres rondas.'),
      H('li',null,H('b',{text:'Se aprende escribiendo'}),': una palabra nueva la eliges una vez; desde ahí, la escribes. Lo que fallas vuelve enseguida; lo que aciertas, cada vez más tarde.'),
      H('li',null,H('b',{text:'Apuntes'}),': la teoría en corto, para cuando tengas dudas.'),
      H('li',null,H('b',{text:'Liga'}),': cada semana, quién hace más puntos; cada día, quién ha cumplido.')),
    H('button.btn.solid.big',{type:'button',text:'Empezar',onclick:()=>{ S.welcomed=true; S.seen6=true; save(); closeModal(); if(!S.me) askProfile(); }}));
  openModal(box,{sticky:true});
}
/* novedades de la versión 6, para quien ya usaba la app */
function whatsNew(){
  const box=H('div.welcome',null,
    H('p.mtitle',{text:'Woorden 6'}),
    H('p.msub',{text:'Tus puntos, tu nivel y tu racha siguen igual.'}),
    H('ul.wlist',null,
      H('li',null,H('b',{text:'Perfiles y liga'}),': cada uno entra con su nombre, y cada semana se ve quién hace más puntos y quién cumple el mínimo.'),
      H('li',null,H('b',{text:'Dominada, de verdad'}),': una palabra solo cuenta como dominada cuando la has escrito bien tres días distintos. Las que no, vuelven a «aprendiendo» y te las iré preguntando.'),
      H('li',null,H('b',{text:'Más escribir'}),': palabras, huecos de gramática y frases enteras.'),
      H('li',null,H('b',{text:'La corrección no salta sola'}),': se queda, con la regla, hasta que pulses Seguir.'),
      H('li',null,H('b',{text:'Apuntes'}),': la teoría de cada regla, con ejemplos. Y una prueba cada semana para ver si subes.')),
    H('button.btn.solid.big',{type:'button',text:'Vamos',onclick:()=>{ S.seen6=true; save(); closeModal(); if(!S.me) askProfile(); }}));
  openModal(box,{sticky:true});
}
function init(){
  loadCustom(); applySkin(); ensureDay(); applyFreeze(); personalize();
  S.life.maxStreak=Math.max(S.life.maxStreak||0,streakNow());
  $('flame').innerHTML=FLAME_SVG;
  TABS.forEach(t=>$('nav-'+t).addEventListener('click',()=>showTab(t)));
  $('meBtn').addEventListener('click',()=>openSheet('Perfil',sheetProfile));
  $('streak').addEventListener('click',()=>toast(streakNow()?'Racha de '+streakNow()+(streakNow()===1?' día':' días')+'. Se mantiene cumpliendo el mínimo diario.':'Cumple el mínimo de hoy para empezar una racha.'));
  $('sheetBack').addEventListener('click',()=>{ backSheet(); if(!sheetStack.length) refreshUI(); });
  $('quit').addEventListener('click',()=>endRun(true));
  checkAch(true); showTab('home');
  if(!S.welcomed) welcome(); else if(!S.seen6) whatsNew(); else if(!S.me) askProfile();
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
