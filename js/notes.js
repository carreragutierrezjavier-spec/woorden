'use strict';
/* Woorden · Apuntes: la teoría en corto. Una ficha por regla, preposición o grupo de frases, con ejemplos y un botón para practicarla.
   Dentro están también las expresiones, la tabla de verbos y el diccionario. */

const NQ={q:''};
const V4_TIP='De cada verbo hay que saber cuatro formas: infinitivo, pasado singular, pasado plural y participio; y si el perfecto va con hebben o con zijn. '+
  'Regulares: si la raíz acaba en t, k, f, s, ch o p (’t kofschip), -te / -ten y ge-…-t (werken, werkte, gewerkt); si no, -de / -den y ge-…-d (wonen, woonde, gewoond). '+
  'Irregulares: cambian la vocal y van por familias: ij→ee (schrijven, schreef), ie→oo (vliegen, vloog), i→o (drinken, dronk), e→a (geven, gaf). '+
  'Separables: en pasado se separan (ik belde op) y en el participio ge- va en medio (opgebeld).';
const fillGap=g=>g.q.includes('___')?g.q.split('___'):null;
/* ejemplo de un hueco: la frase completa con la respuesta resaltada */
function exNode(nlParts,ans,es,spoken){
  const p=H('p.ex-nl',null,nlParts?[nlParts[0],H('b',{text:ans}),nlParts[1]]:H('span',{text:ans}));
  return H('div.ex',null,H('div',null,p,es?H('p.ex-es',{text:es}):null),speakBtn(spoken,true,0.9));
}
const spokenOf=g=>{ const full=g.q.includes('___')?g.q.replace('___',g.a):g.a; return full.split('→').pop().split(': ').pop().trim(); };
/* las fichas de un bloque */
function notesOf(bk){
  const out=[];
  if(bk==='prep'){
    Object.keys(PREP_TIPS).forEach(p=>{
      const items=PREP_ITEMS.filter(g=>String(g.a).toLowerCase()===p); if(!items.length) return;
      const id=SK['prep:'+p]?'prep:'+p:'prep:otras';
      out.push({id:'n:prep:'+p,title:p,tip:PREP_TIPS[p],items,sk:id,count:items.length,go:()=>play('block','prep'),goText:'Practicar preposiciones'});
    });
    return out;
  }
  if(bk==='frases'){
    Object.keys(PUZ).forEach(k=>{ const its=PUZ[k][1]; out.push({id:'n:puz:'+k,title:PUZ[k][0],tip:PTIPS[k]||(its.find(p=>p.t)||{}).t||'',puz:its,sk:'puz:'+k,count:its.length,go:()=>play('puzzle',k),goText:'Practicar estas frases'}); });
    return out;
  }
  blockSkills(bk).forEach(id=>{
    if(id==='v4'){ out.push({id:'n:v4',title:'Las formas del verbo',tip:V4_TIP,verbs:true,sk:'v4',count:VERBS.length,go:()=>play('verbs','all'),goText:'Practicar verbos'}); return; }
    const sk=SK[id]; out.push({id:'n:'+id,title:sk.n,tip:sk.tip,items:sk.items,gen:sk.gen,sk:id,count:sk.items.length,go:()=>play('gram',id),goText:'Practicar esta regla'});
  });
  return out;
}
const NOTE_BLOCKS=()=>BLOCKS.map(b=>({b,notes:notesOf(b.k)}));
function noteRow(n){
  const st=skillState(n.sk), short=String(n.tip||'').split(/[.:;]\s/)[0];
  return H('button.note-row',{type:'button',onclick:()=>openSheet(n.title,b=>sheetNote(b,n))},
    H('span.nr-t',{text:n.title}),H('span.nr-s',{text:short.length>90?short.slice(0,88)+'…':short}),
    st.done?H('span.badge',{text:'Dominada'}):(st.n>=5?H('span.nr-p',{text:Math.round(st.acc*100)+' %'}):null));
}
function sheetNote(b,n){
  /* la explicación, una idea por línea */
  const parts=String(n.tip||'').replace(/\.\s+(?=[A-ZÁÉÍÓÚ¿¡’'«])/g,'.\n').split('\n').filter(Boolean);
  const box=H('div.note-tip'); parts.forEach(t=>box.appendChild(H('p',{text:t}))); b.appendChild(box);
  b.appendChild(H('h3.sheeth',{text:'Ejemplos'}));
  if(n.verbs){
    VERBS.slice(0,BASE_VERBS).filter(v=>isIrregular(v)&&!isSep(v)).slice(0,5).forEach(v=>b.appendChild(H('div.ex',null,H('div',null,H('p.ex-nl',{text:[first(v[0]),first(v[2]),first(v[3]),first(v[4])].join(' · ')}),H('p.ex-es',{text:v[1]+' · perfecto con '+auxOf(v)})),speakBtn([first(v[0]),first(v[2]),first(v[3]),first(v[4])].join(', '),true,0.85))));
    b.appendChild(H('button.linkbtn.more',{type:'button',text:'Ver la tabla de verbos',onclick:()=>openSheet('Tabla de verbos',sheetVerbTable)}));
  }else if(n.puz){
    n.puz.slice(0,4).forEach(p=>b.appendChild(exNode(null,p.n,p.s,p.n)));
  }else{
    let its=(n.items||[]).filter(g=>fillGap(g)&&!/[→]/.test(g.q));
    its=its.filter(g=>g.tip).concat(its.filter(g=>!g.tip)).slice(0,4);
    if(!its.length&&n.gen&&GEN[n.gen]){ const seen_=new Set(); for(let i=0;i<12&&its.length<4;i++){ const g=GEN[n.gen](); if(!seen_.has(g.q)){ seen_.add(g.q); its.push(g); } } }
    its.forEach(g=>{ const e=exNode(fillGap(g),g.a,g.es,spokenOf(g)); if(g.tip) e.firstChild.appendChild(H('p.ex-why',{text:g.tip})); b.appendChild(e); });
  }
  const st=skillState(n.sk);
  b.appendChild(H('p.note-st',{text:st.n?(st.done?'La tienes dominada: ':'Tu acierto: ')+Math.round(st.acc*100)+' % en tus últimas '+Math.min(20,st.n)+' respuestas.':'Todavía no la has practicado.'}));
  b.appendChild(H('button.btn.solid.big',{type:'button',text:n.goText||'Practicar esto',onclick:n.go}));
}
function sheetNoteBlock(b,bk){
  notesOf(bk).forEach(n=>b.appendChild(noteRow(n)));
  if(bk==='verbos') b.appendChild(H('button.linkbtn.more',{type:'button',text:'Ver la tabla de verbos',onclick:()=>openSheet('Tabla de verbos',sheetVerbTable)}));
}
/* tabla de verbos: las cuatro formas y el auxiliar */
function sheetVerbTable(b){
  const inp=H('input.txt.search',{type:'search',placeholder:'Buscar un verbo',autocomplete:'off',autocapitalize:'off',spellcheck:'false'});
  const seg=H('div.seg',null,[['irr','Irregulares'],['sep','Separables'],['all','Todos']].map((x,i)=>H('button'+(i===0?'.on':''),{type:'button',text:x[1],'data-f':x[0],onclick:e=>{ [...seg.children].forEach(c=>c.classList.toggle('on',c===e.target)); draw(); }})));
  const out=H('div.vtable');
  const draw=()=>{
    const f=seg.querySelector('.on').dataset.f, q=norm(inp.value);
    let vs=VERBS.filter(v=>f==='all'||(f==='sep'?isSep(v):(isIrregular(v)&&!isSep(v))));
    if(q) vs=VERBS.filter(v=>norm(v[0]).includes(q)||norm(v[1]).includes(q)||norm(v[4]).includes(q)||norm(v[2]).includes(q));
    out.innerHTML='';
    out.appendChild(H('p.count',{text:vs.length+(vs.length===1?' verbo':' verbos')}));
    vs.slice(0,150).forEach(v=>out.appendChild(H('div.vt',null,H('div',null,H('p.vt-f',{text:[first(v[0]),first(v[2]),first(v[3]),first(v[4])].join(' · ')}),H('p.vt-e',{text:v[1]+' · '+auxOf(v)})),speakBtn([first(v[0]),first(v[2]),first(v[3]),first(v[4])].join(', '),true,0.85))));
  };
  let deb=null; inp.addEventListener('input',()=>{ clearTimeout(deb); deb=setTimeout(draw,160); });
  b.append(inp,seg,out); draw();
}
function sheetExpr(b){
  b.appendChild(H('p.sheetnote',{text:'Frases hechas, jerga y fórmulas de correo. Toca el altavoz para oírlas.'}));
  SUBS.expr.forEach(s=>{
    b.appendChild(H('h3.sheeth',{text:s.n}));
    s.w.forEach(w=>b.appendChild(H('div.ex',null,H('div',null,H('p.ex-nl',{text:first(w.nl)}),H('p.ex-es',{text:w.es})),speakBtn(w.nl,true,0.9))));
  });
  b.appendChild(H('button.btn.solid.big',{type:'button',text:'Practicar expresiones',onclick:()=>play('group','expr')}));
}
function renderNotes(){
  const el=$('tab-notes'); el.innerHTML='';
  el.appendChild(H('h1.pagetitle',{text:'Apuntes'}));
  el.appendChild(H('p.pagesub',{text:'La teoría en corto, para cuando tengas una duda.'}));
  const inp=H('input.txt.search',{type:'search',placeholder:'Busca una regla o una palabra',value:NQ.q,autocomplete:'off',autocapitalize:'off',spellcheck:'false'});
  const out=H('div',{id:'notesOut'});
  let deb=null; inp.addEventListener('input',()=>{ clearTimeout(deb); deb=setTimeout(()=>{ NQ.q=inp.value; drawNotes(out); },160); });
  el.append(inp,out); drawNotes(out);
}
function drawNotes(out){
  out.innerHTML='';
  const q=norm(NQ.q);
  if(q.length>=2){
    const rules=NOTE_BLOCKS().flatMap(x=>x.notes).filter(n=>norm(n.title).includes(q)||norm(n.tip||'').includes(q));
    rules.sort((a,b)=>(norm(b.title)===q)-(norm(a.title)===q)||(norm(b.title).includes(q))-(norm(a.title).includes(q)));
    const words=ALLW.filter(w=>norm(w.nl).includes(q)||norm(w.es).includes(q));
    if(rules.length){ out.appendChild(H('h3.sheeth',{text:'Reglas'})); rules.slice(0,8).forEach(n=>out.appendChild(noteRow(n))); }
    if(words.length){ out.appendChild(H('h3.sheeth',{text:'Palabras'})); words.slice(0,30).forEach(w=>out.appendChild(H('div.ex',null,H('div',null,H('p.ex-nl',null,nlNode(w.nl)),H('p.ex-es',{text:w.es})),speakBtn(w.nl,true,0.9)))); }
    if(!rules.length&&!words.length) out.appendChild(H('p.pfoot',{text:'Nada con eso. Prueba con otra palabra.'}));
    return;
  }
  const grid=H('div.tgrid');
  NOTE_BLOCKS().forEach(({b,notes})=>grid.appendChild(tile(b.n,pl(notes.length,'ficha','fichas'),null,()=>openSheet(b.n,x=>sheetNoteBlock(x,b.k)),b.c)));
  const ex=[...new Set(SUBS.expr.flatMap(s=>s.w))].length;
  grid.appendChild(tile('Expresiones',ex+' frases hechas',null,()=>openSheet('Expresiones',sheetExpr),6));
  grid.appendChild(tile('Tabla de verbos',VERBS.length+' verbos con sus formas',null,()=>openSheet('Tabla de verbos',sheetVerbTable),2));
  grid.appendChild(tile('Diccionario',fmt(ALLW.length)+' palabras, y las tuyas',null,()=>openSheet('Diccionario',sheetDict),1));
  out.appendChild(grid);
}
