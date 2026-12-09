/* Woorden · lecciones nuevas de A1 y A2.
   items: [frase con ___, respuesta, traducción, [opciones falsas], por qué]. more: más teoría para la ficha de Apuntes. */

addLesson({id:'hora',n:'La hora: half drie, kwart over vier',
 rule:'En punto, con uur: drie uur. Los cuartos, con kwart over (y cuarto) y kwart voor (menos cuarto). Y la media se dice con la hora siguiente: half drie son las dos y media.',
 tab:[['las tres','drie uur'],['las tres y cuarto','kwart over drie'],['las tres menos cuarto','kwart voor drie'],['las dos y media','half drie'],['las tres y diez','tien over drie'],['las tres y veinte','tien voor half vier'],['las tres y cuarenta','tien over half vier'],['¿Qué hora es?','Hoe laat is het?']],
 ex:[['Het is half acht.','Son las siete y media.'],['De les begint om kwart over negen.','La clase empieza a las nueve y cuarto.'],['We eten om half zeven.','Cenamos a las seis y media.'],['Hoe laat is het? Het is tien voor twaalf.','¿Qué hora es? Las doce menos diez.']],
 trap:'En español la media va con la hora que ha pasado (las dos y media). En neerlandés, con la que viene: half drie es «media hacia las tres». Si quedas a «half acht», es a las siete y media, no a las ocho y media.',
 short:'half + la hora siguiente; kwart over / kwart voor; de y veinte a menos veinte se cuenta desde la media.',
 more:[['De y veinte a menos veinte','Se cuenta desde la media: tien voor half vier (las tres y veinte), vijf voor half vier (las tres y veinticinco), vijf over half vier (las tres y treinta y cinco), tien over half vier (las tres y cuarenta).'],['En horarios','En trenes, citas y horarios se usa el reloj de 24 horas: 15.20 uur se lee «vijftien uur twintig».'],['A qué hora','Hoe laat begint de film? — Om acht uur. «A las» es siempre om.']],
 items:[
  ['Het is ___. (2:30)','half drie','Son las dos y media.',['half twee','twee half','drie half'],'half + la hora siguiente: las 2:30 son half drie.'],
  ['Het is ___. (7:30)','half acht','Son las siete y media.',['half zeven','zeven half','acht half'],'half + la hora siguiente: las 7:30 son half acht.'],
  ['Het is ___. (4:15)','kwart over vier','Son las cuatro y cuarto.',['kwart voor vier','kwart over vijf','vier kwart'],'Y cuarto → kwart over + la hora.'],
  ['Het is ___. (5:45)','kwart voor zes','Son las seis menos cuarto.',['kwart over zes','kwart voor vijf','half zes'],'Menos cuarto → kwart voor + la hora siguiente.'],
  ['Het is ___. (9:00)','negen uur','Son las nueve.',['negen uren','uur negen','de negen'],'En punto: la hora + uur, en singular.'],
  ['Het is ___. (3:10)','tien over drie','Son las tres y diez.',['tien voor drie','drie over tien','tien na drie'],'Minutos después de la hora → … over + la hora.'],
  ['Het is ___. (11:50)','tien voor twaalf','Son las doce menos diez.',['tien voor elf','tien over twaalf','elf voor tien'],'Minutos antes de la hora → … voor + la hora siguiente.'],
  ['Het is ___. (3:20)','tien voor half vier','Son las tres y veinte.',['tien over half drie','tien voor half drie','tien voor drie'],'De y veinte a menos veinte se cuenta desde la media: 3:20 = diez antes de half vier.'],
  ['Het is ___. (6:35)','vijf over half zeven','Son las seis y treinta y cinco.',['vijf over half zes','vijf voor half zeven','vijf voor zeven'],'6:35 = cinco después de half zeven (las 6:30).'],
  ['De trein vertrekt ___ kwart over acht.','om','El tren sale a las ocho y cuarto.',['op','in','aan'],'«A las» + hora → om.'],
  ['___ is het? — Het is half tien.','Hoe laat','¿Qué hora es? — Son las nueve y media.',['Hoeveel','Wat tijd','Welke uur'],'«¿Qué hora es?» se dice Hoe laat is het?'],
  ['We eten om ___. (18:30)','half zeven','Cenamos a las seis y media.',['half zes','zes half','zeven half'],'18:30 = half zeven: la media con la hora siguiente.']
 ]});

