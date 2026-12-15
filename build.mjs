// Genera index.html, clase/<modulo>/<clase>/index.html y js/search-index.js a partir de js/data.js
// Uso: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MODULES = new Function(fs.readFileSync(path.join(dir, 'js/data.js'), 'utf8') + ';return COURSE_MODULES')();

const SIMPLE = new Function(fs.readFileSync(path.join(dir, 'js/simple.js'), 'utf8') + ';return SIMPLE')();
const EJ = new Function(fs.readFileSync(path.join(dir, 'js/ejercicios.js'), 'utf8') + ';return EJERCICIOS')();
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const stripNum = (t) => t.replace(/^[\d.]+\s*[–-]\s*/, '');
const SITE = 'Aprende Lua';
const DESC = 'Curso gratis de Lua 5.5 en español: 9 módulos y 71 clases con ejercicios interactivos que se ejecutan en el navegador, basado en el Manual de Referencia oficial.';

// --- Modelo ---
const lessons = [];
MODULES.forEach((m) => {
  m.slug = slugify(stripNum(m.title));
  m.name = stripNum(m.title);
  const used = new Set();
  m.lessons.forEach((l) => {
    let s = slugify(stripNum(l.title));
    if (!l.id.includes('.') && m.lessons.length > 1) s = 'vision-general';
    if (used.has(s)) s += '-' + l.id.replace(/\./g, '-');
    used.add(s);
    l.slug = s; l.mod = m;
    const sm = SIMPLE[l.id];
    if (!sm) throw new Error('Falta explicación simple para ' + l.id);
    l.simple = sm; l.level = sm.nivel;
    if (sm.code) l.code = sm.code;
    const ej = EJ[l.id];
    if (!ej) throw new Error('Falta ejercicio para ' + l.id);
    const pos = (lessons.length * 3 + 1) % 4;          // reparte la posición de la respuesta correcta
    const options = [...ej.mal]; options.splice(pos, 0, ej.ok);
    l.quiz = { question: ej.q, options, correctIndex: pos, explanation: ej.e };
    l.reto = ej.reto;
    l.tech = l.summary; l.summary = strip(sm.frase);
    l.url = `clase/${m.slug}/${s}/index.html`;
    l.name = stripNum(l.title);
    l.depth = l.id.includes('.') ? l.id.split('.').length - 2 : 0;
    l.manual = `https://www.lua.org/manual/5.5/manual.html#${l.id}`;
    lessons.push(l);
  });
});
const TOTAL = lessons.length;

// --- Contenido ---
function cleanContent(html) {
  return html
    .replace(/<pre class="[^"]*">([\s\S]*?)<\/pre>/g, (_, inner) =>
      `<pre class="code-block">${inner.replace(/&(?!amp;|lt;|gt;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`)
    .replace(/<ol class="[^"]*">/g, '<ol>');
}

// --- Plantillas ---
const head = (title, desc, root) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#09090b">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}css/styles.css">
</head>`;

const header = (root, withMenu) => `
<a class="skip" href="#main">Saltar al contenido principal</a>
<div class="read-progress"><i></i></div>
<header class="site-header"><div class="inner">
  ${withMenu ? '<button class="menu-btn" id="menuBtn" aria-label="Abrir índice de clases" aria-expanded="false">☰ Índice</button>' : ''}
  <a class="brand" href="${root}index.html"><span class="brand-mark" aria-hidden="true"></span><span>Aprende <b>Lua</b></span></a>
  <button class="search-btn" data-open-search aria-label="Buscar clases"><span>Buscar clases...</span><kbd>⌘K</kbd></button>
  <a class="hdr-link" href="https://www.lua.org/manual/5.5/manual.html" target="_blank" rel="noopener">Manual oficial ↗</a>
</div></header>`;

const searchModal = `
<div class="modal" id="searchModal" role="dialog" aria-modal="true" aria-label="Buscar clases">
  <div class="palette">
    <input type="search" placeholder="Buscar clases y submódulos (${TOTAL} temas)..." aria-label="Buscar">
    <ul role="listbox"></ul>
  </div>
