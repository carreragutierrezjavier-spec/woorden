'use strict';
/* Woorden · perfil de cada jugador, copia del progreso en la nube y liga.
   La app funciona sin conexión: todo se guarda primero en el móvil y se sube cuando hay red. */

const SUPA={url:'https://fzloqrsjlssxzxcmkyvy.supabase.co',key:'sb_publishable_kt5YsBOOjGl24AuZ-iG43g_O8-8KAIH'};
try{ const o=localStorage.getItem('woorden.api'); if(o) SUPA.url=o; }catch(e){}
const NET={last:0,err:'',busy:false};

async function rpc(fn,body,ms){
  const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),ms||12000);
  try{
    const r=await fetch(SUPA.url+'/rest/v1/rpc/'+fn,{method:'POST',signal:ctl.signal,
      headers:{apikey:SUPA.key,'Content-Type':'application/json'},body:JSON.stringify(body||{})});
    const txt=await r.text(); let j=null; try{ j=JSON.parse(txt); }catch(e){}
    if(!r.ok) throw new Error((j&&(j.message||j.error||j.hint))||('HTTP '+r.status));
    return j;
  }finally{ clearTimeout(t); }
}

/* el progreso viaja comprimido (unas seis veces más pequeño) */
async function pack(obj){
  if(typeof CompressionStream==='undefined') return obj;
  try{
    const cs=new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('gzip'));
    const buf=new Uint8Array(await new Response(cs).arrayBuffer());
    let bin=''; for(let i=0;i<buf.length;i+=0x8000) bin+=String.fromCharCode.apply(null,buf.subarray(i,i+0x8000));
    return {z:btoa(bin)};
  }catch(e){ return obj; }
}
async function unpack(st){
  if(!st) return null;
  if(!st.z) return st;
  if(typeof DecompressionStream==='undefined') throw new Error('old');
  const bin=atob(st.z), buf=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) buf[i]=bin.charCodeAt(i);
  const ds=new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(ds).text());
}

/* el nivel de cada cosa, para la liga */
function myLevels(){
  const o={}; ['w','v','x','c','e','u'].forEach(t=>{ const i=levelInfo(t); o[t]={l:i.l,m:i.m,n:i.n}; });
  o.g={b:gramBlock(),p:lessonsPassed()}; return o;
}
/* lo que ven los demás en la liga: solo números */
function mySummary(){
  const t=T(), ws=weekStart(t), ok=S.life.ok||0, bad=S.life.bad||0, tot=ok+bad;
  let n14=0; for(let d=t-13;d<=t;d++) n14+=(S.log[d]||{}).n||0;
  const tk=Object.keys(S.tests||{}).map(Number).sort((a,b)=>b-a)[0];
  return {v:6,xp:S.xp||0,lvl:levelOf(S.xp||0)+1,streak:S.streak.n||0,sl:S.streak.last||0,best:S.life.maxStreak||0,
    day:{d:t,xp:S.day.d===t?S.day.xp:0,r:roundsToday(),rg:ROUNDS,done:S.day.d===t&&!!S.day.done},
    wk:{s:ws,xp:weekXp(ws)},pw:{s:ws-7,xp:weekXp(ws-7)},
    seen:learned(ALLW),mast:mastered(ALLW),rules:lessonsPassed(),vb:mastered(VERBS,v=>'v:'+v[0]),
    acc:tot?Math.round(ok/tot*100):null,blitz:S.best.blitz||0,secs:S.life.secs||0,n14,
    test:tk?{w:tk,s:S.tests[tk].s,n:S.tests[tk].n}:null,lv:myLevels()};
}

/* ---------- liga ---------- */
let LG={at:0,list:[]};
try{ const c=JSON.parse(localStorage.getItem('woorden.league')||'null'); if(c&&Array.isArray(c.list)) LG=c; }catch(e){}
async function loadLeague(){
  const r=await rpc('woorden_league',{});
  if(Array.isArray(r)){ LG={at:Date.now(),list:r}; try{ localStorage.setItem('woorden.league',JSON.stringify(LG)); }catch(e){} if(typeof onLeague==='function') onLeague(); }
  return LG;
}
function leagueRow(name,s,me){
  const t=T(), ws=weekStart(t); s=s||{};
  const cur=s.wk&&s.wk.s===ws;
  return {name,me:!!me,s,xp:s.xp||0,
    wk:cur?s.wk.xp||0:0,
    pw:cur?(s.pw?s.pw.xp||0:0):(s.wk&&s.wk.s===ws-7?s.wk.xp||0:0),
    today:!!(s.day&&s.day.d===t&&s.day.done),dayXp:s.day&&s.day.d===t?s.day.xp||0:0,dayR:s.day&&s.day.d===t?s.day.r||0:0,
    streak:(s.sl===t||s.sl===t-1)?s.streak||0:0};
}
function leagueRows(){
  const mine=S.me?S.me.name.toLowerCase():null, rows=[];
  LG.list.forEach(p=>{ const me=!!mine&&String(p.name).toLowerCase()===mine; rows.push(leagueRow(p.name,me?mySummary():p.summary,me)); });
  if(S.me&&!rows.some(r=>r.me)) rows.push(leagueRow(S.me.name,mySummary(),true));
  return rows.sort((a,b)=>(b.wk-a.wk)||(b.xp-a.xp));
}
/* una línea para el final de la ronda: cómo vas esta semana */
function leagueLine(){
  const rows=leagueRows(); if(rows.length<2) return '';
  const i=rows.findIndex(r=>r.me); if(i<0) return '';
  if(i===0) return 'Vas primero en la liga de esta semana, con '+fmt(rows[0].wk-rows[1].wk)+' puntos de ventaja sobre '+rows[1].name+'.';
  return 'Vas '+(i+1)+'.º en la liga de esta semana, a '+fmt(rows[i-1].wk-rows[i].wk)+' puntos de '+rows[i-1].name+'.';
}