addLesson({id:'gaaninf',n:'Gaan + infinitivo: lo que vas a hacer',order:true,
 rule:'Como «ir a + infinitivo»: gaan conjugado en segundo lugar y el infinitivo al final de la frase, sin «a» ni «te».',
 tab:[['voy a cocinar','ik ga koken'],['vas a trabajar','jij gaat werken'],['va a llover','het gaat regenen'],['vamos a comer','we gaan eten'],['mañana voy a visitar a mi madre','morgen ga ik mijn moeder bezoeken']],
 ex:[['Ik ga vanavond koken.','Esta noche voy a cocinar.'],['Het gaat regenen.','Va a llover.'],['Wat ga je dit weekend doen?','¿Qué vas a hacer este finde?'],['We gaan volgend jaar verhuizen.','El año que viene nos mudamos.']],
 trap:'En español dices «voy a cocinar», con «a». En neerlandés no va nada entre los dos verbos: «Ik ga te koken» o «Ik ga naar koken» están mal. Y el infinitivo, al final: Ik ga morgen koken, no «Ik ga koken morgen».',
 short:'gaan conjugado en segundo lugar; el infinitivo al final, sin te.',
 more:[['Para planes, lo normal','Para hablar del futuro basta con gaan + infinitivo, o con el presente y una palabra de tiempo: Morgen werk ik thuis. El futuro con zullen es para promesas y ofrecimientos (bloque B1).'],['Gaan solo','Con un sitio, gaan es «ir» y lleva naar: Ik ga naar huis. Con otro verbo detrás, no lleva nada: Ik ga slapen.']],
 items:[
  ['Ik ___ vanavond koken.','ga','Esta noche voy a cocinar.',['gaat','gaan','ben'],'ik → ga.'],
  ['Het ___ regenen.','gaat','Va a llover.',['ga','gaan','is'],'het → gaat.'],
  ['We ___ volgend jaar verhuizen.','gaan','El año que viene nos vamos a mudar.',['gaat','ga','zijn'],'Plural → gaan.'],
  ['Wat ___ je dit weekend doen?','ga','¿Qué vas a hacer este fin de semana?',['gaat','gaan','doe'],'Con je detrás del verbo, la t se cae: ga je.'],
  ['Ik ga morgen ___.','mijn moeder bellen','Mañana voy a llamar a mi madre.',['bellen mijn moeder','te bellen mijn moeder'],'El infinitivo va al final, sin te.'],
  ['Ik ga ___.','slapen','Me voy a dormir.',['te slapen','naar slapen','slaap'],'Entre gaan y el infinitivo no va nada.'],
  ['Zij gaat ___.','een nieuwe fiets kopen','Se va a comprar una bici nueva.',['kopen een nieuwe fiets','een nieuwe fiets te kopen'],'El infinitivo va al final, sin te.'],
  ['Jullie ___ het leuk vinden.','gaan','Os va a gustar.',['gaat','ga','zijn'],'jullie → gaan.'],
  ['Mijn broer ___ in Utrecht studeren.','gaat','Mi hermano va a estudiar en Utrecht.',['ga','gaan','is'],'Una persona → gaat.'],
  ['Ik ga vanavond niet ___.','koken','Esta noche no voy a cocinar.',['te koken','kook','gekookt'],'Tras gaan, el infinitivo tal cual.'],
  ['___ jullie vanavond uit eten?','Gaan','¿Vais a salir a cenar esta noche?',['Gaat','Ga','Zijn'],'jullie → gaan, también en pregunta.']
 ]});

