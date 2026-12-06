# Woorden

Neerlandés para hispanohablantes. App web instalable (funciona sin conexión).

**Abrirla:** https://carreragutierrezjavier-spec.github.io/woorden/

## Versión 7 (diciembre de 2026)

- **La ronda del día** tiene siempre la misma estructura (`planDaily` y `dailySteps` en `js/plan.js`):
  5 palabras nuevas + 5 de repaso · 3 verbos, 3 países, 3 expresiones y 3 palabras útiles (en cada grupo, 1 nuevo + 2 de repaso) ·
  la lección de gramática que toca (explicación y 5 preguntas) · unir parejas para acabar.
  Si se acumulan repasos, entran menos nuevas y más repaso (siempre suman 10). **La racha se mantiene con 2 rondas al día.**
- **Lo nuevo se presenta y se escribe**: sustantivos y adjetivos, dos veces (una mirando y otra de memoria); expresiones y palabras
  útiles, una. Luego se pregunta con opciones y de oído; los días siguientes, escrito. Un verbo o país nuevo se escribe con las formas
  delante y otra vez de memoria; si se falla, hay que escribirlo entero para seguir.
- **Dominado = escrito bien tres días distintos** (`it.tw`, `NEED_TW`). Vale para todo. Los primeros repasos van seguidos (1, 2 y 4 días).
- **De lo básico hacia arriba** (`js/content/zz-order.js`, `applyOrder` en `js/data-build.js`): los niveles 1 y 2 de palabras, y el orden de
  verbos, países, expresiones y palabras útiles, están puestos a mano; del nivel 3 al 9, por frecuencia de uso (`tools/make-tiers.py`).
  No se abre un nivel hasta acabar el anterior.
- **Gramática por lecciones** (`js/content/les-*.js`): 32 lecciones en orden fijo, cada una sobre un solo contraste, con la regla, una tabla
  español ↔ neerlandés y el error típico del hispanohablante. Las preguntas van de dos opciones (las que se confunden) a cuatro y a escritas;
  tras cada respuesta, el porqué. Se aprueba con 8 de las últimas 10; las aprobadas vuelven espaciadas en la ronda del día.
- **Practicar**: vocabulario por temas (3 nuevas + 7 de repaso, con el tema que toca arriba), verbos, países, expresiones, palabras útiles,
  «Mis fallos» y el camino de lecciones. **Blitz** está en la pantalla de inicio. **La prueba de la semana** sale los domingos.
- **Perfiles y liga**: cada jugador entra con nombre y código. El progreso se guarda en el móvil y en la nube
  (Supabase, tabla `woorden_players`, solo accesible por tres funciones: `woorden_join`, `woorden_save`, `woorden_league`). `js/net.js`.
- **Aspecto**: fondo blanco, siempre claro; el icono es la bandera de los Países Bajos.

## Añadir contenido
Todo el contenido nuevo va en `js/content/`, con las funciones de `js/content/_init.js`
(`addPrep`, `addGram`, `newGram`, `addPuz`, `addChat`, `addStory`, `addVocab`, `addVerbs`, `setPos`, `setCore`, `setOrder`, `addLesson`).
- Errores de los textos corregidos: `js/content/mios.js` (`addGram('mios',[…])`).
- Comprobar: `node tools/check-content.js [sección]`. Guía de calidad: `tools/BRIEF.md`.
- Antes de publicar: `python3 tools/build.py`. Junta todo `js/content/` en `js/contenido.js` (lo que carga la página; no se edita a mano) y sube la versión.

## Estructura
| Archivo | Qué es |
|---|---|
| `index.html`, `css/app.css` | La página y su aspecto |
| `js/data-*.js`, `js/content/*.js` | Contenido |
| `js/data-build.js` | Une el contenido: temas, grupos, orden por importancia y lecciones |
| `js/core.js` | Estado guardado, repaso espaciado, voz y sonido |
| `js/game.js` | Puntos, logros y avisos |
| `js/play.js` | Los tipos de ejercicio y el final de la ronda |
| `js/plan.js` | Qué sale en cada ronda |
| `js/net.js` | Perfil, copia en la nube y liga |
| `js/notes.js` | Apuntes: lecciones, preposiciones, tabla de verbos |
| `js/ui.js` | Las pantallas: Hoy, Practicar, Liga y el perfil |
| `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/` | Instalación y modo sin conexión |
