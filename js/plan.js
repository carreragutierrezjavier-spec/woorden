'use strict';
/* Woorden · qué sale en cada ronda. Todo es fijo y va de lo básico a lo difícil.

   La ronda del día:
     · palabras: 5 nuevas + 5 de repaso (si se acumulan repasos, menos nuevas y más repaso: siempre suman 10)
     · 3 verbos, 3 países, 3 expresiones y 3 palabras útiles (en cada grupo, 1 nuevo + 2 de repaso)
     · la lección de gramática que toca: su explicación y 5 preguntas
   Lo nuevo se presenta y se escribe; luego se pregunta con opciones o de oído. Lo de repaso se escribe.
   Solo cuenta para dominar algo haberlo escrito bien tres días distintos. */

/* ---------- pasos ---------- */
function isIrregular(v){ const a=first(v[2]).split(' ')[0], b=first(v[3]).split(' ')[0]; return !(/(te|de)$/.test(a)&&/(ten|den)$/.test(b)); }
const isSep=v=>v[2].includes(' ');
const verbCat=v=>isSep(v)?'verbs-sep':(isIrregular(v)?'verbs-irr':'verbs-reg');
const auxOf=v=>/hebben/.test(v[5])&&/zijn/.test(v[5])?'los dos':(/zijn/.test(v[5])?'zijn':'hebben');
const vkey=v=>'v:'+v[0], ckey=c=>'c:'+c[1], wkey=w=>w.k;
const wcat=w=>'w:'+w.th;
const introStep=(w,again)=>({t:'intro',w,key:w.k,cat:wcat(w),again:!!again});
const mcStep=(w,t)=>({t:t||'mc-es',w,key:w.k,cat:wcat(w)});
const hearMc=w=>mcStep(w,voice?'mc-ear':'mc-nl');
const typeStep=w=>({t:isPhrase(w.nl)?'tiles':'type',w,key:w.k,cat:wcat(w)});
const verbStep=(v,copy)=>v&&({t:'verb',v,key:vkey(v),cat:verbCat(v),copy:!!copy});
const countryStep=(c,copy)=>c&&({t:'country',c,key:ckey(c),cat:'countries',copy:!!copy});
const lessonStep=(id,again)=>({t:'lesson',id,key:null,again:!!again});
const lqStep=(g,mode)=>({t:'lq',g,key:g.k,cat:'les:'+g.les,les:g.les,mode:mode==='type'&&g.a.length>26?'opt':mode});
/* cómo se pregunta en el repaso algo que ya has visto: recién aprendido o fallado, con opciones; lo demás, escrito
   (a veces al dictado). Lo ya dominado, de vez en cuando con opciones. Expresiones y palabras útiles, casi siempre
   con opciones o de oído, y de cuando en cuando escritas */
function askStep(w){
  const k=w.k, it=S.it[k]||{}, l=wlevel(k), light=w.g==='expr'||w.g==='util';
  if(l<2&&(it.lr===0||(it.r||0)<2)) return mcStep(w,Math.random()<0.5?'mc-es':(voice?'mc-ear':'mc-nl'));
  if(light){
    if(it.td!==T()&&Math.random()<0.35) return typeStep(w);
    return mcStep(w,voice&&Math.random()<0.6?'mc-ear':(Math.random()<0.5?'mc-es':'mc-nl'));
  }
  if(isMastered(k)&&Math.random()<0.25) return mcStep(w,voice&&Math.random()<0.5?'mc-ear':'mc-es');
  if(isPhrase(w.nl)) return typeStep(w);
  if(voice&&Math.random()<0.3) return {t:'ear',w,key:k,cat:wcat(w)};
  return typeStep(w);
}
const wordStep=(w,force)=>force?{t:force,w,key:w.k,cat:wcat(w)}:askStep(w);
const testStep=w=>mcStep(w,'mc-es');