addLesson({id:'imperativo',n:'El imperativo: Kom! Wacht even!',
 rule:'Para dar órdenes o pedir algo se usa la raíz del verbo sola, sin sujeto: Kom! Wacht! Vale igual para una persona que para varias. Para tratar de usted: raíz + t + u (Komt u binnen).',
 tab:[['¡Ven! / ¡Venid!','Kom!'],['¡Espera un momento!','Wacht even!'],['¡Siéntate!','Ga zitten!'],['¡Sé puntual!','Wees op tijd!'],['¡Ten paciencia!','Heb geduld!'],['¡Pase usted!','Komt u binnen.'],['¡Llámame luego!','Bel me straks!']],
 ex:[['Doe de deur dicht, alsjeblieft.','Cierra la puerta, por favor.'],['Kijk eens!','¡Mira!'],['Vergeet je jas niet!','¡No te olvides el abrigo!'],['Let op!','¡Cuidado!']],
 trap:'En español el imperativo cambia (ven, venid, venga). En neerlandés es siempre la raíz: Kom! vale para «ven» y «venid». Nada de -t («Komt!» no), salvo con usted: Komt u binnen.',
 short:'La raíz del verbo, sin sujeto y sin -t.',
 more:[['Más amable','Se suaviza con even, eens o maar, y con alsjeblieft: Wacht even. Kijk eens. Ga maar zitten.'],['Ser y tener','De zijn, wees: Wees voorzichtig! De hebben, heb: Heb geduld!'],['Separables','La partícula va al final: Doe het licht uit! Bel me straks op!'],['Negativo','Igual, con niet o geen: Vergeet het niet! Maak je geen zorgen!']],
 items:[
  ['___ even! (wachten)','Wacht','¡Espera un momento!',['Wachten','Wacht je','Wachtt'],'Imperativo = la raíz: wacht.'],
  ['___ binnen! (komen)','Kom','¡Pasa!',['Komt','Komen','Kom je'],'Imperativo = la raíz, sin -t.'],
  ['___ op tijd! (zijn)','Wees','¡Sé puntual!',['Ben','Bent','Zijn'],'El imperativo de zijn es wees.'],
  ['___ de deur dicht, alsjeblieft. (doen)','Doe','Cierra la puerta, por favor.',['Doet','Doen','Doe je'],'Imperativo = la raíz: doe.'],
  ['___ je jas niet! (vergeten)','Vergeet','¡No te olvides el abrigo!',['Vergeten','Vergeett','Vergeet je'],'Imperativo = la raíz: vergeet.'],
  ['___ u binnen, mevrouw.','Komt','Pase usted, señora.',['Kom','Komen','Komt je'],'Con usted: raíz + t + u.'],
  ['___ geduld! (hebben)','Heb','¡Ten paciencia!',['Hebt','Hebben','Heeft'],'El imperativo de hebben es heb.'],
  ['___ maar zitten. (gaan)','Ga','Siéntate, tranquilo.',['Gaat','Gaan','Ga je'],'Imperativo = la raíz: ga.'],
  ['___ me straks op! (opbellen)','Bel','¡Llámame luego!',['Belt','Opbel','Bellen'],'Separable: la raíz delante y la partícula al final.'],
  ['Doe het licht ___! (apágala)','uit','¡Apaga la luz!',['aan','op','af'],'Uitdoen = apagar; la partícula va al final.'],
  ['___ op! (letten)','Let','¡Cuidado!',['Lett','Letten','Let je'],'Imperativo = la raíz: let.']
 ]});

