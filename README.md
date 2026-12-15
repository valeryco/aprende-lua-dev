# aprendelua.dev

Curso interactivo de Lua 5.5 en español, inspirado en aprendejavascript.dev.
9 módulos y 71 clases (capítulos y secciones del Manual de Referencia de Lua 5.5).

https://valeryco.github.io/aprende-lua-dev/

## Usar
Abre `index.html` en el navegador, o sirve la carpeta (`npx serve .` / `python3 -m http.server`).
No necesita instalar nada: el intérprete de Lua (Fengari) va incluido en `vendor/`.
Solo las fuentes (Inter y JetBrains Mono) vienen de Google Fonts; sin conexión se usan fuentes del sistema.

## Estructura
- `index.html` — inicio (hero interactivo + lista de módulos).
- `clase/<modulo>/<clase>/index.html` — una página por clase (generadas).
- `js/simple.js` — **explicación en palabras simples** de cada clase (nivel, idea en una frase, analogías, error común, glosario y, a veces, un ejemplo de código más didáctico). Edita aquí para cambiar lo que se lee primero.
- `js/ejercicios.js` — **quiz y reto de código** de cada clase. Están escritos solo con lo que dice “En palabras simples”, para que se puedan resolver sin abrir “Profundizar”.
- `js/data.js` — contenido técnico del manual (módulos, clases, código de ejemplo, quiz). Se muestra plegado en “Profundizar”.
- `build.mjs` — regenera las páginas y el índice del buscador: `node build.mjs`.
- `js/app.js`, `js/highlight.js`, `js/runner.js` — interactividad, resaltado y ejecución de Lua.
- `css/styles.css` — estilos (cambia `--accent` para el color; ámbar: `#fbbf24`).

## Notas técnicas
- Fengari implementa Lua 5.3. El runner adapta `<const>`, `<close>` y `global` de Lua 5.4/5.5 (se ignoran y se avisa en la consola)
  y simula `collectgarbage`. Los bucles infinitos se cortan a los 3 s.
- Fengari usa enteros de 32 bits (Lua 5.5 real usa 64): la consola avisa cuando el código toca ese límite.
- El progreso se guarda en `localStorage` (clave `aprendelua_55_full_v1`).
- Atajos: `Ctrl/⌘ + K` o `/` abre el buscador; `Ctrl/⌘ + Enter` ejecuta el código del editor.