/* ---------- elegir ---------- */
/* disponible: no ha salido hoy (o falló y le toca otra vez) y no está marcada como dudosa */
function avail(k){ const it=S.it[k]; if(it&&it.flag) return false; return !shownToday(k)||retryToday(k); }
/* bancos de frases: primero lo que no has visto nunca, algo de lo que fallaste otro día, y luego lo que hace más que no ves */
function pickBank(list,keyFn,n){
  if(n<=0||!list.length) return [];
  const ok=x=>avail(keyFn(x));
  const failed=shuffle(list.filter(x=>{ const it=S.it[keyFn(x)]; return it&&it.lr===0&&ok(x); }));
  const fresh=shuffle(list.filter(x=>!S.it[keyFn(x)]&&ok(x)));
  const old=list.filter(x=>{ const it=S.it[keyFn(x)]; return it&&it.lr!==0&&ok(x); }).sort((a,b)=>(S.it[keyFn(a)].ls||0)-(S.it[keyFn(b)].ls||0));
  const out=failed.slice(0,Math.ceil(n/3));
  for(const x of fresh){ if(out.length>=n) break; out.push(x); }
  for(const x of old){ if(out.length>=n) break; out.push(x); }
  if(out.length<n){ const rest=list.filter(x=>!out.includes(x)&&!(S.it[keyFn(x)]||{}).flag).sort((a,b)=>shownToday(keyFn(a))-shownToday(keyFn(b))||Math.random()-0.5); out.push(...rest.slice(0,n-out.length)); }
  return shuffle(out);
}
/* lo que toca repasar hoy: primero lo más básico; dentro de eso, lo más atrasado y lo que más te cuesta */
function dueSeq(seq,keyFn){
  const t=T();
  return seq.filter(x=>{ const k=keyFn(x), it=S.it[k]; return it&&it.d<=t&&avail(k); })
    .sort((a,b)=>{ const A=S.it[keyFn(a)], B=S.it[keyFn(b)]; return ((a.lv||0)-(b.lv||0))||(A.d-B.d)||((A.ef||2.5)-(B.ef||2.5)); });
}
/* si no hay bastante que toque hoy, se completa con lo ya visto: lo que menos ha salido hoy, sin dominar y más antiguo primero */
function restSeq(seq,keyFn,skip){
  return seq.filter(x=>{ const k=keyFn(x), it=S.it[k]; return it&&!it.flag&&it.d>T()&&!skip.includes(x)&&shownToday(k)<3; })
    .sort((a,b)=>{ const ka=keyFn(a), kb=keyFn(b); return (shownToday(ka)-shownToday(kb))||(isMastered(ka)-isMastered(kb))||((S.it[ka].ls||0)-(S.it[kb].ls||0)); });
}
const unseenSeq=(seq,keyFn)=>seq.filter(x=>!seen(keyFn(x))&&avail(keyFn(x)));
function reviewsOf(seq,keyFn,n){
  const due=dueSeq(seq,keyFn).slice(0,n);
  return due.length<n?due.concat(restSeq(seq,keyFn,due).slice(0,n-due.length)):due;
}
/* cuántas palabras nuevas entran en la ronda: cinco; menos si hay repasos acumulados, para que primero se asiente lo visto */
const newQuota=due=>due<=5?5:due<=12?4:due<=25?3:2;
const failWords=()=>ALLW.filter(w=>S.it[w.k]&&S.it[w.k].w>0&&!isMastered(w.k)&&avail(w.k)).sort((a,b)=>(S.nem[b.k]||0)-(S.nem[a.k]||0));

/* ---------- palabras: se presentan, y un poco después se preguntan ---------- */
/* una palabra de repaso que se te ha ido (dos fallos seguidos, o semanas sin verla) se vuelve a presentar antes de preguntarla */
function reviewUnit(w){ return needPresent(w.k)?[introStep(w,true),mcStep(w,'mc-es')]:[askStep(w)]; }
/* reparte la ronda: cada palabra nueva se presenta, dos pasos después se elige entre cuatro y más tarde se reconoce de oído;
   entre medias van los repasos */