addLesson({id:'partirr',n:'Participios irregulares: gegeten, gedronken',
 rule:'Los verbos irregulares hacen el participio con ge- y -en, y muchas veces cambian la vocal: eten → gegeten, drinken → gedronken. Se aprenden de memoria, por familias.',
 tab:[['comer','eten → gegeten'],['beber','drinken → gedronken'],['ver','zien → gezien'],['ir','gaan → gegaan (zijn)'],['quedarse','blijven → gebleven (zijn)'],['escribir','schrijven → geschreven'],['coger','nemen → genomen'],['hacer','doen → gedaan'],['estar, ser','zijn → geweest (zijn)'],['tener','hebben → gehad']],
 ex:[['Ik heb al gegeten.','Ya he comido.'],['Heb je die film gezien?','¿Has visto esa peli?'],['Ze is thuis gebleven.','Se ha quedado en casa.'],['Wat heb je gedaan?','¿Qué has hecho?']],
 trap:'Del español te llevas «-ado, -ido» para todo. Aquí los irregulares acaban en -en y cambian la vocal: «gedrinkt» o «geëet» no existen. Si dudas, piensa en la familia del verbo.',
 short:'Irregulares: ge- + raíz con otra vocal + -en (gedronken, geschreven).',
 more:[['Familias','ij → e: blijven, schrijven, kijken → gebleven, geschreven, gekeken. i → o: drinken, vinden, beginnen → gedronken, gevonden, begonnen. ie → o: vliegen, kiezen, bieden → gevlogen, gekozen, geboden. e → o: nemen, spreken, helpen → genomen, gesproken, geholpen.'],['Los sueltos','zijn → geweest · hebben → gehad · doen → gedaan · gaan → gegaan · zien → gezien · staan → gestaan · brengen → gebracht · denken → gedacht · kopen → gekocht · zoeken → gezocht.'],['Sin ge-','Los que empiezan por be-, ge-, ver-, ont- no añaden ge-: begonnen, vergeten, ontvangen.']],
 items:[
  ['Ik heb al ___. (eten)','gegeten','Ya he comido.',['geëet','geeten','geëten'],'eten → gegeten: irregular.'],
  ['Heb je die film ___? (zien)','gezien','¿Has visto esa peli?',['gezient','gezieten','geziet'],'zien → gezien.'],
  ['We hebben veel ___. (drinken)','gedronken','Hemos bebido mucho.',['gedrinkt','gedrinken','gedronkt'],'Familia i → o: drinken → gedronken.'],
  ['Ze is thuis ___. (blijven)','gebleven','Se ha quedado en casa.',['geblijft','geblijven','gebleeft'],'Familia ij → e: blijven → gebleven.'],
  ['Hij heeft een brief ___. (schrijven)','geschreven','Ha escrito una carta.',['geschrijft','geschrijven','geschreeft'],'Familia ij → e: schrijven → geschreven.'],
  ['Wat heb je ___? (doen)','gedaan','¿Qué has hecho?',['gedoet','gedoen','gedaant'],'doen → gedaan: de los sueltos.'],
  ['Ik heb goed ___. (slapen)','geslapen','He dormido bien.',['geslaapt','geslept','geslapt'],'slapen → geslapen: ge- + -en.'],
  ['Ze hebben een taxi ___. (nemen)','genomen','Han cogido un taxi.',['geneemd','genemen','genomt'],'Familia e → o: nemen → genomen.'],
  ['Ik heb een nieuwe jas ___. (kopen)','gekocht','Me he comprado un abrigo nuevo.',['gekoopt','gekopen','gekoocht'],'kopen → gekocht: de los sueltos.'],
  ['Heb je je sleutels ___? (vinden)','gevonden','¿Has encontrado las llaves?',['gevindt','gevinden','gevond'],'Familia i → o: vinden → gevonden.'],
  ['Ik ben in Spanje ___. (zijn)','geweest','He estado en España.',['gezijn','gebent','gewest'],'zijn → geweest, con zijn.'],
  ['Ik heb geen tijd ___. (hebben)','gehad','No he tenido tiempo.',['gehebt','gehebben','geheeft'],'hebben → gehad.'],
  ['De les is om negen uur ___. (beginnen)','begonnen','La clase ha empezado a las nueve.',['gebegonnen','gebeginnen','begint'],'Empieza por be-: sin ge-. Y la i pasa a o.'],
  ['Ik heb aan je ___. (denken)','gedacht','He pensado en ti.',['gedenkt','gedonken','gedenken'],'denken → gedacht: de los sueltos.']
 ]});

