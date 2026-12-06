/* Woorden · lecciones de gramática (2 de 2) */

addLesson({id:'separables',n:'Verbos separables: opbellen → ik bel op',
 rule:'En presente, la partícula (op, uit, mee, aan, in…) se separa del verbo y se va al final de la frase. En infinitivo va pegada.',
 tab:[['Llamo a mi madre.','Ik bel mijn moeder op.'],['Me levanto temprano.','Ik sta vroeg op.'],['¿Te vienes?','Kom je mee?'],['Quiero llamarte.','Ik wil je opbellen.']],
 ex:[['Ik neem mijn fiets mee.','Me llevo la bici.'],['Hij maakt de keuken schoon.','Limpia la cocina.']],
 trap:'En español no hay nada parecido, y lo normal es olvidarse la partícula o dejarla pegada: «Ik opbel mijn moeder» no vale. El verbo va segundo; la partícula, al final.',
 short:'El verbo conjugado va segundo y la partícula se va al final.',
 items:[
  ['Ik ___. (opbellen · mijn moeder)','bel mijn moeder op','Llamo a mi madre.',['opbel mijn moeder','bel op mijn moeder']],
  ['Hij ___. (opstaan · vroeg)','staat vroeg op','Se levanta temprano.',['opstaat vroeg','staat op vroeg']],
  ['We ___. (uitgaan · vanavond)','gaan vanavond uit','Esta noche salimos.',['uitgaan vanavond','gaan uit vanavond']],
  ['Ik ___. (meenemen · mijn fiets)','neem mijn fiets mee','Me llevo la bici.',['meeneem mijn fiets','neem mee mijn fiets']],
  ['De trein ___. (aankomen · nu)','komt nu aan','El tren llega ahora.',['aankomt nu','komt aan nu']],
  ['Zij ___. (invullen · het formulier)','vult het formulier in','Rellena el formulario.',['invult het formulier','vult in het formulier']],
  ['Ik ___. (schoonmaken · de keuken)','maak de keuken schoon','Limpio la cocina.',['schoonmaak de keuken','maak schoon de keuken']],
  ['Wij ___. (afspreken · morgen)','spreken morgen af','Quedamos mañana.',['afspreken morgen','spreken af morgen']],
  ['Hij ___. (opruimen · zijn kamer)','ruimt zijn kamer op','Recoge su cuarto.',['opruimt zijn kamer','ruimt op zijn kamer']],
  ['Ik ___. (uitnodigen · mijn buren)','nodig mijn buren uit','Invito a mis vecinos.',['uitnodig mijn buren','nodig uit mijn buren']],
  ['Zij ___. (aanzetten · de tv)','zet de tv aan','Enciende la tele.',['aanzet de tv','zet aan de tv']],
  ['Ik wil je morgen ___.','opbellen','Quiero llamarte mañana.',['bellen op','op bellen'],'Con un modal, el verbo va en infinitivo y entonces la partícula va pegada: opbellen.']
 ]});