</div>`;

const footer = `
<footer class="site-footer">
  Hecho con ♥ para aprender Lua · Contenido basado en el
  <a href="https://www.lua.org/manual/5.5/manual.html" target="_blank" rel="noopener">Manual de Referencia de Lua 5.5</a>.
  Inspirado en <a href="https://www.aprendejavascript.dev/" target="_blank" rel="noopener">aprendejavascript.dev</a>.
</footer>`;

const scripts = (root) => `
<script src="${root}vendor/fengari-web.js"></script>
<script src="${root}js/highlight.js"></script>
<script src="${root}js/runner.js"></script>
<script src="${root}js/search-index.js"></script>
<script src="${root}js/app.js"></script>`;

const tick = '<span class="tick" aria-hidden="true">✓</span>';

// --- Home ---
function homePage() {
  const root = './';
  const heroCode = `-- Esto es Lua: cambia el texto
-- azul y mira el título.
local como = 'desde cero'

titulo("Aprende Lua " .. como .. ".")`;
  const mods = MODULES.map((m) => `
    <li class="module" id="modulo-${m.number}" data-module data-ids="${m.lessons.map((l) => l.id).join(',')}">
      <div class="module-head"><span class="module-num">${m.number}</span><h2>${esc(m.name)}</h2><span class="module-badge">0/${m.lessons.length}</span></div>
      <p class="desc">${esc(m.subtitle)}</p>
      <ul class="lessons">
        ${m.lessons.map((l) => `<li class="d${l.depth}" data-lesson="${l.id}"><a href="${l.url}">${tick}<span class="sec">${l.number}</span><span class="ttl">${esc(l.name)}</span><span class="lvl lvl-${l.level[0]}">${l.level}</span><span class="dur">${esc(l.duration)}</span></a></li>`).join('\n        ')}
      </ul>
    </li>`).join('\n');
  return `${head(`${SITE} desde cero | Curso gratis de Lua 5.5`, DESC, root)}
<body data-root="${root}" data-total="${TOTAL}">
${header(root, false)}
<main id="main" class="wrap">
  <section class="hero">
    <h1 id="heroTitle">Aprende <span class="hl">Lua</span> desde cero.</h1>
    <div id="heroEditor"><textarea aria-label="Editor de código Lua">${esc(heroCode)}</textarea></div>
    <p class="sub">Curso gratis con ${TOTAL} clases y ejercicios interactivos. Todo el código se ejecuta en tu navegador con Lua real.</p>
    <div class="cta"><a class="btn primary" href="${lessons[0].url}">Empezar el curso</a><button class="btn" data-open-search>Buscar una clase</button></div>
    <div class="progress-line"><div class="bar"><i id="courseBar"></i></div><span id="courseTxt"></span><button class="hdr-link" id="resetBtn">Reiniciar</button></div>
  </section>
  <ol class="modules">${mods}
    <li class="coming">Próximamente, más clases</li>
  </ol>
</main>
${footer}
${searchModal}
${scripts(root)}
</body>
</html>
`;
}

// --- Clase ---
function lessonPage(l, i) {
  const root = '../../../';
  const prev = lessons[i - 1], next = lessons[i + 1];
  const q = l.quiz;
  const side = MODULES.map((m) => `
    <details${m === l.mod ? ' open' : ''}><summary><span class="n">${m.number}</span>${esc(m.name)}</summary>
      <ul>${m.lessons.map((x) => `<li class="d${x.depth}" data-lesson="${x.id}"><a href="${root}${x.url}"${x === l ? ' aria-current="page"' : ''}>${tick}<span class="sec">${x.number}</span>${esc(x.name)}</a></li>`).join('')}</ul>
    </details>`).join('');
  const letters = 'ABCDEFG';
  return `${head(`${l.number} ${l.name} | ${SITE}`, l.summary, root)}