addLesson({id:'pasirr',n:'El pasado irregular, por familias',
 rule:'Los irregulares no añaden -te ni -de: cambian la vocal. Tienen una forma para el singular y otra para el plural (ging, gingen), y van por familias.',
 tab:[['escribir','schrijven → schreef, schreven'],['mirar','kijken → keek, keken'],['beber','drinken → dronk, dronken'],['volar','vliegen → vloog, vlogen'],['coger','nemen → nam, namen'],['dar','geven → gaf, gaven'],['ir','gaan → ging, gingen'],['ser, estar','zijn → was, waren'],['tener','hebben → had, hadden'],['ver','zien → zag, zagen']],
 ex:[['Gisteren ging ik naar Amsterdam.','Ayer fui a Ámsterdam.'],['Ze schreef een lange brief.','Escribió una carta larga.'],['We dronken koffie op het terras.','Tomamos café en la terraza.'],['Ik was moe en had geen zin.','Estaba cansado y no tenía ganas.']],
 trap:'El fallo típico es tratarlos como regulares: «gaande», «drinkte». Y no olvides el plural: ik ging, wij gingen; ik was, wij waren.',
 short:'Irregulares: cambian la vocal; singular y plural (ging, gingen).',
 more:[['Familias','ij → ee: schrijven, blijven, kijken → schreef, bleef, keek. ie → oo: vliegen, kiezen, verliezen → vloog, koos, verloor. i → o: drinken, beginnen, vinden → dronk, begon, vond. e → a: geven, nemen, spreken, eten → gaf, nam, sprak, at.'],['Pasado o perfecto','Al hablar se usa sobre todo el perfecto (Ik heb gegeten). El pasado se usa al contar una historia y casi siempre con was y had: Ik was moe, ik had geen tijd.']],
 items:[
  ['Gisteren ___ ik naar Amsterdam. (gaan)','ging','Ayer fui a Ámsterdam.',['gaande','gingen','gaat'],'gaan → ging (plural gingen).'],
  ['Ze ___ een lange brief. (schrijven)','schreef','Escribió una carta larga.',['schrijfde','schreven','schrijfte'],'Familia ij → ee: schreef.'],
  ['We ___ koffie op het terras. (drinken)','dronken','Tomamos café en la terraza.',['drinkten','dronk','drinkden'],'Familia i → o; plural: dronken.'],
  ['Ik ___ hem gisteren. (zien)','zag','Lo vi ayer.',['ziede','zagen','zie'],'zien → zag (plural zagen).'],
  ['Het vliegtuig ___ naar Madrid. (vliegen)','vloog','El avión voló a Madrid.',['vliegde','vlogen','vliegte'],'Familia ie → oo: vloog.'],
  ['Hij ___ me een cadeau. (geven)','gaf','Me dio un regalo.',['geefde','gaven','geeft'],'Familia e → a: gaf.'],
  ['Wij ___ moe. (zijn)','waren','Estábamos cansados.',['was','zijnden','waaren'],'zijn → was, plural waren.'],
  ['Ik ___ geen tijd. (hebben)','had','No tenía tiempo.',['hebde','hadden','heb'],'hebben → had (plural hadden).'],
  ['Ze ___ de trein van acht uur. (nemen)','nam','Cogió el tren de las ocho.',['neemde','namen','neemt'],'Familia e → a: nam.'],
  ['De film ___ om negen uur. (beginnen)','begon','La peli empezó a las nueve.',['beginde','begonnen','begint'],'Familia i → o: begon.'],
  ['Ik ___ thuis. (blijven)','bleef','Me quedé en casa.',['blijfde','bleven','blijfte'],'Familia ij → ee: bleef.'],
  ['Ze ___ naar buiten. (kijken)','keek','Miró hacia fuera.',['kijkte','keken','kijkde'],'Familia ij → ee: keek.'],
  ['Wat ___ je? (zeggen)','zei','¿Qué dijiste?',['zeggde','zeiden','zegt'],'zeggen → zei (plural zeiden).']
 ]});

