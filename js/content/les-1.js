/* Woorden · lecciones de gramática (1 de 2): de lo más básico hacia arriba.
   Cada lección trata un solo contraste. rule = la regla en una frase · tab = español ↔ neerlandés · trap = el error típico del hispanohablante.
   items: [frase con ___, respuesta, traducción, [opciones falsas: los errores típicos], por qué]. Si no hay opciones falsas, salen de opts. */

addLesson({id:'zijn',n:'Zijn: ser y estar',
 rule:'En neerlandés «ser» y «estar» son el mismo verbo: zijn. Cada persona tiene su forma, y el sujeto se dice siempre.',
 tab:[['yo soy / estoy','ik ben'],['tú eres / estás','jij bent'],['usted es / está','u bent'],['él, ella es / está','hij, zij is'],['nosotros somos','wij zijn'],['vosotros sois','jullie zijn'],['ellos son','zij zijn']],
 ex:[['Ik ben Javier.','Soy Javier.'],['Mijn zus is moe.','Mi hermana está cansada.'],['Wij zijn in Delft.','Estamos en Delft.']],
 trap:'En español dices «Estoy cansado» sin «yo». En neerlandés el sujeto no se puede quitar: Ik ben moe. Y en las preguntas, con jij detrás, la t se cae: Ben jij moe?',
 opts:['ben','bent','is','zijn'],
 why:{ben:'ik → ben.',bent:'jij, je y u → bent.',is:'hij, zij (ella), het o una sola cosa → is.',zijn:'wij, jullie, zij (ellos) o varias cosas → zijn.'},
 items:[
  ['Ik ___ Javier.','ben','Soy Javier.'],
  ['Jij ___ laat.','bent','Llegas tarde.'],
  ['Hij ___ mijn broer.','is','Es mi hermano.'],
  ['Wij ___ thuis.','zijn','Estamos en casa.'],
  ['Mijn zus ___ ziek.','is','Mi hermana está enferma.'],
  ['De kinderen ___ op school.','zijn','Los niños están en el colegio.'],
  ['U ___ heel aardig.','bent','Es usted muy amable.'],
  ['Het ___ koud vandaag.','is','Hoy hace frío.'],
  ['Jullie ___ welkom.','zijn','Sois bienvenidos.'],
  ['Ik ___ moe.','ben','Estoy cansado.'],
  ['Dat ___ duur.','is','Eso es caro.'],
  ['Mijn ouders ___ in Spanje.','zijn','Mis padres están en España.'],
  ['___ jij moe?','Ben','¿Estás cansado?',['Bent','Is'],'En pregunta, con jij detrás del verbo, la t se cae: Ben jij…?'],
  ['Waar ___ je?','ben','¿Dónde estás?',['bent','is'],'En pregunta, con je detrás del verbo, la t se cae: Waar ben je?']
 ]});

addLesson({id:'hebben',n:'Hebben: tener',
 rule:'Hebben es «tener». La forma rara es la de hij y zij: heeft.',
 tab:[['yo tengo','ik heb'],['tú tienes','jij hebt'],['él, ella tiene','hij, zij heeft'],['nosotros tenemos','wij hebben'],['vosotros tenéis','jullie hebben'],['ellos tienen','zij hebben']],
 ex:[['Ik heb een fiets.','Tengo una bici.'],['Zij heeft twee kinderen.','Ella tiene dos hijos.'],['Wij hebben tijd.','Tenemos tiempo.']],
 trap:'La edad no se «tiene»: se «es». Ik ben dertig, no «Ik heb dertig jaar». El hambre y la sed sí van con hebben: Ik heb honger.',
 opts:['heb','hebt','heeft','hebben'],
 why:{heb:'ik → heb.',hebt:'jij y je → hebt.',heeft:'hij, zij (ella), het o una sola persona → heeft.',hebben:'wij, jullie, zij (ellos) → hebben.'},
 items:[
  ['Ik ___ een fiets.','heb','Tengo una bici.'],
  ['Jij ___ een mooie jas.','hebt','Tienes un abrigo bonito.'],
  ['Hij ___ geen tijd.','heeft','No tiene tiempo.'],
  ['Wij ___ een hond.','hebben','Tenemos un perro.'],
  ['Mijn zus ___ twee kinderen.','heeft','Mi hermana tiene dos hijos.'],
  ['De buren ___ een nieuwe auto.','hebben','Los vecinos tienen un coche nuevo.'],
  ['Ik ___ honger.','heb','Tengo hambre.'],
  ['Lotte ___ een vraag.','heeft','Lotte tiene una pregunta.'],
  ['Jullie ___ gelijk.','hebben','Tenéis razón.'],
  ['___ jij een pen?','Heb','¿Tienes un boli?',['Hebt','Heeft'],'En pregunta, con jij detrás del verbo, la t se cae: Heb jij…?'],
  ['Mijn broer ___ dorst.','heeft','Mi hermano tiene sed.'],
  ['Ik ___ een afspraak om drie uur.','heb','Tengo una cita a las tres.'],
  ['Wij ___ morgen les.','hebben','Mañana tenemos clase.'],
  ['Het huis ___ een tuin.','heeft','La casa tiene jardín.']
 ]});

