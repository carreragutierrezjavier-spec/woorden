'use strict';
/* Woorden · Apuntes: la teoría, para consultar. Las lecciones de gramática con su explicación, para qué sirve cada
   preposición, la tabla de verbos, las expresiones y el diccionario. */

const NQ={q:''};
/* para qué se usa cada preposición, con un par de frases del banco */
function sheetPreps(b){
  b.appendChild(H('p.sheetnote',{text:'Para qué se usa cada una. Toca el altavoz para oír los ejemplos.'}));
  Object.keys(PREP_TIPS).forEach(p=>{
    b.appendChild(H('h3.sheeth',{text:p}));
    b.appendChild(H('p.note-line',{text:PREP_TIPS[p]}));
    PREP_ITEMS.filter(g=>String(g.a).toLowerCase()===p&&g.q.includes('___')).slice(0,2).forEach(g=>{
      const parts=g.q.split('___'), full=g.q.replace('___',g.a);
      b.appendChild(H('div.ex',null,H('div',null,H('p.ex-nl',null,parts[0],H('b',{text:g.a}),parts[1]),H('p.ex-es',{text:g.es})),speakBtn(full,true,0.9)));
    });
  });
}
/* tabla de verbos: las cuatro formas y el auxiliar */
function sheetVerbTable(b){
  const inp=H('input.txt.search',{type:'search',placeholder:'Buscar un verbo',autocomplete:'off',autocapitalize:'off',spellcheck:'false'});
  const seg=H('div.seg',null,[['irr','Irregulares'],['sep','Separables'],['all','Todos']].map((x,i)=>H('button'+(i===0?'.on':''),{type:'button',text:x[1],'data-f':x[0],onclick:e=>{ [...seg.children].forEach(c=>c.classList.toggle('on',c===e.target)); draw(); }})));
  const out=H('div.vtable');
  const draw=()=>{
    const f=seg.querySelector('.on').dataset.f, q=norm(inp.value);
    let vs=VSEQ.filter(v=>f==='all'||(f==='sep'?isSep(v):(isIrregular(v)&&!isSep(v))));
    if(q) vs=VSEQ.filter(v=>norm(v[0]).includes(q)||norm(v[1]).includes(q)||norm(v[4]).includes(q)||norm(v[2]).includes(q));
    out.innerHTML='';
    out.appendChild(H('p.count',{text:vs.length+(vs.length===1?' verbo':' verbos')+' · los más usados, primero'}));
    vs.slice(0,150).forEach(v=>out.appendChild(H('div.vt',null,H('div',null,H('p.vt-f',{text:[first(v[0]),first(v[2]),first(v[3]),first(v[4])].join(' · ')}),H('p.vt-e',{text:v[1]+' · '+auxOf(v)})),speakBtn([first(v[0]),first(v[2]),first(v[3]),first(v[4])].join(', '),true,0.85))));
  };
  let deb=null; inp.addEventListener('input',()=>{ clearTimeout(deb); deb=setTimeout(draw,160); });
  b.append(inp,seg,out); draw();
}
function sheetExpr(b){
  b.appendChild(H('p.sheetnote',{text:'Las que más se oyen, primero. Toca el altavoz para escucharlas.'}));
  ESEQ.slice(0,120).forEach(w=>b.appendChild(H('div.ex',null,H('div',null,H('p.ex-nl',{text:first(w.nl)}),H('p.ex-es',{text:w.es})),speakBtn(w.nl,true,0.9))));
  b.appendChild(H('button.btn.solid.big',{type:'button',text:'Practicar expresiones',onclick:()=>play('expr')}));
}
function sheetLessons(b){
  b.appendChild(H('p.sheetnote',{text:'Cada lección, con su explicación: la regla, la comparación con el español y el error típico.'}));
  lessonRows(b,id=>openSheet(LES[id].n,x=>sheetLesson(x,id)));
}
function renderNotes(){
  const el=$('tab-notes'); el.innerHTML='';
  el.appendChild(H('h1.pagetitle',{text:'Apuntes'}));
  el.appendChild(H('p.pagesub',{text:'La teoría, para cuando tengas una duda.'}));
  const inp=H('input.txt.search',{type:'search',placeholder:'Busca una regla o una palabra',value:NQ.q,autocomplete:'off',autocapitalize:'off',spellcheck:'false'});
  const out=H('div',{id:'notesOut'});
  let deb=null; inp.addEventListener('input',()=>{ clearTimeout(deb); deb=setTimeout(()=>{ NQ.q=inp.value; drawNotes(out); },160); });
  el.append(inp,out); drawNotes(out);
}
function drawNotes(out){
  out.innerHTML='';
  const q=norm(NQ.q);
  if(q.length>=2){
    const les=LKEYS.filter(id=>{ const L=LES[id]; return norm(L.n).includes(q)||norm(L.rule).includes(q)||L.tab.some(r=>norm(r[1]).split(/[ ,]+/).includes(q)); });
    const words=ALLW.filter(w=>norm(w.nl).includes(q)||norm(w.es).includes(q));
    if(les.length){ out.appendChild(H('h3.sheeth',{text:'Lecciones'})); les.slice(0,8).forEach(id=>out.appendChild(H('button.lesrow.new',{type:'button',onclick:()=>openSheet(LES[id].n,x=>sheetLesson(x,id))},H('span.lr-n',{text:String(LKEYS.indexOf(id)+1)}),H('span.lr-b',null,H('b',{text:LES[id].n}),H('small',{text:LES[id].rule.slice(0,90)+(LES[id].rule.length>90?'…':'')}))))); }
    if(words.length){ out.appendChild(H('h3.sheeth',{text:'Palabras'})); words.slice(0,30).forEach(w=>out.appendChild(H('div.ex',null,H('div',null,H('p.ex-nl',null,nlNode(w.nl)),H('p.ex-es',{text:w.es})),speakBtn(w.nl,true,0.9)))); }
    if(!les.length&&!words.length) out.appendChild(H('p.pfoot',{text:'Nada con eso. Prueba con otra palabra.'}));
    return;
  }
  const grid=H('div.tgrid');
  grid.append(
    tile('Gramática',LKEYS.length+' lecciones, de lo básico a lo difícil',null,()=>openSheet('Gramática',sheetLessons),null,true),
    tile('Preposiciones','Para qué sirve cada una',null,()=>openSheet('Preposiciones',sheetPreps)),
    tile('Tabla de verbos',VERBS.length+' verbos con sus formas',null,()=>openSheet('Tabla de verbos',sheetVerbTable)),
    tile('Expresiones','Las que se oyen en la calle',null,()=>openSheet('Expresiones',sheetExpr)),
    tile('Diccionario',fmt(ALLW.length)+' palabras, y las tuyas',null,()=>openSheet('Diccionario',sheetDict)));
  out.appendChild(grid);
}