function weave(news,units){
  const out=[], pend=[]; let ni=0, ui=0;
  const total=news.length*3+units.reduce((a,u)=>a+u.length,0);
  while(out.length<total){
    const pos=out.length;
    pend.sort((a,b)=>a.at-b.at);
    if(pend.length&&pend[0].at<=pos){ const p=pend.shift(); out.push(p.s); if(p.next) pend.push({s:p.next,at:pos+3}); continue; }
    if(ui<units.length&&(ni>=news.length||pos%3===2)){ out.push(...units[ui++]); continue; }
    if(ni<news.length){ const w=news[ni++]; out.push(introStep(w)); pend.push({s:mcStep(w,'mc-es'),at:pos+2,next:hearMc(w)}); continue; }
    if(ui<units.length){ out.push(...units[ui++]); continue; }
    const p=pend.shift(); if(!p) break; out.push(p.s); if(p.next) pend.push({s:p.next,at:pos+3});
  }
  return out;
}
/* al final: une las parejas con cinco de las palabras de la ronda */
function matchStep(words){
  const ws=[...new Set(words.filter(w=>w&&!isPhrase(w.nl)&&first(w.nl).length<=18))];
  return ws.length>=4?{t:'match',ws:shuffle(ws).slice(0,5),key:'gen:match',cat:wcat(ws[0])}:null;
}
function wordBlock(news,revs,total){
  let steps=weave(news,revs.map(reviewUnit));
  /* los primeros días aún no hay qué repasar: las nuevas se preguntan una vez más, ya escritas */
  const lack=total-news.length-revs.length;
  if(lack>0) steps=steps.concat(news.slice(0,lack).map(typeStep));
  return steps;
}

/* ---------- gramática ---------- */
function lesGen(L){
  if(L.gen==='dehet'){
    const pool=WSEQ.filter(w=>isNoun(w)&&(seen(w.k)||w.lv<=2)), w=pick(pool); if(!w) return null;
    const art=w.nl.split(' ')[0], noun=w.nl.slice(art.length+1);
    return {q:'___ '+noun,a:art,es:w.es,o:[art==='de'?'het':'de'],why:/je$/.test(noun)?'Acaba en -je: siempre het.':L.why[art],les:L.id,k:'gen:dh:'+w.nl};
  }
  if(!GEN[L.gen]) return null;
  const g=GEN[L.gen]();
  const o=L.opts?L.opts.filter(x=>x.toLowerCase()!==g.a.toLowerCase()).map(x=>likeCase(x,g.a)):g.o;
  return {q:g.q,a:g.a,es:g.es,o,why:g.tip||'',les:L.id,k:g.k,auto:!!L.opts};
}
function lesItems(id,n,skip){
  const L=LES[id], out=[]; skip=skip||[];
  const nGen=L.gen?(L.pool.length>=10?Math.ceil(n/2):Math.max(0,n-Math.min(2,L.pool.length))):0;
  for(let i=0;out.length<nGen&&i<nGen*8;i++){ const g=lesGen(L); if(g&&!skip.includes(g.q)&&!out.some(x=>x.q===g.q)) out.push(g); }
  out.push(...pickBank(L.pool.filter(x=>!skip.includes(x.q)),x=>x.k,n-out.length));
  return shuffle(out);
}
/* las preguntas de una lección, según por dónde vas: al empezar, dos opciones y luego cuatro; cuando ya la has
   practicado, la última se escribe; y si está aprobada, casi todo escrito (es lo único que cuenta para dominarla) */