addLesson({id:'presente',n:'El presente: ik werk, hij werkt',
 rule:'Quita -en al infinitivo y tienes la raíz: werken → werk. Con ik, la raíz sola. Con jij, u, hij y zij, raíz + t. En plural, el infinitivo entero.',
 tab:[['yo trabajo','ik werk'],['tú trabajas','jij werkt'],['él, ella trabaja','hij, zij werkt'],['nosotros trabajamos','wij werken'],['vosotros trabajáis','jullie werken'],['ellos trabajan','zij werken']],
 ex:[['Ik woon in Delft.','Vivo en Delft.'],['Zij werkt bij een bank.','Trabaja en un banco.'],['Wij leren Nederlands.','Aprendemos neerlandés.']],
 trap:'En español el verbo cambia en las seis personas. Aquí solo hay tres formas: raíz, raíz + t e infinitivo. Y con jij detrás del verbo, sin t: Werk jij morgen?',
 why:{ik:'ik → la raíz sola, sin -t.',jij:'jij, je y u → raíz + t.',hij:'hij, zij (ella), het o una sola persona → raíz + t.',pl:'Plural (wij, jullie, zij) → el infinitivo entero.',inv:'Con jij o je detrás del verbo, la t se cae.'},
 items:[
  ['Ik ___ in Delft. (wonen)','woon','Vivo en Delft.',['woont','wonen'],'ik'],
  ['Zij ___ bij een bank. (werken)','werkt','Trabaja en un banco.',['werk','werken'],'hij'],
  ['Wij ___ Nederlands. (leren)','leren','Aprendemos neerlandés.',['leert','leer'],'pl'],
  ['Jij ___ goed Nederlands. (spreken)','spreekt','Hablas bien neerlandés.',['spreek','spreken'],'jij'],
  ['Mijn vader ___ veel koffie. (drinken)','drinkt','Mi padre bebe mucho café.',['drink','drinken'],'hij'],
  ['Ik ___ elke dag. (fietsen)','fiets','Voy en bici todos los días.',['fietst','fietsen'],'ik'],
  ['De kinderen ___ buiten. (spelen)','spelen','Los niños juegan fuera.',['speelt','speel'],'pl'],
  ['Hij ___ een boek. (kopen)','koopt','Compra un libro.',['koop','kopen'],'hij'],
  ['___ jij morgen? (werken)','Werk','¿Trabajas mañana?',['Werkt','Werken'],'inv'],
  ['Jullie ___ in Rotterdam. (wonen)','wonen','Vivís en Róterdam.',['woont','woon'],'pl'],
  ['Ik ___ een broodje. (maken)','maak','Hago un bocadillo.',['maakt','maken'],'ik'],
  ['Lotte ___ naar muziek. (luisteren)','luistert','Lotte escucha música.',['luister','luisteren'],'hij'],
  ['Wat ___ je? (drinken)','drink','¿Qué bebes?',['drinkt','drinken'],'inv'],
  ['U ___ heel goed. (koken)','kookt','Cocina usted muy bien.',['kook','koken'],'jij']
 ]});