addLesson({id:'participio',n:'El perfecto: ik heb gewerkt',
 rule:'El perfecto es hebben (o zijn) + participio, y el participio va al final. Participio regular: ge + raíz + t o d. Lleva -t si la raíz acaba en una consonante de ’t kofschip (t, k, f, s, ch, p); si no, -d.',
 tab:[['he trabajado','ik heb gewerkt'],['he vivido','ik heb gewoond'],['he hecho','ik heb gemaakt'],['he oído','ik heb gehoord'],['he pagado','ik heb betaald']],
 ex:[['Ik heb gisteren gewerkt.','Ayer trabajé.'],['We hebben in Spanje gewoond.','Hemos vivido en España.']],
 trap:'Dos cosas que en español no pasan: el participio se va al final de la frase («Ik heb gewerkt gisteren» no vale), y los verbos que empiezan por be-, ge-, ver- u ont- no añaden ge-: betaald, verteld.',
 short:'ge + raíz + t tras t, k, f, s, ch, p; si no, + d.',
 items:[
  ['werken → ik heb ___','gewerkt','he trabajado',['gewerkd','gewerken'],'La raíz werk acaba en k, que está en ’t kofschip → -t.'],
  ['wonen → ik heb ___','gewoond','he vivido',['gewoont','gewonen'],'La raíz woon acaba en n → -d.'],
  ['maken → ik heb ___','gemaakt','he hecho',['gemaakd','gemaken'],'La raíz maak acaba en k → -t.'],
  ['horen → ik heb ___','gehoord','he oído',['gehoort','gehoren'],'La raíz hoor acaba en r → -d.'],
  ['koken → ik heb ___','gekookt','he cocinado',['gekookd','gekoken'],'La raíz kook acaba en k → -t.'],
  ['leren → ik heb ___','geleerd','he aprendido',['geleert','geleren'],'La raíz leer acaba en r → -d.'],
  ['fietsen → ik heb ___','gefietst','he ido en bici',['gefietsd','gefietsen'],'La raíz fiets acaba en s → -t.'],
  ['spelen → ik heb ___','gespeeld','he jugado',['gespeelt','gespelen'],'La raíz speel acaba en l → -d.'],
  ['betalen → ik heb ___','betaald','he pagado',['gebetaald','betaalt'],'Empieza por be-: no lleva ge-. Y la raíz acaba en l → -d.'],
  ['wachten → ik heb ___','gewacht','he esperado',['gewachtt','gewachten'],'La raíz ya acaba en t: no se añade otra.'],
  ['luisteren → ik heb ___','geluisterd','he escuchado',['geluistert','geluisteren'],'La raíz luister acaba en r → -d.'],
  ['vertellen → ik heb ___','verteld','he contado',['geverteld','vertelt'],'Empieza por ver-: no lleva ge-.'],
  ['Ik heb gisteren ___.','hard gewerkt','Ayer trabajé mucho.',['gewerkt hard'],'El participio va al final de la frase.'],
  ['reizen → ik heb ___','gereisd','he viajado',['gereist','gereizen'],'Manda la letra del infinitivo: reizen tiene z, que no está en ’t kofschip → -d.'],
  ['leven → ik heb ___','geleefd','he vivido',['geleeft','geleven'],'Manda la letra del infinitivo: leven tiene v, que no está en ’t kofschip → -d.']
 ]});

addLesson({id:'hebzijn',n:'El perfecto: hebben o zijn',bank:[{sk:'hebzijn'}],
 rule:'Casi todos los verbos hacen el perfecto con hebben. Van con zijn los de movimiento hacia un destino y los de cambio de estado: gaan, komen, worden, beginnen, blijven y el propio zijn.',
 tab:[['he comido','ik heb gegeten'],['he trabajado','ik heb gewerkt'],['he ido','ik ben gegaan'],['he llegado','ik ben aangekomen'],['me he quedado','ik ben gebleven'],['he estado','ik ben geweest']],
 ex:[['Ik heb een boek gelezen.','He leído un libro.'],['Ik ben naar Amsterdam gegaan.','He ido a Ámsterdam.']],
 trap:'En español el perfecto va siempre con «haber», y por eso «Ik heb gegaan» es de los errores más frecuentes. Pregúntate: ¿me muevo hacia un sitio, o cambia algo? Entonces, zijn.',
 conf:{ben:'heb',heb:'ben',is:'heeft',heeft:'is',zijn:'hebben',hebben:'zijn',bent:'hebt',hebt:'bent'},
 whyFn:function(g){ return /^(ben|bent|is|zijn|was|waren)$/i.test(g.a)?'Hay movimiento hacia un destino o un cambio de estado → zijn.':'No hay movimiento hacia un destino ni cambio de estado → hebben.'; }});