<body data-root="${root}" data-total="${TOTAL}">
${header(root, true)}
<div class="lesson-layout">
  <aside class="sidebar" id="sidebar" aria-label="Índice del curso">${side}</aside>
  <main id="main" class="lesson">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${root}index.html">Inicio</a><span>/</span><a href="${root}index.html#modulo-${l.mod.number}">${l.mod.number} ${esc(l.mod.name)}</a></nav>
    <p class="eyebrow">Sección ${l.number} · ${esc(l.duration)} · <span class="lvl lvl-${l.level[0]}">${l.level}</span></p>
    <h1>${esc(l.name)}</h1>
    <a class="manual-link" href="${l.manual}" target="_blank" rel="noopener">Ver en el manual oficial ↗</a>

    <section class="simple" aria-labelledby="simple-h">
      <p class="simple-tag" id="simple-h">💡 En palabras simples</p>
      <p class="simple-lead">${l.simple.frase}</p>
      ${l.simple.texto.map((t) => `<p>${t}</p>`).join('\n      ')}
      ${l.simple.tip ? `<div class="tip"><strong>Ojo:</strong> ${l.simple.tip}</div>` : ''}
      ${l.simple.words && l.simple.words.length ? `<dl class="words">${l.simple.words.map(([w, d]) => `<div><dt>${w}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}
    </section>

    <details class="deep">
      <summary>Profundizar: explicación técnica del manual</summary>
      <p class="lead">${esc(l.tech)}</p>
      <div class="prose">${cleanContent(l.content)}</div>
    </details>

    <section class="try-block" aria-labelledby="try-h">
      <h2 class="block-title" id="try-h">Pruébalo tú mismo <small>Ctrl/⌘ + Enter para ejecutar</small></h2>
      <div class="reto"><strong>🎯 Tu turno:</strong> ${l.reto}</div>
      <div data-try><textarea aria-label="Editor de código Lua">${esc(l.code)}</textarea></div>
      <div class="toolbar">
        <button class="btn primary" data-run>▶ Ejecutar</button>
        <button class="btn" data-reset>Restablecer</button>
        <button class="btn" data-clear>Limpiar consola</button>
      </div>
      <div class="console"><div class="bar"><span>Consola</span><span class="ms"></span></div><pre aria-live="polite"></pre></div>
    </section>

    <section aria-labelledby="quiz-h">
      <h2 class="block-title" id="quiz-h">Comprueba lo aprendido <small>sale de “En palabras simples”</small></h2>
      <div class="quiz" data-correct="${q.correctIndex}" data-explanation="${esc(q.explanation)}">
        <p class="q">${q.question}</p>
        <div class="opts">${q.options.map((o, k) => `<button class="opt" data-i="${k}"><span class="k">${letters[k]}</span><span>${o}</span></button>`).join('')}</div>
        <p class="explain" hidden></p>
      </div>
    </section>

    <div class="complete-row"><button class="btn" id="completeBtn" data-id="${l.id}">Marcar como completada</button></div>

    <nav class="pager" aria-label="Navegación entre clases">
      ${prev ? `<a class="prev" href="${root}${prev.url}"><small>← Anterior</small><span>${prev.number} ${esc(prev.name)}</span></a>` : '<span></span>'}
      ${next ? `<a class="next" href="${root}${next.url}"><small>Siguiente →</small><span>${next.number} ${esc(next.name)}</span></a>` : ''}
    </nav>
  </main>
</div>
${footer}
${searchModal}
${scripts(root)}
</body>
</html>
`;
}

// --- Escritura ---
const write = (rel, content) => { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); };
fs.rmSync(path.join(dir, 'clase'), { recursive: true, force: true });
write('index.html', homePage());
lessons.forEach((l, i) => write(l.url, lessonPage(l, i)));
write('js/search-index.js', 'window.SEARCH_INDEX = ' + JSON.stringify(lessons.map((l) => ({ id: l.number, t: l.name, m: `${l.mod.number} ${l.mod.name}`, s: l.summary, u: l.url }))) + ';\n');
console.log(`OK: ${MODULES.length} módulos, ${lessons.length} clases generadas.`);