addLesson({id:'dehet',n:'De, het y een',gen:'dehet',
 rule:'Cada sustantivo es de «de» o de «het», y eso se aprende con la palabra. «Een» (un, una) vale para los dos.',
 tab:[['el hombre, la mujer','de man, de vrouw'],['la casa','het huis'],['un hombre, una casa','een man, een huis'],['los hombres, las casas','de mannen, de huizen'],['la casita','het huisje']],
 ex:[['De fiets is nieuw.','La bici es nueva.'],['Het boek is dik.','El libro es gordo.'],['Ik heb een hond.','Tengo un perro.']],
 trap:'No te guíes por el género del español: «la casa» es het huis y «el coche» es de auto. Tres pistas seguras: los plurales son siempre de; los diminutivos (-je), siempre het; las personas, casi siempre de.',
 opts:['de','het'],
 why:{de:'Es palabra de «de». Apréndela siempre con su artículo.',het:'Es palabra de «het». Apréndela siempre con su artículo.'},
 items:[
  ['___ huisje','het','la casita',['de'],'Diminutivo (-je): siempre het.'],
  ['___ kinderen','de','los niños',['het'],'Plural: siempre de.'],
  ['___ meisje','het','la chica',['de'],'Acaba en -je: siempre het, aunque sea una persona.'],
  ['___ boeken','de','los libros',['het'],'Plural: siempre de, aunque en singular sea het boek.'],
  ['___ tafeltje','het','la mesita',['de'],'Diminutivo (-je): siempre het, aunque sea de tafel.']
 ]});

addLesson({id:'plural',n:'El plural: -en o -s',bank:[{sk:'plural'}],
 rule:'La mayoría de los plurales se hacen con -en. Las palabras que acaban en -el, -er, -en, -je o -ie lo hacen con -s; las que acaban en a, o, u, i o y, con ’s.',
 tab:[['los libros','de boeken'],['las mesas','de tafels'],['las chicas','de meisjes'],['los coches','de auto’s'],['los hombres','de mannen'],['los árboles','de bomen'],['las casas','de huizen']],
 ex:[['Ik heb twee boeken.','Tengo dos libros.'],['Er staan vier tafels.','Hay cuatro mesas.']],
 trap:'No basta con pegar -en: la vocal tiene que sonar igual que antes. Vocal corta, se dobla la consonante (man → mannen). Vocal larga, sobra una letra (boom → bomen). Y todos los plurales llevan de.',
 whyFn:function(g){ var a=g.a; if(/’s$/.test(a)) return 'Acaba en vocal (a, o, u, i, y) → ’s.'; if(/eren$/.test(a)&&!/er$/.test(g.q.split(' →')[0])) return 'Unas pocas palabras de het hacen el plural en -eren: kind → kinderen, ei → eieren.'; if(/s$/.test(a)) return 'Acaba en -el, -er, -en, -je o -ie (o es palabra extranjera) → -s.'; return 'Plural en -en. Se ajustan las letras para que la vocal suene igual que en singular.'; }});

addLesson({id:'nietgeen',n:'Niet o geen',bank:[{sk:'nietgeen',a:['niet','geen']}],
 rule:'Geen niega un sustantivo que iría con een o sin artículo. Niet niega todo lo demás: verbos, adjetivos y sustantivos con de, het, mijn…',
 tab:[['No tengo coche.','Ik heb geen auto.'],['No bebo café.','Ik drink geen koffie.'],['No vengo.','Ik kom niet.'],['No es caro.','Het is niet duur.'],['No es mi bici.','Dat is niet mijn fiets.']],
 ex:[['Ik heb geen tijd.','No tengo tiempo.'],['Ik werk vandaag niet.','Hoy no trabajo.']],
 trap:'En español «no» va siempre delante del verbo. En neerlandés, nunca: niet va detrás del verbo, hacia el final, y geen va pegado delante del sustantivo. «Ik niet heb auto» son dos errores en uno.',
 opts:['niet','geen'],
 why:{geen:'Niega un sustantivo sin artículo o con een → geen.',niet:'Niega un verbo, un adjetivo o algo con de, het, mijn… → niet.'}});

