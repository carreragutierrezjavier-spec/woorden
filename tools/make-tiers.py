#!/usr/bin/env python3
"""Clasifica cada palabra por lo que se usa en el día a día (1 = imprescindible … 7 = muy concreta), con la frecuencia
del neerlandés real (paquete wordfreq: subtítulos, web, prensa). Escribe js/content/vocab-tier.js.
Uso: pip install wordfreq; python3 tools/make-tiers.py"""
import json, os, re, subprocess
from wordfreq import zipf_frequency as z
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
js=r"""
const fs=require('fs'),vm=require('vm');
let code=['js/data-base.js','js/data-more.js','js/data-grammar.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n');
code+='\n;'+fs.readFileSync('js/content/_init.js','utf8');
fs.readdirSync('js/content').filter(f=>f.endsWith('.js')&&f!=='_init.js'&&f!=='vocab-tier.js').sort().forEach(f=>{ code+='\n;'+fs.readFileSync('js/content/'+f,'utf8'); });
code+='\n;'+fs.readFileSync('js/data-build.js','utf8')+'\n;out=TKEYS.flatMap(k=>THEMES[k].w.map(w=>[w.nl,w.th,THEMES[k].lv]));';
const ctx={out:null,console}; vm.createContext(ctx); vm.runInContext(code.replace(/^'use strict';/gm,''),ctx);
console.log(JSON.stringify(ctx.out));
"""
words=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True,check=True).stdout)
FUNC=set('de het een zich je me mijn op aan in van voor met naar om over uit bij te en of dat is zijn er niet iets iemand'.split())
def score(nl):
    f=nl.split('|')[0].lower()
    f=re.sub(r"\([^)]*\)","",f); toks=re.findall(r"[a-zà-ÿ’']+",f)
    if toks and toks[0] in ('de','het','een') and len(toks)>1: toks=toks[1:]
    if not toks: return 3.0
    if len(toks)==1: return z(toks[0],'nl')
    content=[t for t in toks if t not in FUNC] or toks
    return min(z(t,'nl') for t in content)-(0.4 if len(content)>=2 else 0)
def tier(s): return 1 if s>=5.2 else 2 if s>=4.8 else 3 if s>=4.4 else 4 if s>=4.0 else 5 if s>=3.5 else 6 if s>=2.8 else 7
out={}; cnt={}
for nl,th,lv in words:
    t=tier(score(nl))
    if lv==1 and t>2: t-=1            # temas básicos: un punto de ventaja
    out[nl]=t; cnt[t]=cnt.get(t,0)+1
with open('js/content/vocab-tier.js','w',encoding='utf-8') as f:
    f.write('/* Generado por tools/make-tiers.py: importancia de cada palabra (1 = imprescindible … 7 = muy concreta), por frecuencia de uso real. */\n')
    f.write('setTier('+json.dumps(out,ensure_ascii=False,separators=(',',':'))+');\n')
print(len(out),'palabras ·',sorted(cnt.items()))