addLesson({id:'wantomdat',n:'Want y omdat: dos maneras de decir «porque»',
 rule:'Las dos significan «porque». Detrás de want, la frase sigue en su orden normal. Detrás de omdat, el verbo se va al final.',
 tab:[['…porque estoy enfermo','…want ik ben ziek'],['…porque estoy enfermo','…omdat ik ziek ben'],['…porque no tengo tiempo','…want ik heb geen tijd'],['…porque no tengo tiempo','…omdat ik geen tijd heb']],
 ex:[['Ik blijf thuis, want ik ben ziek.','Me quedo en casa porque estoy enfermo.'],['Ik blijf thuis omdat ik ziek ben.','Me quedo en casa porque estoy enfermo.']],
 trap:'En español «porque» no cambia nada en la frase. Con omdat sí: el verbo salta al final. Mira dónde está el verbo y sabrás cuál toca.',
 opts:['want','omdat'],
 why:{want:'El verbo está en su sitio normal, justo detrás del sujeto → want.',omdat:'El verbo está al final → omdat.'},
 items:[
  ['Ik blijf thuis, ___ ik ben ziek.','want','Me quedo en casa porque estoy enfermo.'],
  ['Ik blijf thuis ___ ik ziek ben.','omdat','Me quedo en casa porque estoy enfermo.'],
  ['Hij komt niet, ___ hij heeft geen tijd.','want','No viene porque no tiene tiempo.'],
  ['Hij komt niet ___ hij geen tijd heeft.','omdat','No viene porque no tiene tiempo.'],
  ['Ik leer Nederlands ___ ik in Delft woon.','omdat','Aprendo neerlandés porque vivo en Delft.'],
  ['Ik leer Nederlands, ___ ik woon in Delft.','want','Aprendo neerlandés porque vivo en Delft.'],
  ['Ze is moe ___ ze slecht geslapen heeft.','omdat','Está cansada porque ha dormido mal.'],
  ['Ze is moe, ___ ze heeft slecht geslapen.','want','Está cansada porque ha dormido mal.'],
  ['Ik neem de fiets ___ de bus te duur is.','omdat','Cojo la bici porque el autobús es demasiado caro.'],
  ['Ik neem de fiets, ___ de bus is te duur.','want','Cojo la bici porque el autobús es demasiado caro.'],
  ['Hij is blij ___ hij morgen vrij is.','omdat','Está contento porque mañana libra.'],
  ['Hij is blij, ___ hij is morgen vrij.','want','Está contento porque mañana libra.'],
  ['Ik eet niets, ___ ik heb geen honger.','want','No como nada porque no tengo hambre.'],
  ['Ik eet niets ___ ik geen honger heb.','omdat','No como nada porque no tengo hambre.']
 ]});

addLesson({id:'subord',n:'Dat, als, of: el verbo al final',
 rule:'Detrás de dat, omdat, als, wanneer y of empieza una frase subordinada, y en ella el verbo conjugado va al final.',
 tab:[['Creo que está enfermo.','Ik denk dat hij ziek is.'],['Si tengo tiempo, voy.','Als ik tijd heb, kom ik.'],['No sé si viene.','Ik weet niet of hij komt.'],['Dice que mañana trabaja.','Hij zegt dat hij morgen werkt.']],
 ex:[['Ik denk dat het goed is.','Creo que está bien.'],['Als het regent, blijf ik thuis.','Si llueve, me quedo en casa.']],
 trap:'En español la frase con «que» lleva el orden de siempre. Aquí no: «Ik denk dat hij is ziek» es el error típico. Tras dat, el verbo espera hasta el final.',
 short:'Detrás de dat, als u of, el verbo conjugado va al final.',
 items:[
  ['Ik denk dat hij ___.','ziek is','Creo que está enfermo.',['is ziek']],
  ['Ze zegt dat ze ___.','geen tijd heeft','Dice que no tiene tiempo.',['heeft geen tijd']],
  ['Als ik ___, kom ik.','tijd heb','Si tengo tiempo, voy.',['heb tijd']],
  ['Ik weet dat jij ___.','in Delft woont','Sé que vives en Delft.',['woont in Delft']],
  ['Hij zegt dat hij ___.','morgen komt','Dice que viene mañana.',['komt morgen']],
  ['Ik weet niet of ze ___.','thuis is','No sé si está en casa.',['is thuis']],
  ['Ik hoop dat het ___.','mooi weer wordt','Espero que haga buen tiempo.',['wordt mooi weer']],
  ['Als het ___, blijf ik thuis.','hard regent','Si llueve mucho, me quedo en casa.',['regent hard']],
  ['Ik vind dat de les ___.','leuk is','Me parece que la clase es divertida.',['is leuk']],
  ['Ze vraagt of je ___.','koffie wilt','Pregunta si quieres café.',['wilt koffie']],
  ['Ik denk dat we ___.','te laat zijn','Creo que llegamos tarde.',['zijn te laat']],
  ['Hij weet dat ik ___.','Nederlands leer','Sabe que estoy aprendiendo neerlandés.',['leer Nederlands']]
 ]});