addLesson({id:'preguntas',n:'Las palabras para preguntar',
 rule:'La palabra interrogativa va primero, el verbo justo detrás y después el sujeto.',
 tab:[['¿quién?','wie?'],['¿qué?','wat?'],['¿dónde?','waar?'],['¿cuándo?','wanneer?'],['¿cómo?','hoe?'],['¿por qué?','waarom?'],['¿cuánto?','hoeveel?']],
 ex:[['Waar woon je?','¿Dónde vives?'],['Hoe heet je?','¿Cómo te llamas?'],['Wanneer begint de les?','¿Cuándo empieza la clase?']],
 trap:'Ojo con los parecidos: waar es «dónde», no «qué»; wie es «quién», no «cómo». Y el orden es fijo: interrogativo + verbo + sujeto. «Waar je woont?» no vale.',
 opts:['Wie','Wat','Waar','Wanneer','Hoe','Waarom'],
 why:{wie:'Se pregunta por una persona → wie.',wat:'Se pregunta por una cosa → wat.',waar:'Se pregunta por un lugar → waar.',wanneer:'Se pregunta por un momento → wanneer.',hoe:'Se pregunta por la manera → hoe.',waarom:'Se pregunta por el motivo → waarom.',hoeveel:'Se pregunta por una cantidad → hoeveel.'},
 items:[
  ['___ woon je? — In Delft.','Waar','¿Dónde vives? — En Delft.'],
  ['___ heet je? — Ik heet Lotte.','Hoe','¿Cómo te llamas? — Me llamo Lotte.'],
  ['___ is dat? — Dat is mijn broer.','Wie','¿Quién es ese? — Es mi hermano.'],
  ['___ begint de les? — Morgen.','Wanneer','¿Cuándo empieza la clase? — Mañana.'],
  ['___ drink je? — Koffie.','Wat','¿Qué bebes? — Café.'],
  ['___ leer je Nederlands? — Omdat ik hier woon.','Waarom','¿Por qué aprendes neerlandés? — Porque vivo aquí.'],
  ['___ kost dat? — Vijf euro.','Hoeveel','¿Cuánto cuesta? — Cinco euros.',['Hoe','Wat','Waar']],
  ['___ ga je naar Spanje? — In juli.','Wanneer','¿Cuándo vas a España? — En julio.'],
  ['___ is het station? — Daar, links.','Waar','¿Dónde está la estación? — Allí, a la izquierda.'],
  ['___ gaat het? — Goed, dank je.','Hoe','¿Qué tal? — Bien, gracias.'],
  ['___ komt er vanavond? — Lotte en Daan.','Wie','¿Quién viene esta noche? — Lotte y Daan.'],
  ['___ doe je morgen? — Ik ga werken.','Wat','¿Qué haces mañana? — Voy a trabajar.'],
  ['___ ben je zo laat? — De trein had vertraging.','Waarom','¿Por qué llegas tan tarde? — El tren iba con retraso.'],
  ['___ oud ben je? — Dertig.','Hoe','¿Cuántos años tienes? — Treinta.',['Wat','Hoeveel','Wie'],'La edad se pregunta con hoe oud, no con «cuántos».']
 ]});

addLesson({id:'inversion',n:'El verbo, siempre segundo',
 rule:'En una frase normal el verbo conjugado va en segundo lugar. Si empiezas por otra cosa (hoy, mañana, en Delft…), el sujeto pasa detrás del verbo.',
 tab:[['Trabajo hoy.','Ik werk vandaag.'],['Hoy trabajo.','Vandaag werk ik.'],['Mañana voy a Delft.','Morgen ga ik naar Delft.'],['En Delft vivo yo.','In Delft woon ik.']],
 ex:[['Ik ga morgen naar Amsterdam.','Voy mañana a Ámsterdam.'],['Morgen ga ik naar Amsterdam.','Mañana voy a Ámsterdam.']],
 trap:'En español «Hoy yo trabajo» y «Hoy trabajo» valen las dos. En neerlandés solo vale el verbo en segundo sitio: «Vandaag ik werk» es el error más típico de los hispanohablantes.',
 short:'La frase no empieza por el sujeto: el verbo va segundo y el sujeto, detrás.',
 items:[
  ['Morgen ___ naar Delft.','ga ik','Mañana voy a Delft.',['ik ga']],
  ['Vandaag ___ thuis.','werk ik','Hoy trabajo en casa.',['ik werk']],
  ['In de zomer ___ naar Spanje.','gaan we','En verano vamos a España.',['we gaan']],
  ['___ in Delft.','Ik woon','Vivo en Delft.',['Woon ik'],'La frase empieza por el sujeto: sujeto + verbo.'],
  ['Om acht uur ___.','begint de les','A las ocho empieza la clase.',['de les begint']],
  ['Daarna ___ koffie.','drinken we','Después tomamos café.',['we drinken']],
  ['Nu ___ geen tijd.','heb ik','Ahora no tengo tiempo.',['ik heb']],
  ['Soms ___ met de fiets.','ga ik','A veces voy en bici.',['ik ga']],
  ['___ morgen naar de dokter.','Hij gaat','Mañana va al médico.',['Gaat hij'],'La frase empieza por el sujeto: sujeto + verbo.'],
  ['Op maandag ___ niet.','werkt ze','Los lunes no trabaja.',['ze werkt']],
  ['Gisteren ___ ziek.','was ik','Ayer estuve enfermo.',['ik was']],
  ['Hier ___ al drie jaar.','woon ik','Aquí vivo desde hace tres años.',['ik woon']],
  ['In Nederland ___ veel.','regent het','En Holanda llueve mucho.',['het regent']],
  ['___ elke dag Nederlands.','We leren','Aprendemos neerlandés todos los días.',['Leren we'],'La frase empieza por el sujeto: sujeto + verbo.']
 ]});