addLesson({id:'stzl',n:'Staan, zitten, liggen, hangen: dónde está algo',
 rule:'Para decir dónde está algo casi nunca se usa zijn: staan (de pie, vertical), liggen (tumbado, horizontal), zitten (dentro de algo o sentado) o hangen (colgado).',
 tab:[['El libro está en la mesa.','Het boek ligt op tafel.'],['La botella está en la mesa.','De fles staat op tafel.'],['Las llaves están en mi bolso.','De sleutels zitten in mijn tas.'],['El cuadro está en la pared.','Het schilderij hangt aan de muur.'],['Delft está en Holanda Meridional.','Delft ligt in Zuid-Holland.'],['¿Qué pone en la carta?','Wat staat er in de brief?']],
 ex:[['Je jas hangt aan de kapstok.','Tu abrigo está en el perchero.'],['Er staat een fiets voor de deur.','Hay una bici delante de la puerta.'],['Er zit geen suiker in.','No lleva azúcar.'],['Amsterdam ligt aan het IJ.','Ámsterdam está junto al IJ.']],
 trap:'En español todo «está». Aquí hay que pensar en la posición: una botella staat, un libro ligt, el dinero zit en la cartera y un cuadro hangt. «Het boek is op tafel» se entiende, pero suena a extranjero.',
 short:'staan de pie · liggen tumbado · zitten dentro · hangen colgado.',
 opts:['staat','ligt','zit','hangt'],
 why:{staat:'De pie o vertical (o escrito en un papel) → staan.',ligt:'Tumbado u horizontal (y las ciudades y los países) → liggen.',zit:'Dentro de algo cerrado, como un bolso, o sentado → zitten.',hangt:'Colgado → hangen.',zitten:'Dentro de algo cerrado, o sentados → zitten.',staan:'De pie → staan.'},
 more:[['Ciudades y países','Liggen: Delft ligt tussen Den Haag en Rotterdam.'],['Lo escrito','Lo que pone en un papel o en una web staat: Het staat in de krant.'],['Para colocar','Poner de pie es zetten y tumbado, leggen: Ik zet de fles op tafel. Ik leg het boek op tafel.'],['Con er','Al decir «hay» también se usan: Er ligt een brief voor je. Er staat een man voor de deur.']],
 items:[
  ['Het boek ___ op tafel.','ligt','El libro está en la mesa.'],
  ['De fles ___ op tafel.','staat','La botella está en la mesa.'],
  ['Mijn sleutels ___ in mijn tas.','zitten','Mis llaves están en el bolso.',['staan','liggen','hangen']],
  ['Het schilderij ___ aan de muur.','hangt','El cuadro está en la pared.'],
  ['Delft ___ in Zuid-Holland.','ligt','Delft está en Holanda Meridional.'],
  ['Wat ___ er in de brief?','staat','¿Qué pone en la carta?'],
  ['Je jas ___ aan de kapstok.','hangt','Tu abrigo está en el perchero.'],
  ['Er ___ een fiets voor de deur.','staat','Hay una bici delante de la puerta.'],
  ['Er ___ geen suiker in de koffie.','zit','El café no lleva azúcar.'],
  ['De kat ___ op de bank te slapen.','ligt','El gato está durmiendo en el sofá.'],
  ['Het geld ___ in mijn portemonnee.','zit','El dinero está en la cartera.'],
  ['De melk ___ in de koelkast.','staat','La leche está en la nevera.',['ligt','hangt','is gelegen'],'Un envase de pie → staan, aunque esté dentro de la nevera.'],
  ['De kinderen ___ aan tafel.','zitten','Los niños están sentados a la mesa.',['staan','liggen','hangen']]
 ]});