addLesson({id:'imperfecto',n:'El pasado: werkte, woonde',bank:[{sk:'pasado',re:/(te|de|ten|den)$/}],
 rule:'El pasado regular es raíz + te (plural: ten) si la raíz acaba en una consonante de ’t kofschip (t, k, f, s, ch, p); si no, raíz + de (plural: den).',
 tab:[['trabajé, trabajaba','ik werkte'],['viví, vivía','ik woonde'],['trabajamos','wij werkten'],['vivimos','wij woonden'],['esperé','ik wachtte']],
 ex:[['Gisteren werkte ik thuis.','Ayer trabajé en casa.'],['We woonden drie jaar in Delft.','Vivimos tres años en Delft.']],
 trap:'El español distingue «trabajé» y «trabajaba»; el neerlandés usa la misma forma para las dos. Y solo hay dos formas en total: una para el singular y otra para el plural.',
 whyFn:function(g){ return /(te|ten)$/.test(g.a)?'La raíz acaba en una consonante de ’t kofschip → -te (plural: -ten).':'La raíz no acaba en consonante de ’t kofschip → -de (plural: -den).'; }});

addLesson({id:'compar',n:'Más que, el más: comparar',gen:'compar',bank:[{sk:'compar'}],
 rule:'Comparativo: adjetivo + -er, y «que» es dan. Superlativo: adjetivo + -st. No se usa meer delante del adjetivo, como en español.',
 tab:[['más grande que','groter dan'],['más caro','duurder'],['el más grande','de grootste'],['mejor, el mejor','beter, de beste'],['igual de grande que','even groot als']],
 ex:[['Mijn fiets is sneller dan jouw fiets.','Mi bici es más rápida que la tuya.'],['Dit is het mooiste huis.','Esta es la casa más bonita.']],
 trap:'«Más grande» no es «meer groot»: es una sola palabra, groter. Y el «que» de las comparaciones es dan, no dat ni als.',
 short:'Comparativo: -er + dan. Superlativo: -st. Nunca «meer» + adjetivo.'});

addLesson({id:'dimin',n:'Diminutivos: huisje, boompje',bank:[{sk:'dimin'}],
 rule:'El diminutivo se hace con -je y es siempre palabra de het. Según cómo acabe la palabra, es -je, -tje, -pje, -etje o -kje.',
 tab:[['la casita','het huisje'],['la mesita','het tafeltje'],['el arbolito','het boompje'],['el hombrecito','het mannetje'],['una cervecita','een biertje']],
 ex:[['Wil je een kopje koffie?','¿Quieres una taza de café?'],['Een momentje!','¡Un momentito!']],
 trap:'En español el diminutivo es opcional y cariñoso. En neerlandés se usa todo el rato (een biertje, een momentje) y cambia el artículo: de tafel, pero het tafeltje.',
 short:'Diminutivo en -je (o -tje, -pje, -etje, -kje), y siempre con het.'});

