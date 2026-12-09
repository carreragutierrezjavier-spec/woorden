#!/usr/bin/env python3
"""Graba con tres voces neuronales (Piper, vía sherpa-onnx 1.12.x) todos los textos de tools/audio-texts.js
y escribe js/audio-keys.js con los que tienen las tres voces.
Uso: python3 tools/make-audio.py textos.json carpeta_de_modelos
  En la carpeta de modelos: vits-piper-nl_NL-dii-high, vits-piper-nl_NL-pim-medium, vits-piper-nl_NL-ronnie-medium
  (de github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models). Lo que ya existe no se vuelve a grabar."""
import json, os, re, sys, time
import numpy as np, sherpa_onnx, lameenc
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES=[('1','nl_NL-dii-high',0.8),('2','nl_NL-pim-medium',0.95),('3','nl_NL-ronnie-medium',0.95)]
items=json.load(open(sys.argv[1],encoding='utf-8')); models=sys.argv[2]
def engine(name):
    d=os.path.join(models,'vits-piper-'+name)
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
        vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f'{d}/{name}.onnx',tokens=f'{d}/tokens.txt',data_dir=f'{d}/espeak-ng-data'),num_threads=2),max_num_sentences=2))
def mp3(a,sr):
    # sin silencios largos al principio y al final, y a un volumen parecido en todas
    on=np.where(np.abs(a)>0.02*max(1e-6,np.abs(a).max()))[0]
    if len(on): a=a[max(0,on[0]-int(sr*0.06)):on[-1]+int(sr*0.15)]
    a=a/max(1e-6,np.abs(a).max())*0.89
    e=lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(sr); e.set_channels(1); e.set_quality(2)
    return e.encode((a*32767).astype(np.int16).tobytes())+e.flush()
for d,name,speed in VOICES:
    os.makedirs(os.path.join(ROOT,'audio',d),exist_ok=True)
    todo=[x for x in items if not os.path.exists(os.path.join(ROOT,'audio',d,x['k']+'.mp3'))]
    if not todo: continue
    tts=engine(name); t0=time.time()
    for i,x in enumerate(todo):
        # con punto final, las palabras sueltas se pronuncian enteras (sin él, la voz se come el final)
        txt=x['t'].replace('→',',').strip(); txt+=('' if re.search(r'[.!?…:;]$',txt) else '.')
        g=tts.generate(txt,sid=0,speed=speed)
        a=np.array(g.samples,dtype=np.float32)
        if not len(a): print('vacío:',x['t']); continue
        open(os.path.join(ROOT,'audio',d,x['k']+'.mp3'),'wb').write(mp3(a,g.sample_rate))
        if i%500==0: print('voz',d,i,'/',len(todo),round(time.time()-t0),'s',flush=True)
keys=sorted(x['k'] for x in items if all(os.path.exists(os.path.join(ROOT,'audio',d,x['k']+'.mp3')) for d,_,_ in VOICES))
open(os.path.join(ROOT,'js','audio-keys.js'),'w').write('/* Generado por tools/make-audio.py: textos con voz grabada (8 caracteres por texto). No editar aquí. */\nconst AUDIO_KEYS="'+''.join(keys)+'";\n')
print(len(keys),'textos con las tres voces')
