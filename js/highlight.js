/* Resaltado de sintaxis para Lua (sin dependencias). */
(function (root) {
  const KW = new Set('and break do else elseif end for function goto if in local not or repeat return then until while global'.split(' '));
  const CONST = new Set(['true', 'false', 'nil']);
  const BUILTIN = new Set(('print type pairs ipairs next select tostring tonumber setmetatable getmetatable rawget rawset rawequal rawlen ' +
    'assert error pcall xpcall require load dofile loadfile collectgarbage warn string table math io os coroutine utf8 debug package _G _ENV').split(' '));

  const RE = {
    longOpen: /\[(=*)\[/y,
    number: /0[xX][0-9a-fA-F]*\.?[0-9a-fA-F]*(?:[pP][+-]?\d+)?|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?/y,
    ident: /[A-Za-z_][A-Za-z0-9_]*/y,
  };

  function match(re, s, i) { re.lastIndex = i; return re.exec(s); }

  /** Devuelve [{type, text}] con type: com | str | num | kw | const | bi | fn | name | text */
  function tokenize(src) {
    const out = [];
    const n = src.length;
    let i = 0, buf = '';
    const flush = () => { if (buf) { out.push({ type: 'text', text: buf }); buf = ''; } };
    const add = (type, text) => { flush(); out.push({ type, text }); };

    while (i < n) {
      const ch = src[i];

      if (ch === '-' && src[i + 1] === '-') {
        const m = match(RE.longOpen, src, i + 2);
        if (m) {
          const close = ']' + m[1] + ']';
          let e = src.indexOf(close, i + 2 + m[0].length);
          e = e < 0 ? n : e + close.length;
          add('com', src.slice(i, e)); i = e; continue;
        }
        let e = src.indexOf('\n', i); if (e < 0) e = n;
        add('com', src.slice(i, e)); i = e; continue;
      }

      if (ch === '[') {
        const m = match(RE.longOpen, src, i);
        if (m) {
          const close = ']' + m[1] + ']';
          let e = src.indexOf(close, i + m[0].length);
          e = e < 0 ? n : e + close.length;
          add('str', src.slice(i, e)); i = e; continue;
        }
      }

      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < n && src[j] !== ch && src[j] !== '\n') { if (src[j] === '\\') j++; j++; }
        j = Math.min(j + 1, n);
        add('str', src.slice(i, j)); i = j; continue;
      }

      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] || ''))) {
        const m = match(RE.number, src, i);
        if (m && m[0].length) { add('num', m[0]); i += m[0].length; continue; }
      }

      if (/[A-Za-z_]/.test(ch)) {
        const m = match(RE.ident, src, i);
        const w = m[0];
        const prev = buf.replace(/\s+$/, '').slice(-1);
        const after = src.slice(i + w.length).match(/^\s*(.)/);
        let type = 'name';
        if (KW.has(w) && prev !== '.' && prev !== ':') type = 'kw';
        else if (CONST.has(w)) type = 'const';
        else if (BUILTIN.has(w) && prev !== '.' && prev !== ':') type = 'bi';
        else if (after && (after[1] === '(' || after[1] === '"' || after[1] === "'" || after[1] === '{')) type = 'fn';
        add(type, w); i += w.length; continue;
      }

      buf += ch; i++;
    }
    flush();
    return out;
  }

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function highlight(src) {
    return tokenize(src).map((t) => (t.type === 'text' || t.type === 'name') ? esc(t.text) : `<span class="tk-${t.type}">${esc(t.text)}</span>`).join('');
  }

  root.LuaHL = { tokenize, highlight, esc };
})(window);