/* lecciones que se amplían */
patchLesson('pron',{n:'Pronombres: ik, mij, mijn',
 rule:'Hay tres juegos: el que hace la acción (ik, jij, hij…), el que la recibe (mij, jou, hem…) y el de posesión (mijn, jouw, zijn…). El sujeto no se puede quitar nunca.',
 tab:[['yo · me · mi','ik · mij (me) · mijn'],['tú · te · tu','jij (je) · jou (je) · jouw (je)'],['usted · le · su','u · u · uw'],['él · lo · su','hij · hem · zijn'],['ella · la · su','zij (ze) · haar · haar'],['nosotros · nos · nuestro','wij (we) · ons · ons, onze'],['vosotros · os · vuestro','jullie · jullie · jullie'],['ellos · los · su','zij (ze) · hen, hun (ze) · hun']],
 more:[['Formas cortas','Al hablar se usan mucho las formas sin acento: je, ze, we, me. Ik zie je morgen. Ze komt niet.'],['Hen o hun','En la calle casi todos dicen ze o hun para «a ellos». Por escrito: hen tras preposición (met hen) y hun como «les» (Ik geef hun het boek).']],
 items:[
  ['___ woon in Delft.','Ik','Vivo en Delft.',['Mij','Mijn','Me'],'Quien hace la acción → ik. Y nunca se omite.'],
  ['Waar woont ___? (él)','hij','¿Dónde vive él?',['hem','zijn','het'],'Él como sujeto → hij.'],
  ['Ik bel ___ morgen. (a ella)','haar','La llamo mañana.',['zij','zijn','hem'],'A ella, como objeto → haar.'],
  ['Kun je ___ helpen? (a nosotros)','ons','¿Puedes ayudarnos?',['wij','onze','we'],'A nosotros → ons.'],
  ['Dit is voor ___. (ti)','jou','Esto es para ti.',['jij','jouw','jouwe'],'Tras preposición, la forma de objeto: jou.'],
  ['___ zijn moe. (nosotros)','Wij','Estamos cansados.',['Ons','Onze','Hun'],'Nosotros como sujeto → wij (o we).']
 ]});
patchLesson('preguntas',{n:'Preguntar: wie, wat, waar… y preguntas de sí o no',
 rule:'Con palabra interrogativa: ella primero, el verbo detrás y luego el sujeto. Sin ella (preguntas de sí o no), la frase empieza por el verbo.',
 more:[['Sí o no','Woon je in Delft? Spreek je Nederlands? El verbo va primero; con je o jij detrás, la t se cae.'],['Qué tipo','Wat voor fiets heb je? = ¿Qué tipo de bici tienes? Welke fiets? = ¿Cuál de ellas?']],
 items:[
  ['___ je in Delft?','Woon','¿Vives en Delft?',['Woont','Wonen','Je woon'],'Pregunta de sí o no: el verbo primero; con je detrás, sin t.'],
  ['___ jij koffie?','Drink','¿Bebes café?',['Drinkt','Drinken','Jij drink'],'El verbo primero; con jij detrás, sin t.'],
  ['___ hij Nederlands?','Spreekt','¿Habla neerlandés?',['Spreek','Spreken','Hij spreekt'],'El verbo primero; con hij, raíz + t.']
 ]});
patchLesson('er',{n:'Er is, er zijn: «hay»',
 rule:'«Hay» se dice er is (con singular) y er zijn (con plural). Con cosas en una posición también er staat, er ligt… Er sirve además para «allí» sin énfasis y con cantidades: Ik heb er twee.',
 tab:[['Hay un hombre en la puerta.','Er staat een man voor de deur.'],['Hay mucha gente.','Er zijn veel mensen.'],['Hay un problema.','Er is een probleem.'],['¿Hay leche?','Is er melk?'],['Tengo dos.','Ik heb er twee.'],['Vivo allí.','Ik woon er.']],
 more:[['Is o zijn','Concuerda con lo que hay: er is een fiets, er zijn twee fietsen.'],['En pregunta','Is er…? Zijn er…? El verbo va primero: Zijn er nog vragen?'],['Ya no hay','Er is geen melk meer. Er zijn geen kaartjes meer.']]});

