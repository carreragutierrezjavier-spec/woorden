'use strict';
/* Woorden · núcleo: utilidades, estado guardado, repaso espaciado, voz y sonido */

/* ---------- utilidades ---------- */
const $=id=>document.getElementById(id);
function H(sel,props,...kids){
  const parts=sel.split('.'), e=document.createElement(parts[0]||'div');
  if(parts.length>1) e.className=parts.slice(1).join(' ');
  if(props) for(const k in props){
    const v=props[k];
    if(v==null||v===false) continue;
    if(k==='text') e.textContent=v;
    else if(k==='html') e.innerHTML=v;
    else if(k==='style') e.style.cssText=v;
    else if(k.slice(0,2)==='on') e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v===true?'':v);
  }
  kids.flat().forEach(c=>{ if(c!=null&&c!==false) e.append(c.nodeType?c:document.createTextNode(String(c))); });
  return e;
}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }
const pick=a=>a[Math.random()*a.length|0];
const first=s=>String(s).split('|')[0];
const pad=n=>String(n).padStart(2,'0');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hash(s){ let h=7; for(const ch of String(s)) h=(h*31+ch.charCodeAt(0))|0; return Math.abs(h); }

/* días como números enteros (día local) */
function dayNum(d){ d=d||new Date(); return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); }
const T=()=>dayNum();
const dayDate=n=>new Date(n*864e5);
const MESES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const dayLabel=n=>{ const d=dayDate(n); return d.getUTCDate()+' '+MESES[d.getUTCMonth()]; };

/* ---------- estado ---------- */
const KEY='woorden.v3';
function blank(){
  return {v:3,it:{},xp:0,coins:0,
    day:{d:0,xp:0,done:false,sess:0,wheel:false,chest:0},
    streak:{last:0,n:0},best:{},
    opt:{sfx:true,voice:true,vname:'',rate:0.8,size:'normal',wmode:'type'},
    inv:{freeze:0,time15:0,fifty:0,hint:0},skins:['delft'],skin:'delft',
    stats:{},life:{},mis:{d:0,list:[]},ach:{},tiles:{},log:{},custom:[],pins:['werk','jachtbouw'],nem:{},pend:0,
    srs:2,sk:{},td:{d:0,k:{},r:0},flags:[],story:{u:1,done:{},lu:0},tests:{},gl:{},me:null};
}
function fill(s){
  const b=blank(), oldSrs=s.srs!==2;
  if(oldSrs) s.srs=1;
  for(const k in b) if(s[k]==null) s[k]=b[k];
  s.opt=Object.assign(b.opt,s.opt); s.inv=Object.assign(b.inv,s.inv); s.day=Object.assign(b.day,s.day); s.story=Object.assign(b.story,s.story);
  if(oldSrs) migrateSrs(s);
  /* la voz se entendía mal: más despacio para todos los que la tenían a la velocidad de antes */
  /* versión 6: «dominada» exige haberla escrito bien tres días distintos. Las que estaban dominadas sin eso
     vuelven a «aprendiendo» y se comprueban escribiéndolas en los próximos días. Los puntos no cambian. */
  if(!s.v6){
    s.v6=1; const t=T();
    /* lo personal (errores de tus textos) solo para quien ya venía jugando */
    s.own=(s.xp||0)>=1500||!!(s.sk&&s.sk.mios&&s.sk.mios.n);
    if(!(s.xp>0)) s.pins=[];
    for(const k in s.it){ const it=s.it[k]; if(k.slice(0,2)!=='w:'||it.tw!=null) continue; it.tw=0; if((it.iv||0)>=14) it.d=Math.min(it.d||t,t+hash(k)%12); }
  }
  /* 6.1: una regla solo se domina con respuestas escritas. Los aciertos de antes (eligiendo) pasan a contar como «elegidos» */
  if(!s.v61){
    s.v61=1;
    for(const id in s.sk){ if(id.slice(0,4)==='puz:'||id==='v4'||id==='dehet'||id==='fw') continue; const k=s.sk[id]; if(k&&k.h) k.h=k.h.replace(/1/g,'c'); }
  }
  /* versión 7: todo se domina igual, escribiéndolo bien tres días distintos. Lo que ya estaba dominado se respeta */
  if(!s.v7){
    s.v7=1;
    for(const k in s.it){
      const it=s.it[k], pre=k.slice(0,2);
      if(pre==='w:'){ if((it.tw||0)>=2&&(it.iv||0)>=14) it.tw=3; }
      else if(pre==='v:'||pre==='c:'){ if(it.tw==null) it.tw=(it.iv||0)>=14?3:(it.iv||0)>=3?2:((it.r||0)>0&&it.lr!==0?1:0); }
    }
  }
  if(!s.vfix){ s.vfix=1; if(!s.opt.rate||Math.abs(s.opt.rate-0.9)<0.01) s.opt.rate=0.8; else if(Math.abs(s.opt.rate-0.75)<0.01) s.opt.rate=0.65; else if(Math.abs(s.opt.rate-1.05)<0.01) s.opt.rate=0.95; }
  return s;
}
/* convierte el progreso de la versión anterior (cajas 0-5) al repaso por días */
function fromV2(o){
  const s=blank(), t=T();
  s.xp=o.xp||0; s.coins=o.coins||0; s.best=o.best||{};
  if(o.opt){ s.opt.sfx=o.opt.sfx!==false; s.opt.voice=o.opt.voice!==false; }
  Object.assign(s.inv,o.inv||{});
  if(Array.isArray(o.skins)&&o.skins.length) s.skins=o.skins;
  s.skin=o.skin||'delft';
  const L=o.life||{};
  s.life={ok:L.ok||0,maxCombo:L.maxCombo||0,maxStreak:L.maxStreak||0,verbs:L.verbs||0,puzFirst:L.puzFirst||0,chatP:L.chatP||0,mis:L.mis||0,bought:L.bought||0,times:L.times||0};
  const map=[[1,0],[2,0],[3,1],[4,2],[5,5],[5,10]];
  const items=o.items||{};
  for(const k in items){
    const it=items[k]||{}, b=it.b||0, w=it.w||0; if(!b&&!w) continue;
    const m=map[Math.min(5,b)]; s.it[k]={s:m[0],d:t+m[1],w,r:b};
  }
  const toDay=str=>{ const p=String(str||'').split('-').map(Number); return p.length===3?dayNum(new Date(p[0],p[1]-1,p[2])):0; };
  if(o.streak&&o.streak.last) s.streak={last:toDay(o.streak.last),n:o.streak.n||0};
  if(o.day&&toDay(o.day.d)===t){ s.day.d=t; s.day.xp=o.day.xp||0; s.day.done=!!o.day.done; }
  s.from=2;
  return s;
}
function load(){
  let s=null;
  try{ s=JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){}
  if(!s||s.v!==3){
    s=null;
    try{ const o=JSON.parse(localStorage.getItem('woorden.v2')||'null'); if(o&&o.v===2) s=fromV2(o); }catch(e){}
    if(!s) s=blank();
  }
  return fill(s);
}
let S=load();
let saveT=null;
function flush(){ clearTimeout(saveT); saveT=null; try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
function save(now){ if(now) return flush(); if(!saveT) saveT=setTimeout(flush,400); }
addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) flush(); });

