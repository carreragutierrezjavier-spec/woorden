# Woorden

## Versión 6 (diciembre de 2026)

- **Perfiles y liga**: cada jugador entra con nombre y código. El progreso se guarda en el móvil y en la nube
  (Supabase, tabla `woorden_players`, solo accesible por tres funciones: `woorden_join`, `woorden_save`, `woorden_league`).
  La liga es semanal (lunes a domingo) y se calcula con los puntos de cada día. `js/net.js`.
- **Escalera de cada palabra** (`wlevel`): se presenta → se elige entre cuatro → se reconoce (de oído o leyendo) → se escribe.
  Cada acierto sube un peldaño y cada fallo baja uno; con dos fallos seguidos, o semanas sin verla, se vuelve a presentar.
  **Dominada** = repasos ya espaciados y escrita bien dos días distintos (`it.tw`).
- **Importancia**: `tools/make-tiers.py` clasifica cada palabra de 1 (imprescindible) a 7 (muy concreta) por frecuencia de uso
  real; las nuevas salen en ese orden, como mucho 3 por ronda y unas 12–20 al día.
- **Gramática**: casi siempre cuatro opciones; el hueco solo se escribe a veces cuando la regla ya está dominada.
  Si una regla va mal, antes de preguntarla se repasa la teoría. Frases completas (`write`) y prueba semanal (`test`), en Practicar.
- **La corrección no salta sola**, salvo al escribir bien algo que no trae regla, y en el Blitz.
- **Apuntes** (`js/notes.js`): una ficha por regla con ejemplos, tabla de verbos, expresiones y diccionario.
- Fuera: cofres, ruleta, tienda, azulejos y misiones.


Neerlandés para hispanohablantes. App web instalable (funciona sin conexión).

**Abrirla:** https://carreragutierrezjavier-spec.github.io/woorden/

- **Rondas cortas** (8, 12 o 16 preguntas): repasos, palabras nuevas al azar de todos los temas, gramática y oído.
- **Palabras nuevas**: primero se presentan (significado, ejemplo, audio) y unos pasos después se preguntan.
  Lo que ya ha salido hoy no vuelve, salvo lo fallado (hasta tres veces). «Al azar» es el modo prueba: lo que no has visto se pregunta directamente.
- **Repaso espaciado** con intervalos propios de cada palabra: lo fácil se espacia rápido, lo difícil vuelve antes.
- **Vocabulario**: los sustantivos en 9 grupos grandes (arriba, lo menos hecho); verbos, adjetivos, palabras útiles y expresiones, cada uno en un bloque.
- **Gramática en 5 bloques** (preposiciones; verbos; artículos, plurales y adjetivos; conectores y negación; orden de la frase).
  Cada bloque mezcla sus reglas y da más peso a las que fallas. Una regla nueva se explica antes de la primera pregunta,
  y al fallar se muestra la regla (en preposiciones, para qué se usa la correcta). En verbos: las formas, hebben/zijn con botones
  y preguntas rápidas; un verbo nuevo se presenta antes de preguntarlo. Una regla está dominada con 9 de cada 10 en las últimas 20.
- **Guía**: en Hoy y en Practicar, qué toca (tus errores, lo que llevas días sin tocar, lo que no has empezado).
- **Escuchar**: frases para ordenar de oído, frases para entender, dictado, números y horas, pares de sonidos.
- **Conversación**: charla con Lotte y la historia de Mateo (un capítulo nuevo cada día que se cumple el objetivo).
- Cofres, ruleta, misiones, logros, azulejos con refranes y estadísticas.

El progreso se guarda solo en el dispositivo (Yo › Ajustes › Copia de seguridad).

## Añadir contenido
Todo el contenido nuevo va en `js/content/`, con las funciones de `js/content/_init.js`
(`addPrep`, `addGram`, `newGram`, `addPuz`, `addChat`, `addStory`, `addVocab`, `addVerbs`, `setPos`).
- Errores de los textos corregidos: `js/content/mios.js` (`addGram('mios',[…])`).
- Comprobar: `node tools/check-content.js [sección]`. Guía de calidad: `tools/BRIEF.md`.
- Antes de publicar: `python3 tools/build.py`. Junta todo `js/content/` en `js/contenido.js` (lo que carga la página; no se edita a mano) y sube la versión.

## Estructura
| Archivo | Qué es |
|---|---|
| `index.html`, `css/app.css` | La página y su aspecto |
| `js/data-*.js`, `js/content/*.js` | Contenido |
| `js/data-build.js` | Une el contenido: temas, grupos, destrezas y ejercicios generados |
| `js/core.js` | Estado guardado, repaso espaciado, voz y sonido |
| `js/game.js` | XP, stroopwafels, misiones, logros, cofres, ruleta, tienda |
| `js/play.js` | Los tipos de ejercicio y el final de la ronda |
| `js/plan.js` | Qué sale en cada ronda |
| `js/story.js` | La historia por capítulos |
| `js/ui.js` | Las pantallas: Hoy, Practicar, Diccionario, Yo |
| `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/` | Instalación y modo sin conexión |