function lesQs(id,n,skip){
  const g=glPeek(id);
  const modes=g.ok?['opt','type','type']:(g.n>=6?['two','opt','type']:['two','opt','opt']);
  const out=(g.fc||0)>=2&&g.n>0?[lessonStep(id,true)]:[];
  lesItems(id,n,skip).forEach((it,i)=>out.push(lqStep(it,modes[Math.min(i,modes.length-1)])));
  return out;
}
/* qué lección toca: la primera sin aprobar. La segunda ronda del día abre con el repaso de una ya aprobada, para alternar */
function gramPlan(){
  const cur=curLesson(), t=T(), passed=LKEYS.filter(lesPassed);
  const due=passed.filter(id=>glPeek(id).d<=t).sort((a,b)=>glPeek(a).d-glPeek(b).d);
  const rev=due[0]||passed.slice().sort((a,b)=>glPeek(a).ls-glPeek(b).ls)[0]||null;
  const flip=!!rev&&roundsToday()%2===1;
  const main=(!cur||flip)?rev:cur;
  return {main,other:main===cur?rev:cur};
}
function gramSteps(g){
  if(!g.main) return [];
  const out=[lessonStep(g.main)], qs=lesQs(g.main,3).filter(s=>s.t!=='lesson');
  out.push(...qs);
  out.push(...(g.other?lesQs(g.other,2):lesQs(g.main,2,qs.map(s=>s.g.q)).filter(s=>s.t!=='lesson')));
  return out;
}
/* la ronda de una lección entera (en Practicar): explicación, tres de calentamiento con dos opciones, cuatro con las
   opciones que se confunden y tres escritas. Con 8 de 10 queda aprobada */
function lessonRound(id){
  const modes=['two','two','two','opt','opt','opt','opt','type','type','type'];
  return [lessonStep(id),...lesItems(id,10).map((it,i)=>lqStep(it,modes[i]||'opt'))];
}

/* ---------- la ronda del día ---------- */
function planDaily(){
  const dueW=dueSeq(WSEQ,wkey), unW=unseenSeq(WSEQ,wkey);
  const news=unW.slice(0,newQuota(dueW.length));
  const revs=reviewsOf(WSEQ,wkey,10-news.length);
  /* en cada grupo: uno nuevo y dos de repaso; si hay repasos atrasados, los tres son repaso */
  const cat=(seq,keyFn,hold)=>{
    const due=dueSeq(seq,keyFn).length, nw=due<=hold?(unseenSeq(seq,keyFn)[0]||null):null;
    return {nw,rv:reviewsOf(seq,keyFn,nw?2:3)};
  };
  return {news,revs,due:dueW.length,verbs:cat(VSEQ,vkey,2),lands:cat(CSEQ,ckey,2),expr:cat(ESEQ,wkey,4),util:cat(USEQ,wkey,4),gram:gramPlan()};
}
function dailySteps(p){
  p=p||planDaily();
  const sec=(name,arr)=>arr.filter(Boolean).map(s=>Object.assign(s,{sec:name}));
  /* verbos y países: el nuevo se escribe con las formas delante y, tras los repasos, otra vez de memoria */
  const typedCat=(c,mk)=>c.nw?[mk(c.nw,true),...c.rv.map(x=>mk(x)),mk(c.nw)]:c.rv.map(x=>mk(x));
  /* expresiones y palabras útiles: la nueva se presenta y se escribe; después se elige */
  const lightCat=c=>{ const rv=c.rv.map(askStep); return c.nw?[introStep(c.nw),...rv.slice(0,1),mcStep(c.nw,'mc-es'),...rv.slice(1)]:rv; };
  return [
    ...sec('Palabras',wordBlock(p.news,p.revs,10)),
    ...sec('Verbos',typedCat(p.verbs,verbStep)),
    ...sec('Países',typedCat(p.lands,countryStep)),
    ...sec('Expresiones',lightCat(p.expr)),
    ...sec('Palabras útiles',lightCat(p.util)),
    ...sec('Gramática',gramSteps(p.gram)),
    ...sec('Para acabar',[matchStep(p.news.concat(p.revs))])
  ];
}

