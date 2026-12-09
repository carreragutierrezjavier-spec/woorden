'use strict';
/* Woorden · qué sale en cada ronda. Todo es fijo y va de lo básico a lo difícil.

   La ronda del día:
     · palabras: 5 nuevas + 5 de repaso (si se acumulan repasos, menos nuevas y más repaso: siempre suman 10)
     · 3 verbos, 3 países, 3 expresiones y 3 palabras útiles (en cada grupo, 1 nuevo + 2 de repaso)
     · la lección de gramática que toca: su explicación y 5 preguntas
   Todo va mezclado, y lo nuevo vuelve a salir repartido por la ronda.
   Lo nuevo se presenta y se escribe; luego se pregunta con opciones o de oído. Lo de repaso se escribe.
   Dominar = escribirlo bien en tres días distintos o en cinco rondas distintas. Cada cosa tiene niveles, y un nivel
   solo se pasa dominándolo entero. */

/* ---------- pasos ---------- */
function isIrregular(v){ const a=first(v[2]).split(' ')[0], b=first(v[3]).split(' ')[0]; return !(/(te|de)$/.test(a)&&/(ten|den)$/.test(b)); }
const isSep=v=>v[2].includes(' ');
const verbCat=v=>isSep(v)?'verbs-sep':(isIrregular(v)?'verbs-irr':'verbs-reg');
const auxOf=v=>/hebben/.test(v[5])&&/zijn/.test(v[5])?'los dos':(/zijn/.test(v[5])?'zijn':'hebben');
const vkey=v=>'v:'+v[0], ckey=c=>'c:'+c[1], wkey=w=>w.k;
const wcat=w=>'w:'+w.th;
const introStep=(w,again)=>({t:'intro',w,key:w.k,cat:wcat(w),again:!!again});
const mcStep=(w,t)=>({t:t||'mc-es',w,key:w.k,cat:wcat(w)});
const hearMc=w=>mcStep(w,canHear(w.nl)?'mc-ear':'mc-nl');
const typeStep=w=>({t:isPhrase(w.nl)?'tiles':'type',w,key:w.k,cat:wcat(w)});
const verbStep=(v,copy)=>v&&({t:'verb',v,key:vkey(v),cat:verbCat(v),copy:!!copy});
const countryStep=(c,copy)=>c&&({t:'country',c,key:ckey(c),cat:'countries',copy:!!copy});
const lessonStep=(id,again)=>({t:'lesson',id,key:null,again:!!again});
/* cómo se pregunta en el repaso algo que ya has visto: recién aprendido o fallado, con opciones; lo demás, escrito
   (a veces al dictado). Lo ya dominado, de vez en cuando con opciones. Expresiones y palabras útiles, casi siempre
   con opciones o de oído, y de cuando en cuando escritas */
