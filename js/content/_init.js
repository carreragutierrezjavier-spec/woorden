/* Woorden · contenido ampliado. Este archivo se carga antes que los demás de js/content/ y define dónde se guarda cada cosa.
   Cada archivo de contenido solo llama a estas funciones. */
var PREP_BANK=[], GR_MORE={}, GR_NEW={}, PUZ_ADD={}, PUZ_NAMES={}, CHAT_ADD=[], STORY=[], VOCAB_ADD=[], VERBS_ADD=[], POS={}, PROPER_ADD=[];

/* preposiciones: [frase con ___, respuesta, 'mal|mal|mal', traducción, pista] */
function addPrep(items){ PREP_BANK.push(...items); }
/* más ejercicios para una destreza de gramática que ya existe o que se crea con newGram */
function addGram(skill,items){ (GR_MORE[skill]=GR_MORE[skill]||[]).push(...items); }
/* destreza nueva: {n:'Nombre', ref:'§…', lv:1|2|3, tip:'explicación corta', grp:'verbos'|'articulos'|'orden'|'otros'} */
function newGram(skill,def){ GR_NEW[skill]=def; }
/* frases para montar: grupo existente o nuevo (con nombre) */
function addPuz(key,items,name){ (PUZ_ADD[key]=PUZ_ADD[key]||[]).push(...items); if(name) PUZ_NAMES[key]=name; }
function addChat(items){ CHAT_ADD.push(...items); }
function addStory(chapter){ STORY.push(chapter); }
/* vocabulario: tema existente (name null) o nuevo; lv 1 básico · 2 intermedio · 3 trabajo y vida en Holanda */
function addVocab(theme,name,lv,str){ VOCAB_ADD.push([theme,name,lv,str]); }
function addVerbs(rows){ VERBS_ADD.push(...rows); }
function setPos(map){ Object.assign(POS,map); }
function addProper(list){ PROPER_ADD.push(...list); }
var TIER={};
function setTier(map){ Object.assign(TIER,map); }
/* orden a mano de lo más básico: palabras (niveles 1 y 2), verbos, países, expresiones y palabras útiles */
var CORE={1:[],2:[]}, ORDER={verbs:[],landen:[],expr:[],util:[]}, LESSONS=[];
/* «d man; h kind; groot» → de man, het kind, groot */
function _exp(str){ return str.split(/[;\n]/).map(function(s){ s=s.trim(); if(/^d /.test(s)) return 'de '+s.slice(2); if(/^h /.test(s)) return 'het '+s.slice(2); return s; }).filter(Boolean); }
function setCore(level,str){ CORE[level].push.apply(CORE[level],_exp(str)); }
function setOrder(kind,str){ ORDER[kind].push.apply(ORDER[kind],_exp(str)); }
/* lección de gramática: {id,n,rule,tab:[[es,nl]…],ex:[[nl,es]…],trap,opts,why,items:[[q,a,es,[mal…],porqué]…],bank} */
function addLesson(def){ LESSONS.push(def); }
/* niveles: lo de cada lista va al nivel que le toca; lo que no está en ninguna, al último */
var LVL={verbs:{},xverb:{},landen:{},expr:{},util:{},word:{}}, LANDEN_X=[];
function setLevels(kind,lists){ lists.forEach(function(str,li){ _exp(str).forEach(function(x){ if(LVL[kind][x]==null){ LVL[kind][x]=li+1; (ORDER[kind]=ORDER[kind]||[]).push(x); } }); }); }
function setWordLevel(level,str){ _exp(str).forEach(function(x){ LVL.word[x]=level; }); }
function addLanden(rows){ LANDEN_X.push.apply(LANDEN_X,rows); }
/* gramática: retoques a una lección, bloques y las que se confunden */
var LPATCH={}, LBLOCKS={}, LMIX={};
function patchLesson(id,obj){ (LPATCH[id]=LPATCH[id]||[]).push(obj); }
function setLessonBlocks(map){ for(var b in map) map[b].split(' ').forEach(function(id){ if(id) LBLOCKS[id]=b; }); }
function setLessonMix(map){ for(var id in map) LMIX[id]=map[id].split(' ').filter(Boolean); }