addLesson({id:'spell',n:'El presente: cuidado con la ortografía',bank:[{sk:'presente'},{sk:'spell'}],
 rule:'Al quitar -en, la raíz tiene que sonar igual. Vocal larga: se escribe doble (lopen → ik loop). Doble consonante: se queda en una (zitten → ik zit). Y z y v pasan a s y f (lezen → ik lees, leven → ik leef).',
 tab:[['yo camino','ik loop (lopen)'],['yo me siento','ik zit (zitten)'],['yo leo','ik lees (lezen)'],['yo vivo','ik leef (leven)'],['él encuentra','hij vindt (vinden)']],
 ex:[['Ik lees elke avond.','Leo todas las noches.'],['Hij vindt het leuk.','Le gusta.']],
 trap:'En español escribes como suena y ya. Aquí la raíz cambia de letras para conservar el sonido, y con raíz en -d se añade igualmente la t: hij vindt, hij wordt.',
 short:'La raíz tiene que sonar igual que en el infinitivo: se ajustan las letras.'});

addLesson({id:'omte',n:'Te + infinitivo, om … te, o nada',bank:[{sk:'teinf'}],
 rule:'Tras un verbo modal (kunnen, moeten, willen, mogen, gaan, zullen), infinitivo sin te. Tras casi todos los demás (proberen, vergeten, beginnen, hopen), te + infinitivo. Para decir «para», om … te.',
 tab:[['Quiero venir.','Ik wil komen.'],['Intento venir.','Ik probeer te komen.'],['Voy a la tienda a comprar pan.','Ik ga naar de winkel om brood te kopen.'],['Es difícil de entender.','Het is moeilijk te begrijpen.']],
 ex:[['Ik vergeet altijd te bellen.','Siempre me olvido de llamar.'],['Ik leer Nederlands om hier te werken.','Aprendo neerlandés para trabajar aquí.']],
 trap:'El español pone «a», «de», «para» o nada delante del infinitivo. El neerlandés solo tiene te, om … te o nada, y depende del primer verbo. «Ik wil te komen» es el fallo clásico.',
 short:'Tras un modal, infinitivo sin te; tras los demás verbos, te; para decir «para», om … te.'});

addLesson({id:'reflex',n:'Verbos reflexivos: zich',bank:[{sk:'reflex',a:['me','je','zich','ons']}],
 rule:'El pronombre reflexivo va detrás del verbo conjugado: me, je, zich, ons.',
 tab:[['me equivoco','ik vergis me'],['te equivocas','jij vergist je'],['se equivoca','hij, zij vergist zich'],['nos equivocamos','wij vergissen ons'],['se equivocan','zij vergissen zich'],['usted se equivoca','u vergist zich']],
 ex:[['Ik voel me goed.','Me encuentro bien.'],['Hij herinnert zich alles.','Se acuerda de todo.']],
 trap:'En español el pronombre va delante («me acuerdo»); aquí, detrás: Ik herinner me. Y no todos coinciden: «levantarse» es opstaan, sin zich; «acordarse» es zich herinneren.',
 opts:['me','je','zich','ons'],
 why:{me:'ik → me.',je:'jij y jullie → je.',zich:'hij, zij, u y zij (ellos) → zich.',ons:'wij → ons.'}});

addLesson({id:'relat',n:'Die o dat: el «que» relativo',bank:[{sk:'relat',a:['die','dat']}],
 rule:'El «que» que explica un sustantivo es die para las palabras de de y para todos los plurales, y dat para las palabras de het en singular.',
 tab:[['el hombre que vive aquí','de man die hier woont'],['la casa que compro','het huis dat ik koop'],['los libros que leo','de boeken die ik lees'],['la chica que canta','het meisje dat zingt']],
 ex:[['De fiets die ik heb, is oud.','La bici que tengo es vieja.'],['Het boek dat ik lees, is goed.','El libro que leo es bueno.']],
 trap:'En español «que» sirve para todo. Aquí depende del artículo de la palabra anterior. Y como es una subordinada, el verbo va al final: de man die hier woont.',
 opts:['die','dat'],
 why:{die:'Se refiere a una palabra de de, o a un plural → die.',dat:'Se refiere a una palabra de het en singular → dat.'}});