addLesson({id:'lugar1',n:'In u op: dónde está algo',
 rule:'In = dentro de un espacio, una ciudad o un país. Op = encima de una superficie, y en los sitios «de actividad»: op school, op kantoor, op het werk, op het station.',
 tab:[['en Delft','in Delft'],['en la cocina','in de keuken'],['en la mesa','op tafel'],['en el colegio','op school'],['en el trabajo','op het werk'],['en la calle','op straat']],
 ex:[['Ik woon in Delft.','Vivo en Delft.'],['Het boek ligt op tafel.','El libro está en la mesa.'],['Ik ben op kantoor.','Estoy en la oficina.']],
 trap:'El español lo resuelve casi todo con «en». Aquí hay que elegir: dentro (in) o encima y lugar de actividad (op). «In school» o «in het werk» delatan al extranjero.',
 opts:['in','op'],
 why:{'in':'Dentro de un espacio, una ciudad o un país → in.',op:'Encima de una superficie, o un sitio de actividad (school, kantoor, werk, station, straat) → op.'},
 items:[
  ['Ik woon ___ Delft.','in','Vivo en Delft.'],
  ['De sleutels liggen ___ tafel.','op','Las llaves están en la mesa.'],
  ['De melk staat ___ de koelkast.','in','La leche está en la nevera.'],
  ['Mijn dochter is ___ school.','op','Mi hija está en el colegio.'],
  ['Ik ben nog ___ kantoor.','op','Sigo en la oficina.'],
  ['We eten ___ de keuken.','in','Comemos en la cocina.'],
  ['Hij wacht ___ het station.','op','Espera en la estación.'],
  ['De kinderen spelen ___ straat.','op','Los niños juegan en la calle.'],
  ['Mijn ouders wonen ___ Spanje.','in','Mis padres viven en España.'],
  ['Het geld zit ___ mijn tas.','in','El dinero está en mi bolso.'],
  ['Er ligt een boek ___ de stoel.','op','Hay un libro en la silla.'],
  ['Ik zit ___ de trein.','in','Estoy en el tren.'],
  ['De kat slaapt ___ de bank.','op','El gato duerme en el sofá.'],
  ['Hij is ___ het werk.','op','Está en el trabajo.']
 ]});

