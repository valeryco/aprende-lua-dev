/* aprendelua.dev — interactividad: progreso, editores, consola Lua, quiz y buscador. */
(function () {
  const KEY = 'aprendelua_55_full_v1';
  const root = document.body.dataset.root || './';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Progreso (localStorage) ---------- */
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* modo privado */ } };
  let done = load();
  const TOTAL = parseInt(document.body.dataset.total || '0', 10);

  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function paintProgress() {
    $$('[data-lesson]').forEach((el) => el.classList.toggle('is-done', done.includes(el.dataset.lesson)));
    $$('[data-module]').forEach((m) => {
      const ids = m.dataset.ids.split(',');
      const n = ids.filter((id) => done.includes(id)).length;
      const badge = $('.module-badge', m);
      if (badge) { badge.textContent = n === ids.length ? '✓ Módulo completado' : `${n}/${ids.length}`; badge.classList.toggle('on', n === ids.length); }
    });
    const bar = $('#courseBar'), txt = $('#courseTxt');
    if (bar && TOTAL) { bar.style.width = (done.length / TOTAL * 100) + '%'; }
    if (txt && TOTAL) { txt.textContent = `${done.length} de ${TOTAL} clases completadas`; }
    const btn = $('#completeBtn');
    if (btn) {
      const on = done.includes(btn.dataset.id);
      btn.classList.toggle('done', on);
      btn.textContent = on ? '✓ Clase completada' : 'Marcar como completada';
    }
  }

  const completeBtn = $('#completeBtn');
  if (completeBtn) completeBtn.addEventListener('click', () => {
    const id = completeBtn.dataset.id;
    done = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    save(done); paintProgress();
    toast(done.includes(id) ? '✓ Clase completada' : 'Clase desmarcada');
  });
  const resetBtn = $('#resetBtn');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    if (!confirm('¿Borrar todo tu progreso?')) return;
    done = []; save(done); paintProgress(); toast('Progreso reiniciado');
  });

  /* ---------- Editor con resaltado ---------- */
  function makeEditor(host, opts) {
    opts = opts || {};
    const ta = host.querySelector('textarea');
    const initial = ta.value;
    host.classList.add('editor');
    const gutter = document.createElement('div'); gutter.className = 'gutter'; gutter.setAttribute('aria-hidden', 'true');
    const stack = document.createElement('div'); stack.className = 'stack';
    const pre = document.createElement('pre'); pre.className = 'hl'; pre.setAttribute('aria-hidden', 'true');
    const code = document.createElement('code'); pre.appendChild(code);
    ta.parentNode.insertBefore(gutter, ta); ta.parentNode.insertBefore(stack, ta);
    stack.append(pre, ta);
    ta.setAttribute('wrap', 'off'); ta.spellcheck = false; ta.autocapitalize = 'off'; ta.setAttribute('autocomplete', 'off');

    const minLines = opts.minLines || 4;
    function sync() {
      const v = ta.value;
      code.innerHTML = window.LuaHL.highlight(v) + '\n';
      const lines = v.split('\n').length;
      gutter.textContent = Array.from({ length: Math.max(lines, minLines) }, (_, i) => i + 1).join('\n');
      ta.style.height = (Math.max(lines, minLines) * 22 + 28 + 10) + 'px';
      pre.scrollLeft = ta.scrollLeft;
    }
    ta.addEventListener('input', () => { sync(); if (opts.onInput) opts.onInput(ta.value); });
    ta.addEventListener('scroll', () => { pre.scrollLeft = ta.scrollLeft; });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = ta.selectionStart, en = ta.selectionEnd;
        ta.setRangeText('  ', s, en, 'end'); ta.dispatchEvent(new Event('input'));
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault(); if (opts.onRun) opts.onRun(ta.value);
      }
    });
    sync();
    return { get value() { return ta.value; }, set value(v) { ta.value = v; sync(); }, reset() { ta.value = initial; sync(); if (opts.onInput) opts.onInput(ta.value); }, ta };
  }

  /* ---------- Consola ---------- */
  function renderConsole(el, res) {
    const esc = window.LuaHL.esc;
    let html = '';
    if (res.out) html += esc(res.out.replace(/\n$/, ''));
    if (res.error) html += (html ? '\n' : '') + `<span class="err">${esc(res.error)}</span>`;
    if (!res.out && !res.error) html = '<span class="empty">(sin salida)</span>';
    (res.notes || []).forEach((n) => { html += `\n<span class="note">-- ${esc(n)}</span>`; });
    el.innerHTML = html;
  }

  /* ---------- Hero (inicio) ---------- */
  const heroHost = $('#heroEditor');
  if (heroHost) {
    const h1 = $('#heroTitle');
    const setTitle = (s) => {
      h1.textContent = '';
      const parts = s.split(/(Lua)/);
      parts.forEach((p) => { if (p === 'Lua') { const sp = document.createElement('span'); sp.className = 'hl'; sp.textContent = p; h1.appendChild(sp); } else h1.appendChild(document.createTextNode(p)); });
    };
    let timer;
    const exec = (code) => {
      let last = null;
      const r = window.LuaRunner.run(code, { globals: { titulo: (s) => { last = s; } } });
      if (last !== null) setTitle(last);
      else if (r.error) h1.dataset.err = '1';
    };
    makeEditor(heroHost, { minLines: 6, onInput: (v) => { clearTimeout(timer); timer = setTimeout(() => exec(v), 120); } });
    exec(heroHost.querySelector('textarea').value);
  }

  /* ---------- Editores de clase ---------- */
  $$('[data-try]').forEach((host) => {
    const consoleEl = $('pre', host.closest('.try-block').querySelector('.console'));
    const meta = host.closest('.try-block').querySelector('.ms');
    const run = (code) => {
      const r = window.LuaRunner.run(code);
      renderConsole(consoleEl, r);
      if (meta) meta.textContent = `${r.ms} ms`;
    };
    const ed = makeEditor(host, { minLines: 5, onRun: run });
    const block = host.closest('.try-block');
    $('[data-run]', block).addEventListener('click', () => run(ed.value));
    $('[data-reset]', block).addEventListener('click', () => { ed.reset(); run(ed.value); });
    $('[data-clear]', block).addEventListener('click', () => { consoleEl.innerHTML = '<span class="empty">(consola limpia)</span>'; });
    run(ed.value);
  });

  // Bloques <pre class="code-block"> dentro del contenido
  $$('pre.code-block').forEach((pre) => { const src = pre.textContent; pre.innerHTML = '<code>' + window.LuaHL.highlight(src) + '</code>'; });

  /* ---------- Quiz ---------- */
  $$('.quiz').forEach((q) => {
    const correct = parseInt(q.dataset.correct, 10);
    const exp = $('.explain', q);
    $$('.opt', q).forEach((btn) => btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.i, 10);
      $$('.opt', q).forEach((b) => b.classList.remove('ok', 'bad'));
      btn.classList.add(i === correct ? 'ok' : 'bad');
      if (i === correct) {
        exp.hidden = false; exp.innerHTML = q.dataset.explanation;
        $$('.opt', q).forEach((b) => { if (parseInt(b.dataset.i, 10) === correct) b.classList.add('ok'); });
      } else { exp.hidden = false; exp.textContent = 'No es esa. Vuelve a leer la clase e inténtalo de nuevo.'; }
    }));
  });

  /* ---------- Menú lateral móvil ---------- */
  const menuBtn = $('#menuBtn'), sidebar = $('#sidebar');
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => { const o = sidebar.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
    sidebar.addEventListener('click', (e) => { if (e.target.closest('a')) sidebar.classList.remove('open'); });
    const cur = $('[aria-current="page"]', sidebar);
    if (cur) cur.scrollIntoView({ block: 'center' });
  }

  /* ---------- Barra de lectura ---------- */
  const rp = $('.read-progress i');
  if (rp) addEventListener('scroll', () => {
    const h = document.documentElement; const max = h.scrollHeight - h.clientHeight;
    rp.style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + '%';
  }, { passive: true });

  /* ---------- Buscador (⌘K / Ctrl+K / "/") ---------- */
  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const modal = $('#searchModal');
  if (modal) {
    const input = $('input', modal), list = $('ul', modal);
    let items = [], sel = 0;
    const idx = window.SEARCH_INDEX || [];
    function render() {
      const terms = norm(input.value).split(/\s+/).filter(Boolean);
      items = idx.filter((x) => { const h = norm(x.id + ' ' + x.t + ' ' + x.m + ' ' + x.s); return terms.every((t) => h.includes(t)); }).slice(0, 30);
      sel = 0;
      list.innerHTML = items.length ? items.map((x, i) =>
        `<li><a href="${root}${x.u}" role="option" aria-selected="${i === 0}"><span class="t"><i>${x.id}</i>${window.LuaHL.esc(x.t)}</span><span class="m">${window.LuaHL.esc(x.m)}</span></a></li>`).join('')
        : '<li class="none">Sin resultados</li>';
    }
    function mark() { $$('a', list).forEach((a, i) => { a.setAttribute('aria-selected', i === sel); if (i === sel) a.scrollIntoView({ block: 'nearest' }); }); }
    function open() { modal.classList.add('open'); input.value = ''; render(); input.focus(); }
    function close() { modal.classList.remove('open'); }
    $$('[data-open-search]').forEach((b) => b.addEventListener('click', open));
    modal.addEventListener('mousedown', (e) => { if (e.target === modal) close(); });
    input.addEventListener('input', render);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, items.length - 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); }
      else if (e.key === 'Enter' && items[sel]) { location.href = root + items[sel].u; }
      else if (e.key === 'Escape') close();
    });
    addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); modal.classList.contains('open') ? close() : open(); }
      else if (e.key === '/' && !typing) { e.preventDefault(); open(); }
      else if (e.key === 'Escape') close();
    });
  }

  paintProgress();
})();