addLesson({id:'vast',n:'Verbos con su preposición',bank:[{pick:function(g){ return /prep_vast/.test(g.k); },from:'prep'}],
 rule:'Muchos verbos llevan una preposición fija que no coincide con la del español. Se aprenden juntos, como una sola pieza.',
 tab:[['esperar a','wachten op'],['pensar en','denken aan'],['escuchar','luisteren naar'],['mirar','kijken naar'],['querer, gustar','houden van'],['soñar con','dromen van'],['hablar de','praten over']],
 ex:[['Ik wacht op de bus.','Espero el autobús.'],['Ik denk aan jou.','Pienso en ti.']],
 trap:'No traduzcas la preposición del español: «pensar en» no es «denken in», es denken aan; «esperar a» es wachten op.',
 short:'El verbo y su preposición se aprenden juntos, como una sola pieza.'});

addLesson({id:'er',n:'La palabra er',bank:[{sk:'er'}],
 rule:'Er no tiene traducción fija. Sirve para decir «hay» (er is, er zijn), para un «allí» sin énfasis y para referirse a algo ya dicho cuando das una cantidad.',
 tab:[['Hay un hombre en la puerta.','Er staat een man voor de deur.'],['Hay mucha gente.','Er zijn veel mensen.'],['Tengo dos.','Ik heb er twee.'],['Vivo allí.','Ik woon er.']],
 ex:[['Er is geen melk meer.','Ya no queda leche.'],['Hoeveel kinderen heb je? Ik heb er drie.','¿Cuántos hijos tienes? Tengo tres.']],
 trap:'En español no dices nada donde el neerlandés pone er: «Tengo dos» es Ik heb er twee. Si falta, la frase se queda coja.',
 short:'Er: para «hay», para «allí» sin énfasis y con cantidades.'});

addLesson({id:'cuant',n:'Todo, todos, cada, nadie',bank:[{sk:'cuant'}],
 rule:'Alles = todo (cosas). Alle + plural = todos los. Allemaal = todos, suelto. Iedereen = todo el mundo, con el verbo en singular. Elke y elk = cada.',
 tab:[['Lo sé todo.','Ik weet alles.'],['todos los alumnos','alle studenten'],['Estamos todos.','We zijn er allemaal.'],['Todo el mundo lo sabe.','Iedereen weet het.'],['cada día','elke dag'],['todo el día','de hele dag']],
 ex:[['Alle winkels zijn dicht.','Todas las tiendas están cerradas.'],['Iedereen is welkom.','Todo el mundo es bienvenido.']],
 trap:'«Todo» se reparte en cinco palabras. Las dos confusiones típicas: alles (cosas) frente a alle (delante de un plural), y «todo el día», que no es «alle dag» sino de hele dag.',
 short:'alles (cosas) · alle + plural · allemaal (suelto) · iedereen (personas) · elke, elk (cada) · de hele (entero).'});

addLesson({id:'pasiva',n:'La pasiva: wordt gemaakt',bank:[{sk:'pasiva'}],
 rule:'En presente y pasado, worden + participio (wordt gebouwd, werd gebouwd). En perfecto, zijn + participio (is gebouwd). Quien lo hace se dice con door.',
 tab:[['La casa se construye.','Het huis wordt gebouwd.'],['La casa se construyó.','Het huis werd gebouwd.'],['La casa ha sido construida.','Het huis is gebouwd.'],['por un arquitecto','door een architect'],['Aquí se habla neerlandés.','Hier wordt Nederlands gesproken.']],
 ex:[['De brief wordt morgen verstuurd.','La carta se envía mañana.'],['Het jacht is in Nederland gebouwd.','El yate se ha construido en Holanda.']],
 trap:'El español prefiere «se» («se habla»). El neerlandés usa la pasiva con worden mucho más. Y en el perfecto basta is gebouwd: no se dice «is gebouwd geworden».',
 short:'Presente y pasado con worden; perfecto con zijn; el agente, con door.'});