/* ---------- practicar ---------- */
/* un tema o un grupo de palabras: 3 nuevas + 7 de repaso, con las mismas reglas que la ronda del día */
function poolRound(seq){
  const news=unseenSeq(seq,wkey).slice(0,3), revs=reviewsOf(seq,wkey,10-news.length);
  if(!news.length&&!revs.length) return [];
  return [...wordBlock(news,revs,10),matchStep(news.concat(revs))].filter(Boolean);
}
/* verbos o países: 2 nuevos + 4 de repaso */
function typedRound(seq,keyFn,mk){
  const news=unseenSeq(seq,keyFn).slice(0,2), revs=reviewsOf(seq,keyFn,6-news.length), out=[];
  news.forEach((x,i)=>{ out.push(mk(x,true),...revs.slice(i*2,i*2+2).map(r=>mk(r)),mk(x)); });
  out.push(...revs.slice(news.length*2).map(r=>mk(r)));
  return out;
}
/* los temas de vocabulario: los de sustantivos y adjetivos, de más básico a menos */
const NO_THEME=['verbos','expresiones','jerga','emails','vragen','conectores','cantidades','momento','dagen','bijwoorden','mias'];
const themeSeq=k=>THEMES[k].w.slice().sort((a,b)=>a.lv-b.lv||a.ord-b.ord);
function themeList(){
  return TKEYS.filter(k=>!NO_THEME.includes(k)&&THEMES[k].w.length).map(k=>{
    const ws=themeSeq(k), nx=ws.find(w=>!seen(w.k)&&(w.g==='sust'||w.g==='adj'))||ws.find(w=>!seen(w.k));
    return {k,n:THEMES[k].n,ws,next:nx?nx.lv:99,ord:nx?nx.ord:0};
  }).sort((a,b)=>(a.next-b.next)||(a.ord-b.ord));
}
/* el tema recomendado: el de la próxima palabra nueva que te toca */
function recTheme(){ const w=unseenSeq(WSEQ,wkey)[0]; return w&&!NO_THEME.includes(w.th)?w.th:null; }

/* ---------- la prueba de la semana: sale los domingos y pregunta lo de esa semana, todo escrito ---------- */
const isTestDay=()=>dayDate(T()).getUTCDay()===0;
const testDone=()=>(S.tests||{})[weekStart()]||null;
function testSteps(){
  const ws=weekStart(), wk=k=>{ const it=S.it[k]; return !!it&&(it.fs||0)>=ws; };
  const fill=(a,b,n)=>a.concat(shuffle(b.filter(x=>!a.includes(x)))).slice(0,n);
  const pool=ALLW.filter(w=>seen(w.k)&&!isPhrase(w.nl)&&!(S.it[w.k]||{}).flag);
  const words=fill(shuffle(pool.filter(w=>wk(w.k))),pool,10);
  const vs=VSEQ.filter(v=>seen(vkey(v))), cs=CSEQ.filter(c=>seen(ckey(c)));
  const steps=words.map(w=>wordStep(w,'type'));
  fill(shuffle(vs.filter(v=>wk(vkey(v)))),vs,3).forEach(v=>steps.push(verbStep(v)));
  fill(shuffle(cs.filter(c=>wk(ckey(c)))),cs,2).forEach(c=>steps.push(countryStep(c)));
  let ids=LKEYS.filter(id=>glPeek(id).ls>=ws); if(!ids.length) ids=LKEYS.filter(id=>glPeek(id).n>0); if(!ids.length) ids=LKEYS.slice(0,1);
  for(let i=0;i<5;i++){ const it=lesItems(ids[i%ids.length],1,steps.filter(s=>s.g).map(s=>s.g.q))[0]; if(it) steps.push(lqStep(it,'type')); }
  return shuffle(steps);
}