function askStep(w){
  const k=w.k, it=S.it[k]||{}, l=wlevel(k), light=w.g==='expr'||w.g==='util';
  if(l<2&&(it.lr===0||(it.r||0)<2)) return mcStep(w,Math.random()<0.5?'mc-es':(canHear(w.nl)?'mc-ear':'mc-nl'));
  if(light){
    /* para dominarlas hay que escribirlas: las que ya reconoces y aún no dominas se piden escritas más a menudo */
    if(it.td!==T()&&Math.random()<(isMastered(k)?0.2:0.55)) return typeStep(w);
    return mcStep(w,canHear(w.nl)&&Math.random()<0.6?'mc-ear':(Math.random()<0.5?'mc-es':'mc-nl'));
  }
  if(isMastered(k)&&Math.random()<0.25) return mcStep(w,canHear(w.nl)&&Math.random()<0.5?'mc-ear':'mc-es');
  if(isPhrase(w.nl)) return typeStep(w);
  if(canHear(w.nl)&&Math.random()<0.3) return {t:'ear',w,key:k,cat:wcat(w)};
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
/* ---------- niveles: cada cosa avanza por su lado ---------- */
/* Un nivel se pasa cuando está dominado entero. Lo pasado no se cierra: si fallas algo de antes, vuelve a salir más,
   pero sigues en tu nivel. Lo que viste en versiones antiguas y es de un nivel al que no has llegado espera su turno. */
const TRACKS={
  w:{n:'Palabras',seq:()=>WSEQ,key:wkey},
  v:{n:'Verbos',seq:()=>VSEQ,key:vkey},
  x:{n:'Verbos con preposición',seq:()=>XSEQ,key:wkey},
  c:{n:'Países',seq:()=>CSEQ,key:ckey},
  e:{n:'Expresiones',seq:()=>ESEQ,key:wkey},
  u:{n:'Palabras útiles',seq:()=>USEQ,key:wkey}};
/* las palabras que añades tú no cuentan para pasar de nivel (salen igual en la ronda) */
const doneItem=(T_,x)=>{ const it=S.it[T_.key(x)]; return !!x.mine||(it&&it.flag)||isMastered(T_.key(x)); };
function trackLevel(t){
  S.lv=S.lv||{};
  const T_=TRACKS[t], seq=T_.seq(), max=LV_MAX[t], had=S.lv[t];
  let l=Math.max(1,had||1);
  while(l<max&&seq.every(x=>x.lv!==l||doneItem(T_,x))) l++;
  if(l!==had){ S.lv[t]=l; save(); if(had&&l>had&&typeof toast==='function') toast(T_.n+': ¡pasas al nivel '+l+'!','gold'); }
  return l;
}
/* cómo vas en el nivel en el que estás */
function levelInfo(t){
  const T_=TRACKS[t], l=trackLevel(t), xs=T_.seq().filter(x=>x.lv===l&&!x.mine);
  return {l,max:LV_MAX[t],n:xs.length,m:xs.filter(x=>doneItem(T_,x)).length,s:xs.filter(x=>seen(T_.key(x))).length};
}
/* entra en los repasos: es de tu nivel o de antes, o lo aprendiste tú en Practicar */
const inScope=(t,x,l)=>{ const it=S.it[TRACKS[t].key(x)]; return x.lv<=l||!!x.mine||!!(it&&it.pr); };

/* ---------- elegir lo de cada ronda ---------- */
/* lo que toca repasar hoy: primero lo más básico; dentro de eso, lo más atrasado y lo que más te cuesta */
function dueSeq(seq,keyFn){
  const t=T();
  return seq.filter(x=>{ const k=keyFn(x), it=S.it[k]; return it&&it.d<=t&&avail(k); })
    .sort((a,b)=>{ const A=S.it[keyFn(a)], B=S.it[keyFn(b)]; return ((a.lv||0)-(b.lv||0))||(A.d-B.d)||((A.ef||2.5)-(B.ef||2.5)); });
}
/* si no hay bastante que toque hoy, se completa con lo que aún no dominas, del nivel en el que estás primero */
function fillRev(pool,keyFn,skip,n,l){
  if(n<=0) return [];
  return pool.filter(x=>{ const k=keyFn(x), it=S.it[k]; return it.d>T()&&!skip.includes(x)&&shownToday(k)<2; })
    .sort((a,b)=>{ const ka=keyFn(a), kb=keyFn(b); return (shownToday(ka)-shownToday(kb))||(isMastered(ka)-isMastered(kb))||((a.lv===l?0:1)-(b.lv===l?0:1))||((S.it[ka].ls||0)-(S.it[kb].ls||0)); })
    .slice(0,n);
}
const unseenSeq=(seq,keyFn)=>seq.filter(x=>!seen(keyFn(x))&&avail(keyFn(x)));
/* de una lista ya filtrada (un nivel, un tema): nuevas y repasos */
function pickFrom(seq,keyFn,l,nNew,total,hold){
  const pool=seq.filter(x=>{ const it=S.it[keyFn(x)]; return it&&!it.flag; });
  const due=dueSeq(pool,keyFn);
  if(nNew==='quota') nNew=newQuota(due.length);
  if(hold!=null&&due.length>hold) nNew=0;
  const nw=seq.filter(x=>x.lv<=l&&!seen(keyFn(x))&&avail(keyFn(x))).slice(0,nNew);
  const rv=due.slice(0,total-nw.length);
  rv.push(...fillRev(pool,keyFn,rv,total-nw.length-rv.length,l));
  return {nw,rv,due:due.length};
}
function trackPick(t,nNew,total,hold){
  const T_=TRACKS[t], l=trackLevel(t);
  return pickFrom(T_.seq().filter(x=>inScope(t,x,l)),T_.key,l,nNew,total,hold);
}
/* cuántas palabras nuevas entran en la ronda: cinco; menos si hay repasos acumulados, para que primero se asiente lo visto */
const newQuota=due=>due<=5?5:due<=12?4:due<=25?3:2;
function failWords(){
  const l=trackLevel('w');
  return WSEQ.filter(w=>{ const it=S.it[w.k]; return it&&it.w>0&&!isMastered(w.k)&&avail(w.k)&&inScope('w',w,l); }).sort((a,b)=>(S.nem[b.k]||0)-(S.nem[a.k]||0));
}

/* ---------- la ronda, mezclada ---------- */
/* una palabra de repaso que se te ha ido (dos fallos seguidos, o semanas sin verla) se vuelve a presentar antes de preguntarla */
function reviewUnit(w){ return needPresent(w.k)?[introStep(w,true),mcStep(w,'mc-es')]:[askStep(w)]; }
/* unidades: lo que sale de golpe (steps) y lo que vuelve más tarde (fu: tras g[0]–g[1] preguntas) */
const U=(cat,sec,steps,fu)=>({cat,sec,steps:steps.filter(Boolean),fu:fu||[]});
const F=(a,b,steps)=>({g:[a,b],steps:steps.filter(Boolean)});
function wordNew(w,extra){
  const last=canHear(w.nl)&&!isPhrase(w.nl)&&Math.random()<0.5?{t:'ear',w,key:w.k,cat:wcat(w)}:typeStep(w);
  const fu=[F(5,10,[mcStep(w,'mc-es')])];
  if(extra) fu.push(F(4,7,[hearMc(w)]));
  fu.push(F(5,9,[last]));
  return U('w','Palabras',[introStep(w)],fu);
}
const wordRev=w=>U('w','Palabras',reviewUnit(w));
const verbNew=v=>U('v','Verbos',[verbStep(v,true)],[F(10,16,[verbStep(v)])]);
const verbRev=v=>U('v','Verbos',[verbStep(v)]);
const landNew=c=>U('c','Países',[countryStep(c,true)],[F(10,16,[countryStep(c)])]);
const landRev=c=>U('c','Países',[countryStep(c)]);
const lightNew=(w,cat,sec)=>U(cat,sec,[introStep(w)],[F(5,9,[mcStep(w,'mc-es')])]);
const lightRev=(w,cat,sec)=>U(cat,sec,[askStep(w)]);
/* reparte: palabras y lo demás se van turnando; nunca dos cosas seguidas del mismo tipo, salvo palabras;
   lo que vuelve más tarde se coloca cuando le toca; la gramática entra hacia el primer tercio */
function mixRound(words,others,gram,tail){
  const out=[], pend=[]; let last=null, turn=0, guard=0;
  const size=u=>u?u.steps.length+u.fu.reduce((a,f)=>a+f.steps.length,0):0;
  const total=words.concat(others).reduce((a,u)=>a+size(u),0)+size(gram);
  const gramAt=Math.round(total*0.3);
  const put=(steps,u)=>{ steps.forEach(s=>{ s.sec=u.sec; out.push(s); }); last=u.cat; };
  const sched=(u,fu)=>{ if(fu.length) pend.push({u,steps:fu[0].steps,at:out.length-1+rnd(fu[0].g[0],fu[0].g[1]),rest:fu.slice(1)}); };
  const emitU=u=>{ put(u.steps,u); sched(u,u.fu); };
  const emitP=p=>{ put(p.steps,p.u); sched(p.u,p.rest); };
  words=words.filter(u=>u.steps.length); others=others.filter(u=>u.steps.length);
  while((words.length||others.length||pend.length||gram)&&guard++<600){
    const pos=out.length;
    if(gram&&pos>=gramAt&&last!=='g'){ emitU(gram); gram=null; continue; }
    pend.sort((a,b)=>a.at-b.at);
    const fi=pend.findIndex(p=>p.at<=pos&&(p.u.cat==='w'||p.u.cat!==last));
    if(fi>=0){ emitP(pend.splice(fi,1)[0]); continue; }
    let u=null;
    if(turn++%2===0&&words.length) u=words.shift();
    else{ const i=others.findIndex(x=>x.cat!==last); u=i>=0?others.splice(i,1)[0]:(words.length?words.shift():others.shift()); }
    if(u){ emitU(u); continue; }
    if(gram){ emitU(gram); gram=null; continue; }
    const i=pend.findIndex(p=>p.u.cat==='w'||p.u.cat!==last);
    emitP(pend.splice(i>=0?i:0,1)[0]);
  }
  if(tail) out.push(tail);
  return out;
}
/* al final: une las parejas con cinco de las palabras de la ronda */
function matchStep(words){
  const ws=[...new Set(words.filter(w=>w&&!isPhrase(w.nl)&&first(w.nl).length<=18))];
  return ws.length>=4?{t:'match',ws:shuffle(ws).slice(0,5),key:'gen:match',cat:wcat(ws[0]),sec:'Para acabar'}:null;
}
/* palabras nuevas y de repaso, alternándose (empieza una nueva); los primeros días, las nuevas salen una vez más */
function wordUnits(nw,rv,total){
  const lack=Math.max(0,total-nw.length-rv.length);
  const a=nw.map((w,i)=>wordNew(w,i<lack)), b=rv.map(wordRev), out=[];
  while(a.length||b.length){ if(a.length) out.push(a.shift()); if(b.length) out.push(b.shift()); }
  return out;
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
  return {q:g.q,a:g.a,es:g.es,o,why:g.tip||'',les:L.id,k:g.k,auto:!!L.opts,full:null};
}
function lesItems(id,n,skip){
  const L=LES[id], out=[]; skip=skip||[];
  const nGen=L.gen?(L.pool.length>=10?Math.ceil(n/2):Math.max(0,n-Math.min(2,L.pool.length))):0;
  for(let i=0;out.length<nGen&&i<nGen*8;i++){ const g=lesGen(L); if(g&&!skip.includes(g.q)&&!out.some(x=>x.q===g.q)) out.push(g); }
  out.push(...pickBank(L.pool.filter(x=>!skip.includes(x.q)),x=>x.k,n-out.length));
  return shuffle(out);
}
/* preguntas de las lecciones que se confunden con esta; si las dos tienen su juego de opciones, se juntan */
function mixItems(id,n){
  const L=LES[id], ids=L.mix.filter(x=>LES[x]); if(!ids.length) return [];
  const out=[];
  for(let i=0;i<n;i++){
    const M=LES[ids[i%ids.length]], it=lesItems(M.id,1,out.map(x=>x.q))[0]; if(!it) continue;
    let o=it.o;
    if(L.opts&&M.opts){ const pool=[...new Set(L.opts.concat(M.opts).map(x=>x.toLowerCase()))].filter(x=>x!==it.a.toLowerCase()); if(pool.length>=2) o=shuffle(pool).slice(0,3).map(x=>likeCase(x,it.a)); }
    out.push(Object.assign({},it,{o,mixed:true}));
  }
  return out;
}
/* cada pregunta, en el formato que se pueda: si la frase no sirve para ordenarla, traducirla o buscarle el error, se escribe o se elige */
function fixMode(g,mode){
  if(g.tf) return 'tf';
  const typable=g.a.length<=26;
  if(mode==='type'&&!typable) return 'opt';
  if((mode==='ord'||mode==='tr')&&!g.full) return typable?'type':'opt';
  if(mode==='err'&&!(g.full&&/^\S+$/.test(g.a)&&g.o.some(x=>/^\S+$/.test(x)))) return typable?'type':'opt';
  if(mode==='two'&&g.o.length<1) return 'opt';
  return mode;
}
const lqStep=(g,mode)=>({t:'lq',g,key:g.k,cat:'les:'+g.les,les:g.les,mode:fixMode(g,mode)});
const ROT=['err','tr','ord'];
/* en la ronda del día: 3 preguntas de la lección en la que estás y 2 de repaso; si la fallas mucho, otra vez la explicación */
function gramPlan(){
  const cur=curLesson(), t=T(), passed=LKEYS.filter(lesPassed);
  const due=passed.filter(id=>glPeek(id).d<=t).sort((a,b)=>glPeek(a).d-glPeek(b).d);
  const rev=due[0]||passed.slice().sort((a,b)=>glPeek(a).ls-glPeek(b).ls)[0]||null;
  const flip=!!rev&&!!cur&&roundsToday()%2===1;
  const main=(!cur||flip)?rev:cur;
  return {main,other:main===cur?rev:cur,cur};
}
function gramUnit(g){
  if(!g.main) return null;
  const n=glPeek(g.main).n, r=ROT[(n+roundsToday())%3];
  const modes=lesPassed(g.main)?['type','opt',r]:(n<3?['two','opt','type']:['opt','type',r]);
  const qs=lesItems(g.main,3).map((it,i)=>lqStep(it,modes[i]));
  const again=(glPeek(g.main).fc||0)>=2&&n>0;
  const steps=[lessonStep(g.main,again&&lesPassed(g.main)),qs[0]];
  const fu=qs.slice(1).map(q=>F(5,8,[q]));
  if(g.other){ const r2=ROT[(n+1)%3]; lesItems(g.other,2,qs.map(s=>s.g.q)).forEach((it,i)=>fu.push(F(4,7,[lqStep(it,i?r2:'type')]))); }
  return U('g','Gramática',steps,fu);
}
/* la ronda de una lección (en Practicar): explicación y 10 preguntas, de más fácil a más difícil, más 2 de las que se confunden */
function lessonRound(id){
  const L=LES[id], first=glPeek(id).n<3;
  const modes=first?['two','two','opt','opt','type','type','ord','err','tr','type']:['opt','opt','opt','type','type','type','ord','err','tr','type'];
  const steps=[lessonStep(id),...lesItems(id,10).map((it,i)=>lqStep(it,modes[i]))];
  if(L.tfs.length) steps.splice(steps.length-1,1,lqStep(pick(L.tfs),'tf'));
  mixItems(id,2).forEach(it=>steps.splice(rnd(4,steps.length),0,lqStep(it,'opt')));
  return steps;
}
/* el examen de un bloque: 20 preguntas de todas sus lecciones, casi todas escritas. Con 17 bien, se abre el siguiente */
const EXAM_N=20, EXAM_OK=17;
function examSteps(b){
  const ids=blockIds(b), per=Math.max(1,Math.ceil(EXAM_N*1.5/ids.length)), all=[];
  ids.forEach(id=>lesItems(id,per).forEach(it=>all.push(it)));
  const modes=['type','tr','type','opt','type','err','type','tr','ord','type'];
  return shuffle(all).slice(0,EXAM_N).map((it,i)=>lqStep(it,modes[i%modes.length]));
}

/* ---------- la ronda del día ---------- */
function planDaily(){
  const w=trackPick('w','quota',10);
  const xOn=trackLevel('v')>=3;                         /* acabado el nivel 2 de verbos, entran los de preposición */
  const v=trackPick('v',1,xOn?2:3,5);
  const x=xOn?trackPick('x',1,1,3):null;
  const c=trackPick('c',1,3,5), e=trackPick('e',1,3,7), u=trackPick('u',1,3,7);
  return {news:w.nw,revs:w.rv,due:w.due,verbs:v,xv:x,lands:c,expr:e,util:u,gram:gramPlan()};
}
function dailySteps(p){
  p=p||planDaily();
  const cat=(c,mkNew,mkRev)=>{ const r=c.rv.map(mkRev); if(c.nw.length) r.splice(Math.min(1,r.length),0,...c.nw.map(mkNew)); return r; };
  const lists=[
    cat(p.verbs,verbNew,verbRev).concat(p.xv?cat(p.xv,x=>lightNew(x,'v','Verbos'),x=>lightRev(x,'v','Verbos')):[]),
    cat(p.expr,x=>lightNew(x,'e','Expresiones'),x=>lightRev(x,'e','Expresiones')),
    cat(p.lands,landNew,landRev),
    cat(p.util,x=>lightNew(x,'u','Palabras útiles'),x=>lightRev(x,'u','Palabras útiles'))];
  /* lo demás, por turnos: verbo, expresión, país, palabra útil… */
  const others=[]; for(let i=0;lists.some(l=>l.length);i++){ const l=lists[i%lists.length]; if(l.length) others.push(l.shift()); }
  return mixRound(wordUnits(p.news,p.revs,10),others,gramUnit(p.gram),matchStep(p.news.concat(p.revs)));
}

/* ---------- practicar ---------- */
/* un grupo de palabras: 3 nuevas + 7 de repaso, con las mismas reglas que la ronda del día */
function poolRound(seq,l){
  const p=pickFrom(seq,wkey,l,3,10);
  if(!p.nw.length&&!p.rv.length) return [];
  return mixRound(wordUnits(p.nw,p.rv,10),[],null,matchStep(p.nw.concat(p.rv)));
}
function trackRound(t){ const l=trackLevel(t); return poolRound(TRACKS[t].seq().filter(x=>inScope(t,x,l)),l); }
/* verbos o países: 2 nuevos + 4 de repaso; el nuevo vuelve, de memoria, más tarde */
function typedRound(t,mkNew,mkRev){
  const p=trackPick(t,2,6);
  const units=p.rv.map(mkRev); p.nw.forEach((x,i)=>units.splice(Math.min(units.length,i*2),0,mkNew(x)));
  return mixRound([],units.map(u=>Object.assign(u,{cat:'o'+Math.random()})),null,null);
}
/* los temas de vocabulario: sustantivos y adjetivos, cada tema con sus niveles */
const NO_THEME=['verbos','expresiones','jerga','emails','vragen','conectores','cantidades','momento','dagen','bijwoorden','mias','prepverbos','reflexivos'];
const themeSeq=k=>THEMES[k].w.filter(w=>w.g==='sust'||w.g==='adj').sort((a,b)=>a.lv-b.lv||a.ord-b.ord);
/* nivel de un tema: el más bajo que aún no tienes dominado entero; como los demás, no vuelve atrás */
function themeLevel(k){
  S.tl=S.tl||{};
  const ws=themeSeq(k), lvls=[...new Set(ws.map(w=>w.lv))].sort((a,b)=>a-b); if(!lvls.length) return 1;
  let l=Math.max(lvls[0],S.tl[k]||0);
  for(const x of lvls){ if(x<l) continue; l=x; if(!ws.every(w=>w.lv!==x||doneItem(TRACKS.w,w))) break; }
  if(S.tl[k]!==l){ S.tl[k]=l; save(); }
  return l;
}
function themeRound(k){ const l=themeLevel(k); return poolRound(themeSeq(k).filter(w=>w.lv<=l||seen(w.k)),l); }
function themeList(){
  return TKEYS.filter(k=>!NO_THEME.includes(k)&&themeSeq(k).length).map(k=>{
    const ws=themeSeq(k), l=themeLevel(k), at=ws.filter(w=>w.lv===l);
    return {k,n:THEMES[k].n,ws,l,lvls:new Set(ws.map(w=>w.lv)).size,at:at.length,m:at.filter(w=>isMastered(w.k)).length,nx:ws.find(w=>!seen(w.k))};
  }).sort((a,b)=>(a.l-b.l)||((a.nx?a.nx.ord:9e9)-(b.nx?b.nx.ord:9e9)));
}
/* el tema recomendado: el de la próxima palabra nueva que te toca en la ronda del día */
function recTheme(){ const l=trackLevel('w'), w=WSEQ.find(x=>x.lv<=l&&!seen(x.k)); return w&&!NO_THEME.includes(w.th)?w.th:null; }

/* ---------- la prueba de la semana: sale los domingos y pregunta lo de esa semana, todo escrito ---------- */
const isTestDay=()=>dayDate(T()).getUTCDay()===0;
const testDone=()=>(S.tests||{})[weekStart()]||null;
function testSteps(){
  const ws=weekStart(), wk=k=>{ const it=S.it[k]; return !!it&&(it.fs||0)>=ws; };
  const fill=(a,b,n)=>a.concat(shuffle(b.filter(x=>!a.includes(x)))).slice(0,n);
  const lw=trackLevel('w'), pool=WSEQ.filter(w=>seen(w.k)&&!isPhrase(w.nl)&&!(S.it[w.k]||{}).flag&&inScope('w',w,lw));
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
const PRAC=['theme','expr','util','verbs','countries','xverb'];
function play(kind,arg){
  unlockAudio();
  let cfg=null;
  if(kind==='daily') cfg={title:'Ronda '+(roundsToday()+1),steps:dailySteps()};
  else if(kind==='theme') cfg={title:THEMES[arg].n+' · nivel '+themeLevel(arg),steps:themeRound(arg)};
  else if(kind==='expr') cfg={title:'Expresiones · nivel '+trackLevel('e'),steps:trackRound('e')};
  else if(kind==='util') cfg={title:'Palabras útiles · nivel '+trackLevel('u'),steps:trackRound('u')};
  else if(kind==='xverb') cfg={title:'Verbos con preposición · nivel '+trackLevel('x'),steps:trackRound('x')};
  else if(kind==='verbs') cfg={title:'Verbos · nivel '+trackLevel('v'),steps:typedRound('v',verbNew,verbRev)};
  else if(kind==='countries') cfg={title:'Países · nivel '+trackLevel('c'),steps:typedRound('c',landNew,landRev)};
  else if(kind==='fails'){ const ws=failWords().slice(0,10); cfg={title:'Mis fallos',steps:[...ws.flatMap(reviewUnit),matchStep(ws)]}; }
  else if(kind==='lesson') cfg={title:LES[arg].n,steps:lessonRound(arg),lesson:arg,norq:true};
  else if(kind==='exam'){
    if(!blockReady(arg)){ toast('Aprueba antes todas las lecciones del bloque '+arg+'.'); return; }
    cfg={title:'Examen del bloque '+arg,steps:examSteps(arg),exam:arg,norq:true};
  }
  else if(kind==='test'){
    if(testDone()){ toast('La prueba de esta semana ya está hecha.'); return; }
    if(!isTestDay()){ toast('La prueba de la semana sale el domingo.'); return; }
    cfg={title:'Prueba de la semana',steps:testSteps(),test:true,norq:true};
  }
  else if(kind==='blitz'){
    const lw=trackLevel('w');
    let pool=WSEQ.filter(w=>(seen(w.k)&&inScope('w',w,lw)||w.lv<=1)&&!isPhrase(w.nl)); if(pool.length<8) pool=WSEQ.filter(w=>w.lv<=2&&!isPhrase(w.nl));
    cfg={title:'Blitz 60',steps:[],timed:60000,gen:()=>{ let w; do{ w=pick(pool); }while(R.last===w); R.last=w; return {t:Math.random()<0.6?'mc-es':'mc-nl',w,key:w.k,cat:wcat(w)}; }};
  }
  if(!cfg) return;
  cfg.steps=(cfg.steps||[]).filter(Boolean);
  if(!cfg.timed&&!cfg.steps.length){ toast('Aquí no hay nada que practicar ahora mismo.'); return; }
  cfg.mode=kind; cfg.arg=arg; cfg.prac=PRAC.includes(kind);
  startRun(cfg);
}
