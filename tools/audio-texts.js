#!/usr/bin/env node
/* Saca todos los textos en neerlandés que la app puede leer en voz alta, con el nombre de su audio.
   Uso: node tools/audio-texts.js salida.json
   Abre la app con Playwright y usa sus propias funciones (sayText, sayKey, first, perfLine…), así que los nombres coinciden. */
const path=require('path'), fs=require('fs');
const {chromium}=require('playwright');
(async()=>{
  const out=process.argv[2]||'audio-texts.json';
  const b=await chromium.launch(); const p=await b.newPage();
  await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{
    const T=new Map(), clash=[];
    const add=x=>{ if(x==null) return; const t=sayText(x); if(!t||!/[a-zà-ÿ]/i.test(t)) return; const k=sayKey(t);
      if(!T.has(k)) T.set(k,t); else if(T.get(k).toLowerCase()!==t.toLowerCase()) clash.push([k,t,T.get(k)]); };
    const blankLine=g=>{ const has=String(g.q||'').includes('___'); const full=has?g.q.replace('___',g.a):g.a;
      add(full); add(has?full.split('→').pop().split(': ').pop().trim():g.a); add((has?full.split('→').pop():g.a).trim()); if(g.full) add(g.full); };
    /* palabras, expresiones, palabras útiles, verbos con preposición */
    ALLW.forEach(w=>add(w.nl)); ['w','x','e','u'].forEach(t=>TRACKS[t].seq().forEach(w=>add(w.nl)));
    /* frases de ejemplo */
    sentPool().forEach(s=>add(s.nl));
    /* verbos: el infinitivo, las cuatro formas seguidas y el perfecto */
    const vs=new Map(); VERBS.concat(TRACKS.v.seq()).forEach(v=>vs.set(v[0],v));
    vs.forEach(v=>{ add(first(v[0])); add([v[0],v[2],v[3],v[4]].map(first).join(', ')); add(perfLine(v).replace(' / ben','')); });
    /* países */
    TRACKS.c.seq().forEach(c=>{ add(first(c[1])); add(first(c[1])+'. Ik ben '+first(c[2])+'.'); });
    /* gramática: lecciones y ejercicios antiguos */
    LESSONS.forEach(L=>{ (L.ex||[]).forEach(e=>add(e[0])); (L.pool||[]).forEach(blankLine); (L.tfs||[]).forEach(g=>{ add(g.a); (g.alt||[]).forEach(add); }); });
    Object.values(SK).forEach(sk=>(sk.items||[]).forEach(blankLine)); ALLG.forEach(blankLine); PREP_ITEMS.forEach(blankLine);
    /* charlas, piezas, pares de sonidos, historias */
    CHAT.forEach(c=>{ add(c.q); add(c.r); (c.o||[]).forEach(o=>add(o[0])); });
    ALLPUZ.forEach(z=>add(z.n)); PAIRS.forEach(x=>{ add(x[0]); add(x[1]); });
    STORY.forEach(c=>(c.l||[]).forEach(l=>add(l[0])));
    /* números, años y horas */
    for(let n=0;n<1000;n++) add(n===1?'één':nlNum(n));
    for(let y=1950;y<=2030;y++) add(nlYear(y));
    for(let h=1;h<=12;h++) for(let m=0;m<60;m+=5) add('Het is '+nlTime(h,m)+'.');
    /* ajustes */
    ['Hallo! Zo klinkt deze stem.','Goedemorgen! Ik ga elke dag met de fiets naar mijn werk.','Zo snel praat ik nu.'].forEach(add);
    return {items:[...T].map(([k,t])=>({k,t})),clash};
  });
  fs.writeFileSync(out,JSON.stringify(r.items));
  console.log(r.items.length,'textos →',out,r.clash.length?('· CHOQUES: '+JSON.stringify(r.clash.slice(0,5))):'· sin choques de nombre');
  await b.close();
})().catch(e=>{ console.error(e); process.exit(1); });