/* la pasiva, entera */
patchLesson('pasiva',{n:'La pasiva: wordt, werd, is gemaakt',
 rule:'Worden es el proceso (se hace, se está haciendo) y zijn el resultado (ya está hecho). Presente: wordt + participio. Pasado: werd. Perfecto: is + participio, sin geworden. Quien lo hace va con door.',
 tab:[['La casa se está construyendo.','Het huis wordt gebouwd.'],['La casa se construyó en 1990.','Het huis werd in 1990 gebouwd.'],['La casa ha sido construida.','Het huis is gebouwd.'],['Ya había sido construida.','Het huis was al gebouwd.'],['Esto hay que hacerlo hoy.','Dit moet vandaag gedaan worden.'],['Aquí se habla neerlandés.','Hier wordt Nederlands gesproken.']],
 ex:[['Het pakket wordt morgen bezorgd.','El paquete se entrega mañana.'],['Het boek is geschreven door Hella Haasse.','El libro lo escribió Hella Haasse.'],['Er wordt gebeld.','Llaman a la puerta.'],['De winkel is gesloten.','La tienda está cerrada.']],
 trap:'Tres fallos típicos: «is gebouwd geworden» (en el perfecto sobra geworden), «geschreven van…» (el agente va con door) y usar zijn para un proceso: «La tienda se cierra a las seis» es De winkel wordt om zes uur gesloten.',
 more:[['Worden o zijn','De deur wordt gesloten: alguien la está cerrando. De deur is gesloten: ya está cerrada. Si en español te sale «ser + participio» o «se + verbo», casi siempre es worden; si te sale «estar + participio» o «ha sido», zijn.'],['El orden','Worden o zijn en segundo lugar y el participio al final: Het pakket wordt morgen bezorgd. En una subordinada, todo al final: …dat het pakket morgen bezorgd wordt. Con un modal: De rekening moet vandaag betaald worden.'],['Con er','Si no hay sujeto, o lleva een o ningún artículo, la frase empieza por er: Er wordt een huis gebouwd. Er wordt veel gelachen. Con de o het, por el sujeto: Het huis wordt gebouwd.'],['Qué verbos','Con complemento directo, pasiva normal. Con hebben y sin complemento (lachen, werken), solo con er. Los que hacen el perfecto con zijn (gaan, komen, vallen) no tienen pasiva.'],['Al hablar','Se evita a menudo con ze, je o men: Er wordt gezegd dat… = Ze zeggen dat… · Hoe wordt dat gemaakt? = Hoe maak je dat?']],
 items:[
  ['Het huis ___ in 1990 gebouwd.','werd','La casa se construyó en 1990.',['wordt','is geworden','heeft'],'Pasado de la pasiva: werd + participio.'],
  ['De brief is door de directeur ___.','ondertekend','La carta la ha firmado el director.',['ondertekend geworden','ondertekent','geondertekend'],'Perfecto: is + participio, sin geworden. Onder- no añade ge-.'],
  ['___ wordt hier Nederlands gesproken.','Er','Aquí se habla neerlandés.',['Het','Daar','Dat'],'Sin sujeto concreto, la frase empieza por er.'],
  ['De winkel ___ om zes uur gesloten. (se cierra)','wordt','La tienda se cierra a las seis.',['is','heeft','werd'],'Es un proceso que pasa cada día → worden.'],
  ['De huizen ___ volgend jaar gebouwd.','worden','Las casas se construirán el año que viene.',['wordt','werden','hebben'],'Proceso y plural → worden.'],
  ['Het boek is geschreven ___ Hella Haasse.','door','El libro lo escribió Hella Haasse.',['van','bij','met'],'Quien lo hace va con door.'],
  ['Dit moet vandaag ___ worden.','gedaan','Esto hay que hacerlo hoy.',['doen','gedaan zijn','te doen'],'Con modal: modal + participio + worden al final.']
 ],
 tf:[['Pásala a pasiva: Ze verkopen de fietsen online.','De fietsen worden online verkocht.','Venden las bicis por internet.'],
  ['Pásala a pasiva: Iemand heeft mijn fiets gestolen.','Mijn fiets is gestolen.','Me han robado la bici.'],
  ['Pásala a pasiva: De monteur repareerde de auto.','De auto werd door de monteur gerepareerd.|De auto werd gerepareerd door de monteur.','El mecánico arregló el coche.'],
  ['Pásala a pasiva: Je moet de rekening vandaag betalen.','De rekening moet vandaag betaald worden.|De rekening moet vandaag worden betaald.','Hay que pagar la factura hoy.']]});