function exportCode(){ flush(); return 'W3.'+btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
function importCode(str){
  str=String(str||'').trim(); let o=null;
  try{ o=JSON.parse(decodeURIComponent(escape(atob(str.replace(/^W[23]\./,''))))); }
  catch(e){ try{ o=JSON.parse(str); }catch(e2){ return false; } }
  if(o&&o.v===3) S=fill(o); else if(o&&o.v===2) S=fill(fromV2(o)); else return false;
  flush(); return true;
}

function ensureDay(){ const t=T(); if(S.day.d!==t) S.day={d:t,xp:0,done:false,sess:0,wheel:false,chest:0}; }
function streakNow(){ const t=T(); return (S.streak.last===t||S.streak.last===t-1)?S.streak.n:0; }
function logDay(){ const t=T(); return S.log[t]||(S.log[t]={x:0,o:0,b:0,n:0,t:0,m:0}); }
function life(k,n){ S.life[k]=(S.life[k]||0)+(n==null?1:n); }

/* ---------- palabras propias del usuario ---------- */
/* de etapas fijas (v3) a intervalos con facilidad propia (v4) */
function migrateSrs(s){
  const OLD=[0,0,1,3,7,14,30,60,120,240];
  for(const k in s.it){
    const it=s.it[k]; if(it.iv!=null) continue;
    it.iv=OLD[Math.min(9,it.s||0)]; it.ef=clamp(2.5-0.12*Math.min(it.w||0,6),1.3,2.5);
    it.lr=it.w&&it.s<=1?0:1; it.ls=Math.min(T(),(it.d||T())-it.iv);
  }
  s.srs=2;
}
function loadCustom(){
  if(THEMES.mias) THEMES.mias.w.length=0;
  else{ THEMES.mias={k:'mias',n:'Mis palabras',lv:1,w:[]}; TKEYS.push('mias'); }
  (S.custom||[]).forEach(c=>THEMES.mias.w.push({nl:c[0],es:c[1],th:'mias',k:'w:'+c[0],lv:1,mine:true}));
  buildWordIndex();
}
let ALLW=[], WBY={};
function buildWordIndex(){
  TKEYS.forEach(k=>THEMES[k].w.forEach((w,i)=>{ w.i=i; }));
  ALLW=TKEYS.flatMap(k=>THEMES[k].w); WBY={};
  ALLW.forEach(w=>w.nl.split('|').forEach(a=>{ WBY[norm(a)]=w; }));
  buildGroups(ALLW);
  applyOrder(ALLW);
}

/* ---------- repaso espaciado ---------- */
/* cada elemento guarda: iv (días hasta el siguiente repaso; 0 = aprendiéndolo), ef (lo fácil que te resulta),
   d (día en que toca), w y r (fallos y aciertos), ls (último día visto), lr (si la última vez acertaste) */
const MATURE=14;
const ivStage=iv=>iv<=0?1:iv<3?2:iv<7?3:iv<14?4:iv<30?5:iv<60?6:iv<120?7:iv<240?8:9;
const stage=k=>{ const it=S.it[k]; return it?(it.r||it.iv>0?ivStage(it.iv||0):0):0; };
const seen=k=>!!S.it[k];
const isDue=k=>{ const it=S.it[k]; return !!it&&it.d<=T(); };
/* dominada: escrita bien en tres días distintos, o en cinco rondas distintas (aunque sean del mismo día).
   Vale para todo: palabras, verbos, países, expresiones y gramática. Elegir entre opciones no cuenta */
const NEED_TW=3, NEED_TS=5;
const needsTyping=k=>true;
const isMastered=k=>{ const it=S.it[k]; return !!it&&((it.tw||0)>=NEED_TW||(it.ts||0)>=NEED_TS); };
/* expresiones y palabras útiles: se preguntan casi siempre con opciones o de oído, así que se espacian algo más sin escribirlas */
const isLight=k=>{ const w=KW[k]; return !!w&&(w.g==='expr'||w.g==='util'); };
const mastered=(list,keyFn)=>list.filter(x=>isMastered(keyFn?keyFn(x):x.k)).length;
const learned=(list,keyFn)=>list.filter(x=>seen(keyFn?keyFn(x):x.k)).length;
const newIt=t=>({iv:0,ef:2.5,d:t,w:0,r:0,ls:t,lr:null,fs:t});
/* la presentación de una palabra nueva: queda «vista», aprendiéndola */
function markSeen(k){ if(!S.it[k]){ S.it[k]=newIt(T()); save(); return true; } return false; }
/* escalera de cada palabra: 0 = recién presentada (se elige entre cuatro) · 1 = se reconoce (de oído o leyéndola) · 2 = ya se escribe.
   Cada acierto sube un peldaño; cada fallo baja uno. Para las que venían de antes se deduce de cómo iban. */
function wlevel(k){
  const it=S.it[k]; if(!it) return 0;
  if(it.l!=null) return it.l;
  if((it.tw||0)>0) return 2;
  if((it.r||0)>=3&&it.lr!==0&&T()-(it.ls||0)<7) return 2;
  return (it.r||0)>=1?1:0;
}
/* hay que volver a presentarla: dos fallos seguidos, o lleva semanas sin salir y nunca la has escrito */
function needPresent(k){
  const it=S.it[k]; if(!it||k.slice(0,2)!=='w:') return false;
  if(it.pd===T()) return false;
  return (it.fc||0)>=2||((it.tw||0)===0&&wlevel(k)<2&&(it.r||0)>0&&T()-(it.ls||0)>=14);
}
function mark(k,good,opt){
  opt=opt||{};
  const t=T(); let it=S.it[k]; const isNew=!it, isW=k.slice(0,2)==='w:';
  if(!it) it=S.it[k]=newIt(t);
  if(it.ef==null){ it.ef=2.5; it.iv=it.iv||0; }
  const due=it.d<=t, lv=isW?wlevel(k):0;
  it.ls=t; it.lr=good?1:0;
  if(opt.prac) it.pr=1;                                      /* aprendida en Practicar: entra en los repasos del día */
  if(!good&&isNew&&opt.first){                               /* no la conocía: empieza a aprenderla, sin contarla como fallo */
    it.iv=0; it.d=t; it.ft=0; it.fd=t; it.l=0; save(); return true;
  }
  if(good){
    it.r++; it.fc=0;
    if(opt.typed){ if(it.td!==t){ it.tw=(it.tw||0)+1; it.td=t; } if(opt.run&&it.tr!==opt.run){ it.ts=(it.ts||0)+1; it.tr=opt.run; } if(isW) it.l=2; }
    else if(isW) it.l=Math.min(2,lv+1);
    if(opt.known) it.iv=Math.max(it.iv,3);                  /* la sabía sin haberla visto nunca */
    else if(it.iv<=0) it.iv=1;                               /* aprendiéndola: vuelve mañana */
    else if(due){                                            /* repaso a tiempo (o con retraso): el intervalo crece */
      const late=Math.max(0,t-it.d);
      it.iv=Math.min(365,Math.max(it.iv+1,Math.round((it.iv+late*0.5)*it.ef)));
      it.ef=Math.min(2.8,it.ef+0.02);
    }
    else{ save(); return isNew; }                            /* repasada antes de tiempo: no cambia nada */
    /* hasta dominarla, los repasos van seguidos: al día siguiente, a los dos días y a los cuatro; después ya se espacian */
    if(!isMastered(k)) it.iv=Math.min(it.iv,[1,2,4][it.tw||0]||4);
    /* mientras solo se elige, no se espacia: mañana, y a los tres días ya toca escribirla */
    if(isW&&!opt.typed) it.iv=Math.min(it.iv,it.l>=2?(isLight(k)?6:3):1);
    it.d=t+it.iv;
  }else{
    it.w++; it.ef=Math.max(1.3,it.ef-(opt.near?0.1:0.2)); it.iv=0;
    if(isW&&!opt.near) it.l=Math.max(0,lv-1);
    it.fc=(it.fc||0)+1;
    S.nem[k]=(S.nem[k]||0)+1;
    it.ft=it.fd===t?(it.ft||0)+1:1; it.fd=t;
    it.d=it.ft>=3?t+1:t;                                     /* tras tres fallos el mismo día, se deja para mañana */
  }
  save(); return isNew;
}
function markNear(k){ return mark(k,false,{near:true}); }
/* «ya me la sé»: no se da por dominada; mañana se comprueba escribiéndola */
function markKnown(k){ const t=T(), it=S.it[k]||newIt(t); Object.assign(it,{iv:Math.max(it.iv||0,1),ef:2.6,d:t+1,ls:t,lr:1,l:2}); it.r=Math.max(1,it.r||0); S.it[k]=it; save(); }
function dueIn(k){ const it=S.it[k]; return it?it.d-T():null; }
function statusOf(k){ const it=S.it[k]; if(!it) return 'new'; return isMastered(k)?'done':'learning'; }

/* ---------- lo que ya ha salido hoy: para no repetir ---------- */
function td(){ const t=T(); if(!S.td||S.td.d!==t) S.td={d:t,k:{},r:0}; return S.td; }
const shownToday=k=>td().k[k]||0;
function markShown(k){ if(!k) return; const x=td(); x.k[k]=(x.k[k]||0)+1; }
/* fallado hoy y todavía pendiente: puede volver a salir (hasta tres veces) */
const retryToday=k=>{ const it=S.it[k]; return !!it&&it.lr===0&&it.ls===T()&&it.d<=T()&&shownToday(k)<3; };

/* ---------- destrezas de gramática: últimas respuestas de cada una ---------- */
function skillHit(id,good){
  if(!id) return;
  const s=S.sk[id]||(S.sk[id]={h:'',n:0,ls:0});
  s.h=(s.h+(good?'1':'0')).slice(-30); s.n++; s.ls=T();
}
/* una regla va mal: de las últimas seis respuestas, la mitad o más falladas */
const skillWeak=id=>{ const s=S.sk[id]; if(!s||s.n<4) return false; const h=s.h.slice(-6); return h.split('').filter(c=>c==='0').length>=3; };
function skillState(id){
  const s=S.sk[id]; if(!s||!s.n) return {n:0,acc:0,done:false,ls:0,label:'Sin empezar'};
  const h=s.h.slice(-20), acc=h.split('').filter(c=>c!=='0').length/h.length;
  const done=s.n>=20&&acc>=0.9;
  return {n:s.n,acc,done,ls:s.ls,label:done?'Dominada':(s.n<5?s.n+(s.n===1?' respuesta':' respuestas'):Math.round(acc*100)+' % de acierto')};
}

/* ---------- niveles ---------- */
const LEVELS=[[0,'Toerist'],[300,'Nieuwkomer'],[800,'Fietser'],[1600,'Kaasliefhebber'],[3000,'Buurman'],[5000,'Collega'],
  [8000,'Polderaar'],[12000,'Stroopwafelmeester'],[17000,'Echte Hollander'],[25000,'Kaaskop'],[36000,'Grachtenkenner'],
  [50000,'Molenaar'],[70000,'Dijkgraaf'],[95000,'Burgemeester'],[130000,'Koning van de polder']];
function levelOf(xp){ let i=0; for(let k=0;k<LEVELS.length;k++) if(xp>=LEVELS[k][0]) i=k; return i; }
/* el mínimo del día son dos rondas del día; con eso se mantiene la racha */
const ROUNDS=2;
const roundsToday=()=>S.day.d===T()?(S.day.sess||0):0;
/* referencia de puntos de un día cumplido, solo para colorear las gráficas */
const goalXp=()=>400;
function dayCheck(){
  if(S.day.done||roundsToday()<ROUNDS) return false;
  const t=T();
  S.day.done=true;
  S.streak.n=(S.streak.last===t-1)?S.streak.n+1:(S.streak.last===t?S.streak.n:1);
  S.streak.last=t; S.life.maxStreak=Math.max(S.life.maxStreak||0,S.streak.n);
  save(); return true;
}

/* ---------- lecciones de gramática ---------- */
/* de cada lección se guarda: h (últimas respuestas), n, ok (día en que se aprobó), tw (días distintos con acierto escrito),
   iv y d (repaso espaciado de las aprobadas), fc (fallos seguidos) */
/* de cada lección se guarda además: tc (respuestas escritas bien) y ts (rondas distintas con una escrita bien) */
const GL0={h:'',n:0,ok:0,tw:0,td:0,ts:0,tr:0,tc:0,iv:0,d:0,fc:0,ls:0};
function gl(id){ S.gl=S.gl||{}; return S.gl[id]||(S.gl[id]=Object.assign({},GL0)); }
const glPeek=id=>(S.gl||{})[id]||GL0;
const lesPassed=id=>!!glPeek(id).ok;
const lesDone=id=>{ const g=glPeek(id); return (g.tw||0)>=NEED_TW||(g.ts||0)>=NEED_TS; };
const lesAcc=id=>{ const h=glPeek(id).h.slice(-10); return h?h.split('').filter(c=>c==='1').length/h.length:0; };
const LES_PASS=9, LES_TYPED=4;
function lesHit(id,good,typed,run){
  const g=gl(id), t=T();
  g.h=(g.h+(good?'1':'0')).slice(-12); g.n++; g.ls=t;
  if(good){ g.fc=0; if(typed){ g.tc=(g.tc||0)+1; if(g.td!==t){ g.tw=(g.tw||0)+1; g.td=t; } if(run&&g.tr!==run){ g.ts=(g.ts||0)+1; g.tr=run; } } } else g.fc=(g.fc||0)+1;
  if(!g.ok){
    /* se aprueba con 9 de las últimas 10, y con al menos 4 respuestas escritas bien */
    const h=g.h.slice(-10);
    if(g.n>=10&&h.split('').filter(c=>c==='1').length>=LES_PASS&&(g.tc||0)>=LES_TYPED){ g.ok=t; g.iv=2; g.d=t+2; return 'passed'; }
  }else if(!good){ g.iv=1; g.d=t+1; }
  else if(g.d<=t){ g.iv=Math.min(60,Math.max(2,(g.iv||1)*2)); g.d=t+g.iv; }
  return '';
}
/* bloques de gramática: A1, A2, B1 y B1+. El siguiente se abre al aprobar todas las lecciones y el examen del bloque */
const GBLOCKS=['A1','A2','B1','B1+'];
const blockIds=b=>LKEYS.filter(id=>LES[id].bl===b);
const examPassed=b=>!!(S.gx||{})[b];
const blockReady=b=>blockIds(b).every(lesPassed);
const gramBlock=()=>GBLOCKS.find(b=>!examPassed(b))||null;
function curLesson(){ const b=gramBlock(); return (b?blockIds(b):LKEYS).find(id=>!lesPassed(id))||null; }
const lessonsPassed=()=>LKEYS.filter(lesPassed).length;
const lessonsDone=()=>LKEYS.filter(lesDone).length;
/* semanas (de lunes a domingo), para la liga */
const weekStart=t=>{ t=t==null?T():t; return t-((dayDate(t).getUTCDay()+6)%7); };
function weekXp(ws){ let x=0; for(let d=ws;d<ws+7;d++) x+=(S.log[d]||{}).x||0; return x; }

/* ---------- comprobar respuestas ---------- */
const DIA=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function clean(s){ return (s||'').toLowerCase().replace(/[.,!?¿¡;:…"“”’'()]/g,' ').replace(/\s+/g,' ').trim(); }
function norm(s){ return DIA(clean(s)); }
const ARTS=['de ','het ','een '];
const artOf=s=>{ for(const a of ARTS) if(s.startsWith(a)) return a.trim(); return null; };
const strip=s=>{ for(const a of ARTS) if(s.startsWith(a)) return s.slice(a.length); return s; };
function diaNote(input,answer){
  return (clean(input)!==clean(answer)&&norm(input)===norm(answer))?'Ojo con la ortografía: se escribe «'+answer+'».':'';
}
function eqAny(input,ans){ return ans.split('|').find(a=>norm(input)===norm(a))||null; }
function lev(a,b){
  if(Math.abs(a.length-b.length)>1) return 2;
  const m=[]; for(let i=0;i<=a.length;i++){ m[i]=[i]; }
  for(let j=1;j<=b.length;j++) m[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++)
    m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return m[a.length][b.length];
}
/* v: 'ok' | 'near' (artículo o una letra) | 'bad' */
function judgeWord(input,answer){
  const alts=answer.split('|'), i=norm(input);
  if(!i) return {v:'bad',note:''};
  for(const a of alts){
    const n=norm(a);
    if(i===n) return {v:'ok',note:diaNote(input,a),hit:a};
    const aa=artOf(n), ia=artOf(i);
    if(aa&&strip(i)===strip(n)){
      if(!ia) return {v:'near',art:true,note:'La palabra está bien, pero falta el artículo: «'+aa+'».'};
      return {v:'near',art:true,note:'Artículo equivocado: has puesto «'+ia+'» y es «'+aa+'».'};
    }
  }
  for(const a of alts){ const n=norm(a); if(n.length>=6&&lev(i,n)===1) return {v:'near',note:'Se te ha ido una letra.'}; }
  return {v:'bad',note:''};
}
const glosses=es=>es.replace(/\([^)]*\)/g,'').split(',').map(g=>norm(g)).filter(Boolean);
function isSynonym(input,w){
  const o=WBY[norm(input)]; if(!o||o===w) return false;
  const a=glosses(o.es), b=glosses(w.es); return a.some(g=>b.includes(g));
}
const isPhrase=nl=>first(nl).trim().split(/\s+/).length>=4;
const isNoun=w=>/^(de|het) /.test(w.nl)&&!w.nl.includes('|')&&!/^(los|las) |\(plural\)/.test(w.es);

/* ---------- números y horas ---------- */
const SM=['nul','een','twee','drie','vier','vijf','zes','zeven','acht','negen','tien','elf','twaalf','dertien','veertien','vijftien','zestien','zeventien','achttien','negentien'];
const TN=['','','twintig','dertig','veertig','vijftig','zestig','zeventig','tachtig','negentig'];
function nlNum(n){
  if(n<20) return SM[n];
  if(n<100){ const t=Math.floor(n/10),u=n%10; if(!u) return TN[t]; const us=SM[u]; return us+(us.endsWith('e')?'ën':'en')+TN[t]; }
  if(n<1000){ const h=Math.floor(n/100),r=n%100; const hs=(h===1?'':SM[h])+'honderd'; return r?hs+nlNum(r):hs; }
  const th=Math.floor(n/1000),r=n%1000; const ts=(th===1?'':nlNum(th))+'duizend'; return r?ts+nlNum(r):ts;
}
function nlYear(y){ if(y>=1100&&y<2000){ const c=Math.floor(y/100),r=y%100; return nlNum(c)+'honderd'+(r?nlNum(r):''); } return nlNum(y); }
const HW=['twaalf','één','twee','drie','vier','vijf','zes','zeven','acht','negen','tien','elf','twaalf'];
const hw=h=>HW[((h-1)%12+12)%12+1];
function nlTime(h,m){
  const c=hw(h), n=hw(h+1);
  return {0:c+' uur',5:'vijf over '+c,10:'tien over '+c,15:'kwart over '+c,20:'tien voor half '+n,25:'vijf voor half '+n,
    30:'half '+n,35:'vijf over half '+n,40:'tien over half '+n,45:'kwart voor '+n,50:'tien voor '+n,55:'vijf voor '+n}[m];
}
function makeNum(type){
  if(type==='n1'){ const n=rnd(0,20); const w=n===1?'één':nlNum(n); return {say:w,ans:String(n),show:String(n),word:w,kind:'num'}; }
  if(type==='n2'){ const n=rnd(21,99); return {say:nlNum(n),ans:String(n),show:String(n),word:nlNum(n),kind:'num'}; }
  if(type==='n3'){ const n=rnd(100,999); return {say:nlNum(n),ans:String(n),show:String(n),word:nlNum(n),kind:'num'}; }
  if(type==='y'){ const y=rnd(1950,2030); return {say:nlYear(y),ans:String(y),show:String(y),word:nlYear(y),kind:'year'}; }
  const h=rnd(1,12), m=rnd(0,11)*5, w=nlTime(h,m);
  return {say:'Het is '+w+'.',h,m,show:h+':'+pad(m),word:w,kind:'time'};
}

/* ---------- voz ---------- */
let voices=[], voice=null;
function voiceScore(v){
  const n=(v.name||'').toLowerCase(), l=(v.lang||'').toLowerCase().replace('_','-');
  let s=0;
  if(l==='nl-nl') s+=6; else if(l==='nl-be') s+=2;
  if(/natural|neural|premium|enhanced|mejorad|siri/.test(n)) s+=5;
  if(/google/.test(n)) s+=3;
  if(/xander|claire|colette|fenna|maarten|flo/.test(n)) s+=1;
  if(/compact|espeak/.test(n)) s-=3;
  if(v.localService===false) s+=1;
  return s;
}
function loadVoices(){
  if(!window.speechSynthesis) return;
  const all=speechSynthesis.getVoices()||[];
  voices=all.filter(v=>(v.lang||'').toLowerCase().startsWith('nl')).sort((a,b)=>voiceScore(b)-voiceScore(a));
  voice=voices.find(v=>v.name===S.opt.vname)||voices[0]||null;
  if(typeof onVoices==='function') onVoices();
}
if(window.speechSynthesis){
  loadVoices();
  try{ speechSynthesis.addEventListener('voiceschanged',loadVoices); }catch(e){ speechSynthesis.onvoiceschanged=loadVoices; }
  setTimeout(loadVoices,600); setTimeout(loadVoices,2000);
}
let lastU=null, lastSaid={t:'',at:0};
/* el texto que se lee: la primera forma, sin paréntesis ni puntos suspensivos */
const sayText=t=>first(String(t==null?'':t)).replace(/\([^)]*\)/g,'').replace(/…/g,'').replace(/\s+/g,' ').trim();
/* nombre del audio grabado de cada texto (FNV-1a de 32 bits del texto en minúsculas); lo usa también tools/audio-texts.js */
function sayKey(t){ const s=String(t).toLowerCase(); let h=0x811c9dc5; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; } return ('0000000'+h.toString(16)).slice(-8); }

/* voces naturales: tres voces grabadas (audio/1, audio/2, audio/3) que se van turnando.
   js/audio-keys.js dice qué textos están grabados; lo demás (y lo que no se puede descargar) lo lee la voz del móvil */
const AUK=new Set();
if(typeof AUDIO_KEYS==='string') for(let i=0;i+8<=AUDIO_KEYS.length;i+=8) AUK.add(AUDIO_KEYS.substr(i,8));
const natOn=()=>S.opt.nat!==false&&AUK.size>0;
const hasClip=t=>AUK.has(sayKey(sayText(t)));
/* se puede preguntar de oído si hay voz del móvil o si esa palabra está grabada */
const canHear=t=>!!voice||(natOn()&&(t==null||hasClip(t)));
let AU=null, auTok=0, auTurn=0, auLastV=1;
const AUB=new Map();
const AU_SILENT='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABAAAAlgAenp6enp6enp6enp6enp6enp6enp6enp6pqampqampqampqampqampqampqampqamptPT09PT09PT09PT09PT09PT09PT09PT09P/////////////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCcQAAAAAAAAJY+/rsqgAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
function auEl(){
  if(!AU){ AU=new Audio(); AU.preload='auto'; try{ AU.preservesPitch=true; AU.webkitPreservesPitch=true; AU.mozPreservesPitch=true; }catch(e){} }
  return AU;
}
/* en el iPhone el audio solo puede sonar solo si antes ha sonado con un toque: el primer toque suena en silencio */
function auUnlock(){
  document.removeEventListener('pointerdown',auUnlock,true); document.removeEventListener('keydown',auUnlock,true);
  try{ const a=auEl(); if(!a.src){ a.src=AU_SILENT; const p=a.play(); if(p&&p.catch) p.catch(()=>{}); } }catch(e){}
}
document.addEventListener('pointerdown',auUnlock,true); document.addEventListener('keydown',auUnlock,true);
/* cada audio se descarga una vez (y el modo sin conexión lo guarda); aquí quedan los últimos 80 listos para sonar */
async function auBlob(url){
  if(AUB.has(url)) return AUB.get(url);
  const r=await fetch(url); if(!r.ok) throw new Error('audio '+r.status);
  const u=URL.createObjectURL(await r.blob());
  AUB.set(url,u);
  if(AUB.size>80){ const [k,v]=AUB.entries().next().value; AUB.delete(k); try{ URL.revokeObjectURL(v); }catch(e){} }
  return u;
}
function playNat(t,k,rate,again){
  const v=again?auLastV:(auTurn++%3)+1; auLastV=v;
  const tok=++auTok, url='audio/'+v+'/'+k+'.mp3';
  /* misma velocidad que la voz del móvil: «Normal» y 0,9 suenan tal cual se grabaron; al repetir, más despacio */
  const pr=Math.max(0.5,Math.min(1.6,(rate||1)/0.9*(S.opt.rate||0.8)/0.8*(again?0.75:1)));
  auBlob(url).then(u=>{
    if(tok!==auTok) return;
    const a=auEl(); try{ a.pause(); }catch(e){}
    a.src=u; a.defaultPlaybackRate=pr; a.playbackRate=pr;
    const p=a.play();
    if(p&&p.catch) p.catch(e=>{ if(tok===auTok&&!(e&&e.name==='AbortError')) sayTTS(t,rate,again); });
  }).catch(()=>{ if(tok===auTok) sayTTS(t,rate,again); });
}
function say(text,rate){
  const t=sayText(text); if(!t) return;
  /* si tocas el mismo altavoz dos veces seguidas, la segunda va más despacio */
  const now=Date.now(), again=lastSaid.t===t&&now-lastSaid.at<6000;
  lastSaid={t,at:again?0:now};
  const k=sayKey(t);
  if(natOn()&&AUK.has(k)){ try{ window.speechSynthesis&&speechSynthesis.cancel(); }catch(e){} playNat(t,k,rate,again); return; }
  auTok++; try{ AU&&AU.pause(); }catch(e){}
  sayTTS(t,rate,again);
}
/* la voz del móvil */
function sayTTS(t,rate,again){
  if(!window.speechSynthesis||!t) return;
  try{
    const u=new SpeechSynthesisUtterance(t);
    u.lang=voice?(voice.lang||'nl-NL').replace('_','-'):'nl-NL';
    if(voice) u.voice=voice;
    u.rate=(rate||1)*(S.opt.rate||0.8)*(again?0.7:1);
    lastU=u;                       /* evita que el navegador lo descarte a medias */
    const go=()=>{ try{ speechSynthesis.resume(); speechSynthesis.speak(u); }catch(e){} };
    /* en Android, cancelar y hablar seguido se come la frase nueva: se deja un respiro */
    if(speechSynthesis.speaking||speechSynthesis.pending){ speechSynthesis.cancel(); setTimeout(go,70); } else go();
  }catch(e){}
}
const autoSay=(text,rate)=>{ if(S.opt.voice) say(text,rate); };
function hush(){ auTok++; try{ AU&&AU.pause(); }catch(e){} try{ window.speechSynthesis&&speechSynthesis.cancel(); }catch(e){} }
const SPK='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a6.8 6.8 0 0 1 0 13.4v2.1a8.9 8.9 0 0 0 0-17.6z"/></svg>';
function speakBtn(text,small,rate){
  return H('button.speak'+(small?'.sm':''),{type:'button','aria-label':'Escuchar',html:SPK,
    onclick:e=>{ e.stopPropagation(); say(typeof text==='function'?text():text,rate); }});
}

/* ---------- sonido ---------- */
let actx=null;
function tone(freqs,type,step,len,vol){
  if(!S.opt.sfx) return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    if(actx.state==='suspended') actx.resume();
    freqs.forEach((f,i)=>{
      const o=actx.createOscillator(), g=actx.createGain(), t=actx.currentTime+i*step;
      o.type=type; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||0.12,t+0.012); g.gain.exponentialRampToValueAtTime(0.0001,t+len);
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t+len+0.02);
    });
  }catch(e){}
}
function sfx(kind,n){
  if(kind==='ok'){ const up=Math.pow(1.045,clamp(n||0,0,14)); tone([660*up,880*up],'sine',0.07,0.16); }
  else if(kind==='bad'){ tone([220,170],'triangle',0.09,0.2); try{ navigator.vibrate&&navigator.vibrate(35); }catch(e){} }
  else if(kind==='crit') tone([880,1108,1318,1760],'sine',0.06,0.22,0.14);
  else if(kind==='coin') tone([1318,1760],'square',0.05,0.09,0.05);
  else if(kind==='level') tone([523,659,784,1046,1318],'sine',0.09,0.3,0.14);
  else if(kind==='chest') tone([392,523,659,784,1046],'triangle',0.08,0.28,0.13);
  else if(kind==='tick') tone([900],'square',0,0.03,0.04);
  else if(kind==='tap') tone([520],'sine',0,0.05,0.05);
}
let unlocked=false;
function unlockAudio(){
  if(unlocked) return; unlocked=true;
  try{ actx=actx||new (window.AudioContext||window.webkitAudioContext)(); actx.resume(); }catch(e){}
  try{ if(window.speechSynthesis){ const u=new SpeechSynthesisUtterance(' '); u.volume=0; speechSynthesis.speak(u); } }catch(e){}
}
addEventListener('pointerdown',unlockAudio,{once:true});