/* ---------- ejemplos para las palabras nuevas: una frase corta de los bancos donde salga la palabra ---------- */
let SENTS=null;
function sentPool(){
  if(SENTS) return SENTS;
  const out=[], seen_=new Set();
  const add=(nl,es)=>{
    if(!nl||!es) return; nl=String(nl).trim(); es=String(es).trim();
    const n=nl.split(/\s+/).length; if(n<3||n>14||!/[.?!]$/.test(nl)||/[()→]/.test(nl)) return;
    const k=norm(nl); if(seen_.has(k)) return; seen_.add(k);
    out.push({nl,es});
  };
  ALLPUZ.forEach(p=>add(p.n,p.s));
  CHAT.forEach(c=>add(c.q,c.qe));
  SK.prep.items.concat(ALLG).forEach(g=>{ if(g.q.split('___').length===2) add(g.q.replace('___',g.a),g.es); });
  STORY.forEach(c=>c.l.forEach(l=>add(l[0],l[1])));
  return SENTS=out;
}
let EXIDX=null;
function exampleFor(w){
  if(!EXIDX){
    EXIDX={};
    sentPool().forEach((s,i)=>{ if(s.nl.split(/\s+/).length>10) return; new Set(norm(s.nl).split(' ')).forEach(t=>{ (EXIDX[t]=EXIDX[t]||[]).push(i); }); });
  }
  const core=norm(strip(first(w.nl)));
  if(core.includes(' ')) return null;
  const ids=EXIDX[core]||[];
  if(!ids.length) return null;
  const s=sentPool()[ids.slice().sort((a,b)=>sentPool()[a].nl.length-sentPool()[b].nl.length)[Math.min(ids.length-1,rnd(0,2))]];
  return [s.nl,s.es];
}

/* ---------- arrancar una partida ---------- */
function play(kind,arg){
  unlockAudio();
  let cfg=null;
  if(kind==='daily') cfg={title:'Ronda '+(roundsToday()+1),steps:dailySteps()};
  else if(kind==='theme') cfg={title:THEMES[arg].n,steps:poolRound(themeSeq(arg))};
  else if(kind==='expr') cfg={title:'Expresiones',steps:poolRound(ESEQ)};
  else if(kind==='util') cfg={title:'Palabras útiles',steps:poolRound(USEQ)};
  else if(kind==='verbs') cfg={title:'Verbos',steps:typedRound(VSEQ,vkey,verbStep)};
  else if(kind==='countries') cfg={title:'Países y nacionalidades',steps:typedRound(CSEQ,ckey,countryStep)};
  else if(kind==='fails'){ const ws=failWords().slice(0,10); cfg={title:'Mis fallos',steps:[...ws.flatMap(reviewUnit),matchStep(ws)]}; }
  else if(kind==='lesson') cfg={title:LES[arg].n,steps:lessonRound(arg),lesson:arg,norq:true};
  else if(kind==='test'){
    if(testDone()){ toast('La prueba de esta semana ya está hecha.'); return; }
    if(!isTestDay()){ toast('La prueba de la semana sale el domingo.'); return; }
    cfg={title:'Prueba de la semana',steps:testSteps(),test:true,norq:true};
  }
  else if(kind==='blitz'){
    let pool=ALLW.filter(w=>(seen(w.k)||w.lv<=1)&&!isPhrase(w.nl)); if(pool.length<8) pool=ALLW.filter(w=>!isPhrase(w.nl));
    cfg={title:'Blitz 60',steps:[],timed:60000,gen:()=>{ let w; do{ w=pick(pool); }while(R.last===w); R.last=w; return {t:Math.random()<0.6?'mc-es':'mc-nl',w,key:w.k,cat:wcat(w)}; }};
  }
  if(!cfg) return;
  cfg.steps=(cfg.steps||[]).filter(Boolean);
  if(!cfg.timed&&!cfg.steps.length){ toast('Aquí no hay nada que practicar ahora mismo.'); return; }
  cfg.mode=kind; cfg.arg=arg;
  startRun(cfg);
}