addLesson({id:'tiempo',n:'Om, op, in: cuándo pasa algo',
 rule:'Om + la hora. Op + el día o la fecha. In + el mes, la estación o el año.',
 tab:[['a las ocho','om acht uur'],['el lunes','op maandag'],['el 5 de mayo','op 5 mei'],['en mayo','in mei'],['en verano','in de zomer'],['en 2024','in 2024']],
 ex:[['De les begint om negen uur.','La clase empieza a las nueve.'],['Op vrijdag werk ik thuis.','Los viernes trabajo en casa.'],['In juli ga ik naar Spanje.','En julio voy a España.']],
 trap:'En español los días llevan «el» (el lunes) y las horas, «a las». En neerlandés no hay artículo: op maandag, om acht uur. Si dudas, piensa en el tamaño: la hora es un punto (om), el día es una casilla (op), el mes es una caja (in).',
 opts:['om','op','in'],
 why:{om:'Una hora → om.',op:'Un día o una fecha → op.','in':'Un mes, una estación o un año → in.'},
 items:[
  ['De les begint ___ negen uur.','om','La clase empieza a las nueve.'],
  ['Ik heb ___ maandag een afspraak.','op','El lunes tengo una cita.'],
  ['Mijn verjaardag is ___ mei.','in','Mi cumpleaños es en mayo.'],
  ['Ik ben ___ 1994 geboren.','in','Nací en 1994.'],
  ['___ de zomer ga ik naar Spanje.','In','En verano voy a España.'],
  ['We eten ___ zeven uur.','om','Cenamos a las siete.'],
  ['___ vrijdag werk ik thuis.','Op','Los viernes trabajo en casa.'],
  ['De winkel sluit ___ zes uur.','om','La tienda cierra a las seis.'],
  ['Het feest is ___ 12 juli.','op','La fiesta es el 12 de julio.'],
  ['___ december is het koud.','In','En diciembre hace frío.'],
  ['Ik sta ___ half acht op.','om','Me levanto a las siete y media.'],
  ['___ zaterdag ga ik naar de markt.','Op','El sábado voy al mercado.'],
  ['___ de winter is het vroeg donker.','In','En invierno anochece pronto.'],
  ['De trein vertrekt ___ kwart over drie.','om','El tren sale a las tres y cuarto.']
 ]});

addLesson({id:'posesivos',n:'Mijn, jouw, zijn, haar: de quién es',
 rule:'El posesivo va delante del sustantivo y no cambia en plural: mijn boek, mijn boeken. Solo «nuestro» tiene dos formas: ons con palabras de het en singular y onze con todo lo demás.',
 tab:[['mi, mis','mijn'],['tu, tus','jouw'],['su (de él)','zijn'],['su (de ella)','haar'],['nuestro, nuestra','ons / onze'],['su (de ellos)','hun'],['su (de usted)','uw']],
 ex:[['Dat is mijn fiets.','Esa es mi bici.'],['Is dit jouw jas?','¿Es este tu abrigo?'],['Zij belt haar moeder.','Llama a su madre.']],
 trap:'En español «su» vale para todo. Aquí hay que decir de quién: zijn (de él), haar (de ella), hun (de ellos), uw (de usted). Y ojo: este zijn no es el verbo ser.',
 why:{mijn:'De mí → mijn.',jouw:'De ti → jouw.',zijn:'De él → zijn.',haar:'De ella → haar.',ons:'De nosotros, con palabra de het en singular → ons.',onze:'De nosotros, con palabra de de o con un plural → onze.',hun:'De ellos → hun.',uw:'De usted → uw.'},
 items:[
  ['Ik zoek ___ sleutels.','mijn','Busco mis llaves.',['jouw','zijn','haar']],
  ['Jan belt ___ moeder.','zijn','Jan llama a su madre (la de él).',['haar','hun','mijn']],
  ['Lotte pakt ___ fiets.','haar','Lotte coge su bici (la de ella).',['zijn','hun','jouw']],
  ['Is dit ___ jas?','jouw','¿Es este tu abrigo?',['mijn','zijn','uw']],
  ['Dit is ___ huis.','ons','Esta es nuestra casa.',['onze','hun','mijn']],
  ['Dat zijn ___ kinderen.','onze','Esos son nuestros hijos.',['ons','hun','jouw']],
  ['De buren wassen ___ auto.','hun','Los vecinos lavan su coche.',['zijn','haar','onze']],
  ['Waar is ___ telefoon?','mijn','¿Dónde está mi móvil?',['jouw','haar','ons']],
  ['___ fiets is kapot.','Onze','Nuestra bici está rota.',['Ons','Hun','Zijn']],
  ['Mijn zus en ___ man wonen in Utrecht.','haar','Mi hermana y su marido viven en Utrecht.',['zijn','hun','jouw']],
  ['Mijn broer en ___ vrouw komen morgen.','zijn','Mi hermano y su mujer vienen mañana.',['haar','hun','mijn']],
  ['___ land is klein.','Ons','Nuestro país es pequeño.',['Onze','Hun','Jouw']],
  ['Mag ik ___ paspoort zien, meneer?','uw','¿Puedo ver su pasaporte, señor?',['jouw','zijn','hun'],'A un desconocido se le habla de usted → uw.']
 ]});