/* ---------- subir y traer el progreso ---------- */
let syncT=null;
function queueSync(now){ if(!S.me) return; clearTimeout(syncT); syncT=setTimeout(doSync,now?300:4000); }
async function doSync(){
  if(!S.me||NET.busy) return false;
  if(navigator.onLine===false){ NET.err='Sin conexión'; return false; }
  NET.busy=true;
  try{
    flush();
    const st=JSON.parse(JSON.stringify(S)); delete st.me;
    const r=await rpc('woorden_save',{p_name:S.me.name,p_code:S.me.code,p_state:await pack(st),p_summary:mySummary()},25000);
    if(r&&r.ok){ NET.last=Date.now(); NET.err=''; } else NET.err=(r&&r.error)==='code'?'El código de este perfil ya no vale':'No se pudo guardar';
    try{ await loadLeague(); }catch(e){}
    return !!(r&&r.ok);
  }catch(e){ NET.err=e&&e.name==='AbortError'?'Sin conexión':String((e&&e.message)||e); return false; }
  finally{ NET.busy=false; if(typeof onLeague==='function') onLeague(); }
}
/* el progreso de otro dispositivo pasa a este */
/* las frases sacadas de los textos de Javier solo le salen a él */
const ownFix=()=>{ if(S.me&&/^javier\b/i.test(S.me.name)) S.own=true; };
function adopt(remote,me){
  S=fill(remote); S.me=me; S.welcomed=true; S.seen6=true; S.seen7=true; S.seen71=true; ownFix(); save(true);
  loadCustom(); applySkin(); ensureDay(); dayCheck(); personalize();
}
/* al abrir la app con perfil: si en la nube hay más progreso (jugaste en otro dispositivo), se trae; si no, se sube */
async function startSync(){
  if(!S.me||navigator.onLine===false) return;
  try{
    const r=await rpc('woorden_join',{p_name:S.me.name,p_code:S.me.code});
    if(r&&r.ok&&r.state){
      const remote=await unpack(r.state);
      if(remote&&remote.v===3&&(remote.xp||0)>(S.xp||0)&&!R){ adopt(remote,S.me); refreshUI(); toast('Progreso al día con tu otro dispositivo'); }
    }
    else if(r&&!r.ok&&r.error==='code'){ NET.err='El código de este perfil ya no vale'; return; }
  }catch(e){}
  await doSync();
}
/* entrar con nombre y código. Devuelve {ok} o {ok:false,error} o {ask:{remote,localXp,remoteXp}} */
async function joinProfile(name,code,choice){
  let r;
  try{ r=await rpc('woorden_join',{p_name:name,p_code:code}); }
  catch(e){ return {ok:false,error:'net',detail:e&&e.name==='AbortError'?'':String((e&&e.message)||'')}; }
  if(!r||!r.ok) return {ok:false,error:(r&&r.error)||'net'};
  const me={name:r.name||name,code};
  let remote=null;
  if(r.state){ try{ remote=await unpack(r.state); }catch(e){ return {ok:false,error:'old'}; } }
  if(remote&&remote.v===3){
    const lx=S.xp||0, rx=remote.xp||0;
    /* en este móvil hay otro progreso de verdad: que decida la persona */
    if(lx>300&&!choice) return {ask:{localXp:lx,remoteXp:rx}};
    if(choice==='remote'||(!choice&&rx>=lx)){ adopt(remote,me); await doSync(); return {ok:true,adopted:true}; }
  }
  S.me=me; ownFix(); save(true); personalize();
  const up=await doSync();
  return {ok:true,isNew:!!r.new,uploaded:up};
}

/* ---------- el nombre del jugador dentro de las frases ---------- */
let PNAME='Javier';
function personalize(){
  const nm=S.me&&/^[A-Za-zÀ-ÿ]{2,14}$/.test(S.me.name)?S.me.name.charAt(0).toUpperCase()+S.me.name.slice(1):'Javier';
  if(nm===PNAME) return;
  const re=new RegExp(PNAME,'g'), f=x=>typeof x==='string'?x.replace(re,nm):x;
  ALLPUZ.forEach(p=>{ p.s=f(p.s); p.n=f(p.n); if(p.a) p.a=p.a.map(f); });
  LKEYS.forEach(id=>{ const L=LES[id]; L.pool.forEach(g=>{ g.q=f(g.q); g.es=f(g.es); }); L.ex.forEach(e=>{ e[0]=f(e[0]); e[1]=f(e[1]); }); });
  CHAT.forEach(c=>{ c.q=f(c.q); c.qe=f(c.qe); c.r=f(c.r); c.o.forEach(o=>{ o[0]=f(o[0]); o[2]=f(o[2]); }); });
  SKEYS.forEach(id=>SK[id].items.forEach(g=>{ g.q=f(g.q); g.es=f(g.es); g.a=f(g.a); g.k=f(g.k); g.o=g.o.map(f); }));
  PROPER.add(nm); PNAME=nm; SENTS=null; EXIDX=null;
}
