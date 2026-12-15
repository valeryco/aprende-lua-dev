/* Ejecuta código Lua en el navegador con Fengari (una implementación de Lua 5.3 en JavaScript). */
(function (root) {
  const MAX_MS = 3000;

  /** Adapta atributos y palabras de Lua 5.4/5.5 que Fengari (5.3) no entiende. */
  function preprocess(code) {
    const notes = [];
    let removedClose = false, removedConst = false, removedGlobal = false;
    const parts = root.LuaHL.tokenize(code);
    let out = '', seg = '';
    const flushSeg = () => {
      if (!seg) return;
      let s = seg;
      s = s.replace(/<\s*close\s*>/g, () => { removedClose = true; return ''; });
      s = s.replace(/<\s*const\s*>/g, () => { removedConst = true; return ''; });
      s = s.replace(/(^|[\n;])([ \t]*)global[ \t]+function\b/g, (_, a, b) => { removedGlobal = true; return `${a}${b}function`; });
      s = s.replace(/(^|[\n;])([ \t]*)global[ \t]*\*[ \t]*/g, (_, a, b) => { removedGlobal = true; return `${a}${b}`; });
      s = s.replace(/(^|[\n;])([ \t]*)global[ \t]+(?=[A-Za-z_])/g, (_, a, b) => { removedGlobal = true; return `${a}${b}`; });
      out += s; seg = '';
    };
    for (const t of parts) {
      // Los tokens de tipo kw "global" también forman parte del segmento de código
      if (t.type === 'com' || t.type === 'str') { flushSeg(); out += t.text; }
      else seg += t.text;
    }
    flushSeg();
    if (removedClose) notes.push('Fengari ejecuta Lua 5.3: el atributo <close> se ignora, así que __close no se llama solo en este navegador.');
    if (removedConst) notes.push('El atributo <const> se ignora en este navegador (Lua 5.5 sí impediría reasignar la variable).');
    if (removedGlobal) notes.push('La declaración "global" de Lua 5.5 se ha traducido a una asignación global normal.');
    if (/maxinteger|mininteger|0x7fffffff|<<\s*(3[1-9]|[4-6]\d)/i.test(code)) notes.push('Este navegador usa enteros de 32 bits. En Lua 5.5 real los enteros son de 64 bits (math.maxinteger = 9223372036854775807).');
    return { code: out, notes };
  }

  /**
   * run(code, { globals }) -> { out, error, notes, ms }
   * globals: { nombre: (...argsComoTexto) => void } funciones JS expuestas a Lua.
   */
  function run(source, opts) {
    opts = opts || {};
    const fg = root.fengari;
    if (!fg) return { out: '', error: 'No se pudo cargar el intérprete de Lua (vendor/fengari-web.js).', notes: [], ms: 0 };
    const { lua, lauxlib, lualib, to_luastring, to_jsstring } = fg;

    const pre = preprocess(source);
    let out = '';
    const L = lauxlib.luaL_newstate();
    lualib.luaL_openlibs(L);

    const toText = (L, i) => { const s = to_jsstring(lauxlib.luaL_tolstring(L, i)); lua.lua_pop(L, 1); return s; };
    const defineGlobal = (name, fn) => { lua.lua_pushcfunction(L, fn); lua.lua_setglobal(L, to_luastring(name)); };
    const defineField = (table, name, fn) => {
      lua.lua_getglobal(L, to_luastring(table));
      if (lua.lua_type(L, -1) !== lua.LUA_TTABLE) { // fengari-web no incluye io/os completos
        lua.lua_pop(L, 1); lua.lua_newtable(L); lua.lua_pushvalue(L, -1); lua.lua_setglobal(L, to_luastring(table));
      }
      lua.lua_pushcfunction(L, fn);
      lua.lua_setfield(L, -2, to_luastring(name));
      lua.lua_pop(L, 1);
    };

    defineGlobal('print', (L) => {
      const n = lua.lua_gettop(L), a = [];
      for (let i = 1; i <= n; i++) a.push(toText(L, i));
      out += a.join('\t') + '\n';
      return 0;
    });
    defineField('io', 'write', (L) => {
      const n = lua.lua_gettop(L);
      for (let i = 1; i <= n; i++) out += toText(L, i);
      return 0;
    });
    defineField('io', 'read', (L) => { lua.lua_pushnil(L); return 1; });
    defineField('os', 'exit', (L) => lauxlib.luaL_error(L, to_luastring('os.exit() no está disponible en el navegador')));
    defineGlobal('warn', (L) => { out += '[aviso] ' + toText(L, 1) + '\n'; return 0; });

    // collectgarbage simulado (Fengari usa el GC de JavaScript)
    let gcMode = 'incremental', gcRunning = true;
    defineGlobal('collectgarbage', (L) => {
      const opt = lua.lua_isnoneornil(L, 1) ? 'collect' : to_jsstring(lauxlib.luaL_checkstring(L, 1));
      switch (opt) {
        case 'count': lua.lua_pushnumber(L, 32.5 + out.length / 1024); return 1;
        case 'collect': case 'stop': case 'restart': case 'setpause': case 'setstepmul':
          if (opt === 'stop') gcRunning = false; if (opt === 'restart') gcRunning = true;
          lua.lua_pushinteger(L, 0); return 1;
        case 'step': lua.lua_pushboolean(L, 1); return 1;
        case 'isrunning': lua.lua_pushboolean(L, gcRunning ? 1 : 0); return 1;
        case 'incremental': case 'generational': {
          lua.lua_pushstring(L, to_luastring(gcMode)); gcMode = opt; return 1;
        }
        default: return lauxlib.luaL_error(L, to_luastring("bad argument #1 to 'collectgarbage' (invalid option '" + opt + "')"));
      }
    });

    for (const [name, fn] of Object.entries(opts.globals || {})) {
      defineGlobal(name, (L) => {
        const n = lua.lua_gettop(L), a = [];
        for (let i = 1; i <= n; i++) a.push(toText(L, i));
        fn(...a);
        return 0;
      });
    }

    const started = Date.now();
    lua.lua_sethook(L, (L) => {
      if (Date.now() - started > MAX_MS) lauxlib.luaL_error(L, to_luastring('tiempo de ejecución excedido (3 s): ¿bucle infinito?'));
    }, lua.LUA_MASKCOUNT, 10000);

    let error = null;
    try {
      const bytes = to_luastring(pre.code);
      let status = lauxlib.luaL_loadbuffer(L, bytes, bytes.length, to_luastring('=main'));
      if (status === lua.LUA_OK) status = lua.lua_pcall(L, 0, 0, 0);
      if (status !== lua.LUA_OK) error = to_jsstring(lua.lua_tostring(L, -1));
    } catch (e) {
      error = String(e && e.message || e);
    }
    return { out, error, notes: pre.notes, ms: Date.now() - started };
  }

  root.LuaRunner = { run, preprocess };
})(window);