addLesson({id:'modales',n:'Kunnen, moeten, willen, mogen',
 rule:'El verbo modal se conjuga y va en segundo lugar; el otro verbo va en infinitivo, al final de la frase y sin «te».',
 tab:[['puedo (soy capaz)','ik kan'],['puedo (tengo permiso)','ik mag'],['tengo que','ik moet'],['quiero','ik wil'],['¿puedo…?','mag ik…?'],['podemos','wij kunnen']],
 ex:[['Ik kan goed koken.','Sé cocinar bien.'],['Je moet hier wachten.','Tienes que esperar aquí.'],['Mag ik iets vragen?','¿Puedo preguntar algo?']],
 trap:'Dos trampas. «Poder» son dos verbos: kunnen (ser capaz) y mogen (tener permiso). Y el infinitivo se va al final: «Ik wil drinken koffie» no vale; es Ik wil koffie drinken.',
 short:'El modal va segundo; el infinitivo, al final.',
 items:[
  ['Ik ___ morgen niet komen. (kunnen)','kan','Mañana no puedo ir.',['kun','kunnen'],'ik y hij → kan, sin t.'],
  ['___ ik hier roken?','Mag','¿Puedo fumar aquí?',['Kan','Moet'],'Se pide permiso → mogen.'],
  ['Je ___ hier wachten.','moet','Tienes que esperar aquí.',['moeten','mag'],'Es una obligación → moeten; con je → moet.'],
  ['Wij ___ een huis kopen.','willen','Queremos comprar una casa.',['wil','wilt'],'Plural → el infinitivo: willen.'],
  ['Hij ___ goed zwemmen.','kan','Sabe nadar bien.',['kunt','mag'],'Ser capaz → kunnen; con hij → kan.'],
  ['Ik wil ___.','koffie drinken','Quiero tomar café.',['drinken koffie'],'El infinitivo va al final.'],
  ['Mijn zus ___ om acht uur beginnen.','moet','Mi hermana tiene que empezar a las ocho.',['moeten','mag'],'Es una obligación → moeten; con una sola persona → moet.'],
  ['___ je me helpen?','Kun','¿Puedes ayudarme?',['Mag','Moet'],'Se pregunta si alguien es capaz → kunnen.'],
  ['Je ___ hier niet parkeren.','mag','Aquí no se puede aparcar.',['moet','wil'],'Está prohibido → niet mogen.'],
  ['Ik ___ graag een koffie.','wil','Quisiera un café.',['wilt','willen'],'ik → wil.'],
  ['We moeten ___.','naar huis gaan','Tenemos que irnos a casa.',['gaan naar huis'],'El infinitivo va al final.'],
  ['De kinderen ___ buiten spelen.','mogen','Los niños pueden jugar fuera.',['mag','moet'],'Tienen permiso, y es plural → mogen.'],
  ['Ik kan ___.','je niet horen','No te oigo.',['niet horen je'],'El infinitivo va al final.']
 ]});

addLesson({id:'lugar2',n:'Naar, bij, uit: ir, estar con alguien, venir de',
 rule:'Naar = hacia un sitio (hay movimiento). Bij = con una persona, en su casa o en una empresa. Uit = de dónde viene o sale algo.',
 tab:[['Voy a Ámsterdam.','Ik ga naar Amsterdam.'],['Voy a casa.','Ik ga naar huis.'],['Estoy en casa de mi madre.','Ik ben bij mijn moeder.'],['Trabajo en Philips.','Ik werk bij Philips.'],['Soy de España.','Ik kom uit Spanje.']],
 ex:[['We gaan naar de markt.','Vamos al mercado.'],['Ik eet vanavond bij Lotte.','Esta noche ceno en casa de Lotte.']],
 trap:'«A» y «en» no tienen una sola traducción. Si te mueves hacia un destino, naar. Si estás con una persona o en su casa, bij: «Ik ben in mijn moeder» no existe. Y «estar en casa» es thuis, sin preposición.',
 opts:['naar','bij','uit','in'],
 why:{naar:'Movimiento hacia un destino → naar.',bij:'Con una persona, en su casa o en una empresa → bij.',uit:'Procedencia: de dónde viene o sale → uit.','in':'Dentro de un sitio, una ciudad o un país → in.'},
 items:[
  ['Ik ga morgen ___ Amsterdam.','naar','Mañana voy a Ámsterdam.'],
  ['Ik kom ___ Spanje.','uit','Soy de España.'],
  ['Ze werkt ___ Philips.','bij','Trabaja en Philips.'],
  ['Ik woon ___ Delft.','in','Vivo en Delft.'],
  ['Vanavond eet ik ___ mijn ouders.','bij','Esta noche ceno en casa de mis padres.'],
  ['We gaan ___ huis.','naar','Nos vamos a casa.'],
  ['Hij stapt ___ de bus.','uit','Se baja del autobús.'],
  ['De kinderen gaan ___ school.','naar','Los niños van al colegio.'],
  ['Ik ben ___ de dokter.','bij','Estoy en el médico.'],
  ['Zij komt ___ Italië.','uit','Es de Italia.'],
  ['Ik fiets ___ mijn werk.','naar','Voy en bici al trabajo.'],
  ['Mijn broer woont ___ Madrid.','in','Mi hermano vive en Madrid.'],
  ['Ik haal de melk ___ de koelkast.','uit','Saco la leche de la nevera.'],
  ['Kom je vanavond ___ mij eten?','bij','¿Vienes esta noche a cenar a mi casa?']
 ]});

addLesson({id:'demost',n:'Deze, dit, die, dat',gen:'demost',bank:[{sk:'demost'}],
 rule:'Cerca: deze con palabras de de y dit con palabras de het. Lejos: die con de y dat con het. En plural, siempre deze o die.',
 tab:[['este coche','deze auto'],['esta casa','dit huis'],['ese coche','die auto'],['esa casa','dat huis'],['estos libros, esos libros','deze boeken, die boeken']],
 ex:[['Deze fiets is van mij.','Esta bici es mía.'],['Dat huis is te koop.','Esa casa está en venta.']],
 trap:'El español elige por género (este, esta). El neerlandés elige por de o het: tienes que saber el artículo de la palabra. Y dat es también el «eso» suelto: Dat is goed.',
 opts:['Deze','Dit','Die','Dat'],
 why:{deze:'Cerca, y palabra de de (o plural) → deze.',dit:'Cerca, y palabra de het → dit.',die:'Lejos, y palabra de de (o plural) → die.',dat:'Lejos, y palabra de het → dat.'}});

addLesson({id:'adj_e',n:'El adjetivo: con -e o sin -e',gen:'adj_e',bank:[{sk:'adj_e'}],
 rule:'Delante de un sustantivo, el adjetivo lleva -e casi siempre. Solo va sin -e con palabras de het en singular y con een, geen o sin artículo. Detrás del verbo nunca lleva -e.',
 tab:[['la casa grande','het grote huis'],['una casa grande','een groot huis'],['el coche grande','de grote auto'],['un coche grande','een grote auto'],['casas grandes','grote huizen'],['La casa es grande.','Het huis is groot.']],
 ex:[['Ik heb een nieuwe fiets.','Tengo una bici nueva.'],['Dat is een mooi boek.','Es un libro bonito.']],
 trap:'En español el adjetivo va detrás y concuerda en género y número. Aquí va delante y solo hay dos formas. El fallo típico es poner la -e detrás del verbo: «Het huis is grote» no vale.',
 short:'Delante del sustantivo, con -e; salvo palabra de het en singular con een, geen o sin artículo.'});

addLesson({id:'pron',n:'Hem, haar, mij, jou: a quién',bank:[{sk:'pron'}],
 rule:'Detrás del verbo o de una preposición se usa la forma de objeto: mij, jou, hem, haar, ons, jullie, hen.',
 tab:[['me, a mí','mij'],['te, a ti','jou'],['lo, a él','hem'],['la, a ella','haar'],['nos','ons'],['os','jullie'],['los, a ellos','hen']],
 ex:[['Ik zie hem elke dag.','Lo veo todos los días.'],['Kun je mij helpen?','¿Puedes ayudarme?'],['Dit is voor jou.','Esto es para ti.']],
 trap:'En español el pronombre va delante del verbo («lo veo»). Aquí va detrás: Ik zie hem. Y no mezcles sujeto y objeto: hij (él) hace la acción; hem (lo) la recibe.',
 short:'Detrás del verbo o de una preposición, la forma de objeto: mij, jou, hem, haar, ons, jullie, hen.'});
