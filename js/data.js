/* Contenido del curso: 9 módulos y 71 clases (capítulos y secciones del Manual de Lua 5.5). */
const COURSE_MODULES = [
  {
    id: 'mod-1',
    number: '01',
    title: '1 – Introduction',
    subtitle: 'Filosofía embebida, arquitectura de registros y orígenes en PUC-Rio.',
    accentColor: 'border-sky-400',
    badge: { icon: '🌙', name: 'Pionero de Lua 5.5', desc: 'Completaste la introducción oficial al ecosistema Lua.' },
    lessons: [
      {
        id: '1',
        number: '1',
        title: '1 – Introduction',
        duration: '6 min',
        summary: 'Qué es Lua 5.5, su diseño como lenguaje embebible en Clean C, máquina virtual basada en registros y gestión automática de memoria.',
        code: `-- Lua 5.5: ligero, rápido y multiparadigma
local lenguaje = "Lua 5.5"
local laboratorio = "PUC-Rio (Tecgraf)"
print("Bienvenido a " .. lenguaje .. " creado en " .. laboratorio)`,
        content: `
          <p><strong>Lua</strong> es un lenguaje de programación poderoso, eficiente, ligero y embebible diseñado en 1993 en la Pontificia Universidad Católica de Río de Janeiro (PUC-Rio). A diferencia de otros lenguajes que intentan incluir todas las características posibles dentro de su sintaxis base, Lua ofrece <em>meta-mecanismos</em> flexibles que permiten construir cualquier paradigma sobre él.</p>
          <h3>Paradigmas soportados</h3>
          <ul>
            <li><strong>Programación procedural y funcional:</strong> Funciones de primera clase con cierres léxicos (<em>closures</em>) y llamadas de cola adecuadas (<em>proper tail calls</em>).</li>
            <li><strong>Programación orientada a objetos:</strong> Implementada sin palabras clave rígidas mediante tablas, delegaciones con <code>__index</code> y azúcar sintáctico con dos puntos (<code>obj:metodo()</code>).</li>
            <li><strong>Programación dirigida por datos y descripción de datos:</strong> Su sintaxis de constructores de tablas nació originalmente para describir configuraciones complejas en la industria petrolera.</li>
          </ul>
          <h3>Arquitectura interna de Lua 5.5</h3>
          <p>Lua se implementa íntegramente como una biblioteca en <strong>Clean C</strong> (el subconjunto común entre ANSI C y C++). No posee un programa principal (<code>main</code>) propio; opera siempre <strong>embebido dentro de un programa anfitrión (host)</strong> como Roblox Studio, Nginx, Redis, Neovim o el intérprete independiente <code>lua</code>.</p>
          <p>Su compilador traduce el código fuente a <em>bytecode</em> que se ejecuta sobre una <strong>máquina virtual basada en registros</strong> (en lugar de una máquina de pila tradicional), reduciendo drásticamente el número de instrucciones necesarias y maximizando el rendimiento en CPU y caché.</p>
        `,
        quiz: {
          question: '¿Cómo ejecuta Lua su código a nivel de arquitectura interna?',
          options: [
            'Compila a bytecode y lo interpreta mediante una máquina virtual basada en registros, embebida en un programa host en C.',
            'Requiere instalar la máquina virtual de Java (JVM) para traducir archivos .jar.',
            'Solo puede ejecutarse dentro de un navegador web.'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! Lua compila a bytecode ejecutado por una VM basada en registros y funciona embebido dentro de un programa anfitrión (host).'
        }
      }
    ]
  },
  {
    id: 'mod-2',
    number: '02',
    title: '2 – Basic Concepts',
    subtitle: 'Tipos dinámicos, entornos _ENV, errores, metatables, GC y corrutinas.',
    accentColor: 'border-blue-500',
    badge: { icon: '🧠', name: 'Arquitecto del Núcleo', desc: 'Dominaste los 8 tipos, _ENV, metatables, GC y corrutinas.' },
    lessons: [
      {
        id: '2',
        number: '2',
        title: '2 – Basic Concepts (Visión General)',
        duration: '5 min',
        summary: 'Panorama general de los pilares semánticos de Lua 5.5: tipado dinámico, valores de primera clase, alcance léxico y memoria automática.',
        code: `local mensaje = "Los valores tienen tipo, no las variables"
print(type(mensaje))
mensaje = 5.5
print(type(mensaje))`,
        content: `
          <p>El capítulo 2 del Manual de Referencia define las reglas semánticas fundamentales sobre las que se construye todo programa en Lua. Comprender estas reglas evita los errores más habituales al venir de lenguajes como C, Java o JavaScript.</p>
          <h3>Pilares fundamentales del modelo de ejecución</h3>
          <ul>
            <li><strong>Valores de primera clase:</strong> Absolutamente cualquier valor (números, cadenas, tablas, funciones, corrutinas) puede almacenarse en variables, pasarse como argumento y retornarse desde funciones.</li>
            <li><strong>Semántica de referencia para objetos:</strong> Mientras que <code>nil</code>, booleanos, números y cadenas se manipulan por valor, las <strong>tablas, funciones, threads y userdata completos</strong> son objetos manipulados siempre por referencia.</li>
            <li><strong>Extensibilidad mediante Metatables:</strong> Cualquier operación no definida por defecto (sumar dos tablas, indexar claves inexistentes) puede interceptarse mediante metamétodos.</li>
          </ul>
        `,
        quiz: {
          question: '¿Cuáles de los siguientes tipos en Lua se manipulan siempre por referencia (como objetos)?',
          options: [
            'Únicamente los números y los booleanos.',
            'Tablas, funciones, threads (corrutinas) y full userdata.',
            'Todos los tipos, incluidos nil y boolean.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Tablas, funciones, threads y full userdata son objetos en memoria y las variables guardan referencias hacia ellos.'
        }
      },
      {
        id: '2.1',
        number: '2.1',
        title: '2.1 – Values and Types',
        duration: '8 min',
        summary: 'Los 8 tipos básicos de Lua, subtipos integer/float y la regla estricta de valores falsos (solo false y nil).',
        code: `print(type(nil), type(true), type(42), type("hola"))
print(type(print), type({}))

-- En Lua, 0 y "" son VERDADEROS:
if 0 and "" then
  print("¡0 y la cadena vacía son verdaderos en Lua!")
end`,
        content: `
          <p>Lua es un lenguaje de <strong>tipado dinámico</strong>: las variables no poseen tipo; únicamente los <strong>valores</strong> llevan consigo su etiqueta de tipo en tiempo de ejecución. La función estándar <code>type(v)</code> devuelve siempre una cadena con el nombre del tipo.</p>
          <h3>Los 8 tipos básicos de Lua</h3>
          <ul>
            <li><code>nil</code>: Tiene un único valor (<code>nil</code>) que representa la ausencia de un valor útil. Asignar <code>nil</code> a una clave de tabla elimina dicha clave.</li>
            <li><code>boolean</code>: Tiene dos valores: <code>false</code> y <code>true</code>. <strong>Regla de oro:</strong> únicamente <code>false</code> y <code>nil</code> hacen que una condición sea falsa (<em>false values</em>). El número <code>0</code>, el flotante <code>0.0</code> y la cadena vacía <code>""</code> son <strong>verdaderos</strong>.</li>
            <li><code>number</code>: Representa tanto números enteros (<code>integer</code>, habitualmente 64 bits con signo) como reales de coma flotante (<code>float</code>, habitualmente IEEE 754 de doble precisión).</li>
            <li><code>string</code>: Secuencias inmutables de bytes arbitrarios (8 bits limpios, pueden contener ceros binarios <code>\\0</code> y texto UTF-8).</li>
            <li><code>function</code>: Funciones escritas en Lua o funciones nativas en C.</li>
            <li><code>userdata</code>: Bloques de memoria cruda de C (<em>full userdata</em>, gestionados por el GC con metatable propia) o punteros opacos de C (<em>light userdata</em>).</li>
            <li><code>thread</code>: Representa un hilo independiente de ejecución utilizado para implementar <strong>corrutinas</strong>.</li>
            <li><code>table</code>: Arrays asociativos heterogéneos; la única estructura de datos compuesta de Lua.</li>
          </ul>
        `,
        quiz: {
          question: '¿Qué valores evalúan como FALSO en una condición lógica o estructura if en Lua?',
          options: [
            'false, nil, 0 y "" (cadena vacía).',
            'Únicamente false y nil.',
            'Solo nil.'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! Solo false y nil son valores falsos. Tanto 0 como "" evalúan como verdaderos.'
        }
      },
      {
        id: '2.2',
        number: '2.2',
        title: '2.2 – Scopes, Variables, and Environments',
        duration: '9 min',
        summary: 'Alcance léxico, sombreado (shadowing), closures y la traducción sintáctica de variables globales a _ENV.var.',
        code: `local x = 10
do
  local x = x + 5 -- sombrea la x exterior
  print("Dentro del bloque:", x)
end
print("Fuera del bloque:", x)`,
        content: `
          <p>Lua utiliza <strong>alcance léxico (estático)</strong>. El ámbito de una variable <code>local</code> comienza inmediatamente después de su declaración y dura hasta la última sentencia no vacía del bloque más interno que la contiene. Una nueva declaración con el mismo nombre oculta (<em>shadows</em>) a la anterior dentro de su bloque.</p>
          <h3>Closures y Upvalues</h3>
          <p>Cuando una función interna accede a una variable local declarada en una función externa que la envuelve, dicha variable se denomina <em>upvalue</em> (o variable local externa). La función interna conserva una referencia viva a esa variable incluso después de que la función externa haya terminado su ejecución.</p>
          <h3>¿Cómo funcionan las variables globales? (_ENV)</h3>
          <p>En Lua no existen realmente variables globales mágicas en el núcleo de la VM. Cualquier referencia a una variable libre (no local) <code>var</code> es traducida sintácticamente por el compilador a <code>_ENV.var</code>. Todo chunk se compila dentro del alcance de una variable local externa oculta llamada <code>_ENV</code>, que inicialmente apunta a la tabla global <code>_G</code>.</p>
          <p>Además, en <strong>Lua 5.5</strong>, si usas declaraciones explícitas <code>global</code> dentro de un bloque, desactivas el modo implícito y obligas a declarar todas las variables globales utilizadas.</p>
        `,
        quiz: {
          question: '¿A qué expresión traduce internamente el compilador de Lua cualquier acceso a una variable global llamada "puntos"?',
          options: [
            '_GLOBAL["puntos"]',
            '_ENV.puntos',
            'window.puntos'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Toda referencia a una variable global var se traduce sintácticamente a _ENV.var.'
        }
      },
      {
        id: '2.3',
        number: '2.3',
        title: '2.3 – Error Handling',
        duration: '7 min',
        summary: 'Lanzamiento de errores con error(), ejecución en modo protegido con pcall / xpcall y manejadores de mensajes.',
        code: `local function dividir(a, b)
  if b == 0 then
error("División por cero detectada")
  end
  return a / b
end

local ok, res = pcall(dividir, 10, 0)
print("Éxito:", ok, "| Mensaje:", res)`,
        content: `
          <p>Ciertas operaciones en tiempo de ejecución (como intentar sumar un número con una cadena no numérica o indexar un valor <code>nil</code>) lanzan un error que interrumpe el flujo normal del programa.</p>
          <h3>Lanzar y capturar errores</h3>
          <ul>
            <li><code>error(mensaje [, nivel])</code>: Interrumpe la ejecución inmediata propagando un <em>objeto de error</em> (que puede ser cualquier valor de Lua distinto de <code>nil</code>).</li>
            <li><code>pcall(f, arg1, ...)</code> (<em>Protected Call</em>): Invoca a <code>f</code> en modo protegido. Si todo sale bien, devuelve <code>true</code> seguido de los resultados de <code>f</code>. Si ocurre un error, captura la excepción sin detener el programa y devuelve <code>false</code> seguido del objeto de error.</li>
            <li><code>xpcall(f, msgh, arg1, ...)</code>: Igual que <code>pcall</code>, pero permite especificar una función manejadora (<code>msgh</code>) que se ejecuta <strong>antes de desenrollar la pila (stack unwinding)</strong>, ideal para capturar trazas completas con <code>debug.traceback</code>.</li>
          </ul>
        `,
        quiz: {
          question: '¿Cuál es la ventaja principal de xpcall frente a pcall?',
          options: [
            'xpcall es más rápido porque ignora los errores de sintaxis.',
            'xpcall permite pasar un message handler que se ejecuta antes de desenrollar la pila de llamadas.',
            'xpcall reinicia automáticamente el programa cuando falla.'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! El message handler de xpcall se invoca antes de que la pila se desenrolle, permitiendo inspeccionar variables locales y el traceback.'
        }
      },
      {
        id: '2.4',
        number: '2.4',
        title: '2.4 – Metatables and Metamethods',
        duration: '10 min',
        summary: 'Personalización de operadores y comportamientos mediante __index, __newindex, __add, __eq, __call y __tostring.',
        code: `local defaults = { tema = "oscuro", fuente = 14 }
local config = setmetatable({ fuente = 18 }, { __index = defaults })

print("Fuente personalizada:", config.fuente)
print("Tema heredado por __index:", config.tema)`,
        content: `
          <p>Cada valor en Lua puede tener asociada una <strong>metatable</strong>: una tabla ordinaria de Lua que define cómo debe comportarse ese valor ante operaciones especiales. Las claves de una metatable se llaman <em>eventos</em> y llevan siempre dos guiones bajos de prefijo (por ejemplo, <code>__add</code> o <code>__index</code>); sus valores asociados se llaman <em>metamétodos</em>.</p>
          <h3>Metamétodos esenciales</h3>
          <ul>
            <li><code>__index</code>: Se dispara cuando se lee <code>tabla[clave]</code> y la clave no existe en la tabla. Puede ser una función <code>function(t, k)</code> o una <strong>tabla prototipo</strong> en la que Lua buscará recursivamente. Es la base de la herencia en Lua.</li>
            <li><code>__newindex</code>: Se dispara cuando se asigna <code>tabla[clave] = valor</code> sobre una clave ausente. Permite crear propiedades reactivas, validaciones o tablas de solo lectura.</li>
            <li><code>__add</code>, <code>__sub</code>, <code>__mul</code>, <code>__div</code>, <code>__unm</code>: Sobrecargan operadores aritméticos (ideal para vectores 2D/3D y matrices).</li>
            <li><code>__eq</code>, <code>__lt</code>, <code>__le</code>: Definen igualdad y orden personalizado entre objetos.</li>
            <li><code>__call</code>: Permite invocar una tabla como si fuera una función <code>obj(args)</code>. Es el único metamétodo que soporta múltiples valores de retorno.</li>
          </ul>
          <p>Para manipular tablas saltándose las metatables sin disparar eventos existen las funciones primitivas <code>rawget</code>, <code>rawset</code> y <code>rawequal</code>.</p>
        `,
        quiz: {
          question: '¿Cuándo se activa el metamétodo __index de una tabla?',
          options: [
            'Cada vez que se borra la tabla con nil.',
            'Cuando se intenta leer una clave que no está presente en la tabla.',
            'Al sumar dos números enteros.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! __index se consulta cuando la clave buscada no existe en la tabla.'
        }
      },
      {
        id: '2.5',
        number: '2.5',
        title: '2.5 – Garbage Collection',
        duration: '6 min',
        summary: 'Gestión automática de memoria en Lua, alcance de objetos vivos vs muertos y control mediante collectgarbage().',
        code: `local memoriaKB = collectgarbage("count")
print("Memoria actual en uso (KB):", memoriaKB)`,
        content: `
          <p>Lua realiza gestión automática de memoria mediante un <strong>recolector de basura (Garbage Collector)</strong> que libera periódicamente todos los objetos muertos (cadenas, tablas, funciones, userdata y threads inaccesibles desde cualquier variable viva o desde el registro de C).</p>
          <p>Un objeto se considera muerto en cuanto el recolector garantiza que no volverá a ser accedido durante la ejecución normal del programa. En Lua 5.5 el recolector soporta dos estrategias complementarias: <strong>modo incremental</strong> y <strong>modo generacional</strong>, configurables mediante <code>collectgarbage()</code> en Lua o <code>lua_gc()</code> en C.</p>
        `,
        quiz: {
          question: '¿Qué función estándar permite consultar o controlar el Garbage Collector desde código Lua?',
          options: [
            'memory.free()',
            'collectgarbage()',
            'gc.delete()'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! collectgarbage() permite ejecutar ciclos, consultar la memoria ("count") y cambiar entre modo incremental y generacional.'
        }
      },
      {
        id: '2.5.1',
        number: '2.5.1',
        title: '2.5.1 – Incremental Garbage Collection',
        duration: '6 min',
        summary: 'Ciclos de marcado y barrido intercalados con la ejecución del programa mediante pause, stepmul y stepsize.',
        code: `-- Cambiar temporalmente a modo incremental
local anterior = collectgarbage("incremental")
print("Modo anterior del GC:", anterior)`,
        content: `
          <p>En el <strong>modo incremental</strong>, el recolector realiza ciclos completos de trazado (<em>mark-and-sweep</em>) divididos en pequeños pasos intercalados con la ejecución normal del intérprete, evitando pausas largas que congelen la aplicación.</p>
          <h3>Parámetros del GC Incremental</h3>
          <ul>
            <li><code>pause</code>: Controla cuánto tiempo espera el recolector antes de iniciar un nuevo ciclo tras finalizar el anterior (por defecto 200%, es decir, espera a que la memoria se duplique).</li>
            <li><code>stepmul</code> (<em>step multiplier</em>): Controla la velocidad relativa del recolector respecto a la asignación de nueva memoria.</li>
            <li><code>stepsize</code>: Define el tamaño base de cada paso incremental en bytes.</li>
          </ul>
        `,
        quiz: {
          question: '¿Qué ventaja ofrece la recolección de basura incremental frente a una recolección "stop-the-world" completa?',
          options: [
            'Divide el trabajo en pasos pequeños intercalados con la ejecución para reducir picos de latencia.',
            'Elimina la necesidad de usar memoria RAM.',
            'Impide que se creen tablas dinámicas.'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! Al dividir el ciclo en pasos cortos, evita pausas bruscas en aplicaciones en tiempo real o videojuegos.'
        }
      },
      {
        id: '2.5.2',
        number: '2.5.2',
        title: '2.5.2 – Generational Garbage Collection',
        duration: '7 min',
        summary: 'Hipótesis generacional: colecciones minor frecuentes sobre objetos jóvenes y colecciones major ocasionales.',
        code: `-- Activar recolección generacional (ideal para objetos temporales)
collectgarbage("generational")
print("GC ejecutándose:", collectgarbage("isrunning"))`,
        content: `
          <p>La <strong>recolección de basura generacional</strong> se basa en la observación empírica de que la mayoría de los objetos mueren jóvenes (por ejemplo, tablas temporales creadas dentro de un frame o petición). En este modo, Lua divide los objetos en jóvenes y antiguos.</p>
          <h3>Recolecciones Minor y Major</h3>
          <ul>
            <li><strong>Colecciones Minor:</strong> Son muy rápidas y frecuentes; inspeccionan únicamente los objetos recién creados. Los objetos que sobreviven a dos ciclos minor se promueven a la generación antigua.</li>
            <li><strong>Colecciones Major:</strong> Cuando la memoria acumulada por objetos antiguos supera cierto umbral, Lua ejecuta una recolección completa o transiciona temporalmente a pasos incrementales.</li>
            <li><strong>Multiplicadores de ajuste:</strong> Controlados mediante <code>minormul</code>, <code>minormajor</code> y <code>majorminor</code>.</li>
          </ul>
        `,
        quiz: {
          question: 'En el modo generacional, ¿qué objetos inspecciona una colección "minor"?',
          options: [
            'Únicamente los objetos recién creados (jóvenes).',
            'Solo los archivos abiertos en disco.',
            'Todas las variables globales del sistema operativo.'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! Las colecciones minor revisan exclusivamente los objetos jóvenes, haciéndolas extremadamente rápidas.'
        }
      },
      {
        id: '2.5.3',
        number: '2.5.3',
        title: '2.5.3 – Garbage-Collection Metamethods',
        duration: '6 min',
        summary: 'Finalizadores con __gc, orden inverso de finalización y resurrección temporal de objetos.',
        code: `-- El metamétodo __gc se ejecuta cuando un objeto es recolectado
local mt = {
  __gc = function(obj)
print("Liberando recurso externo:", obj.nombre)
  end
}
local recurso = setmetatable({ nombre = "Socket_01" }, mt)
print("Recurso creado:", recurso.nombre)`,
        content: `
          <p>Puedes definir un <strong>finalizador</strong> asociando el metamétodo <code>__gc</code> a la metatable de una tabla o <em>full userdata</em> antes de asignarla con <code>setmetatable</code>. Cuando el recolector detecta que el objeto es inaccesible, lo marca para finalización en lugar de liberar su memoria de inmediato.</p>
          <p>Los finalizadores se ejecutan en <strong>orden inverso</strong> al que fueron marcados los objetos. Dado que el finalizador recibe el propio objeto como argumento, el objeto experimenta una <em>resurrección temporal</em> hasta el siguiente ciclo del recolector.</p>
        `,
        quiz: {
          question: '¿En qué orden ejecuta Lua los finalizadores (__gc) cuando varios objetos mueren en el mismo ciclo?',
          options: [
            'En orden alfabético según el nombre de la variable.',
            'En orden inverso al que fueron marcados para finalización.',
            'De forma completamente aleatoria.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Los finalizadores se invocan en orden inverso al de su marcaje.'
        }
      },
      {
        id: '2.5.4',
        number: '2.5.4',
        title: '2.5.4 – Weak Tables',
        duration: '7 min',
        summary: 'Cachés sin fugas de memoria mediante tablas débiles controladas por __mode ("k", "v", "kv").',
        code: `-- Caché con valores débiles (__mode = "v")
local cache = setmetatable({}, { __mode = "v" })
cache["temp"] = { dato = 123 }
print("En caché antes de GC:", cache["temp"].dato)`,
        content: `
          <p>Una <strong>tabla débil (weak table)</strong> es una tabla cuyas referencias hacia sus claves, sus valores o ambos son ignoradas por el Garbage Collector al determinar si un objeto sigue vivo. Son esenciales para implementar <strong>cachés, memoización y mapas de metadatos externos</strong> sin provocar fugas de memoria (<em>memory leaks</em>).</p>
          <h3>Valores del campo __mode en la metatable</h3>
          <ul>
            <li><code>__mode = "k"</code>: <strong>Claves débiles</strong>. Si ningún otro lugar del programa referencia a la clave, la entrada completa se elimina de la tabla.</li>
            <li><code>__mode = "v"</code>: <strong>Valores débiles</strong>. Si nadie más referencia al valor, la entrada desaparece automáticamente.</li>
            <li><code>__mode = "kv"</code>: <strong>Claves y valores débiles</strong>. La entrada sobrevive solo mientras tanto la clave como el valor tengan otras referencias fuertes activas.</li>
          </ul>
        `,
        quiz: {
          question: 'Si deseas crear una tabla caché en Lua donde los valores almacenados puedan ser recolectados por el GC cuando nadie más los use, ¿qué campo debes definir en su metatable?',
          options: [
            '__mode = "v"',
            '__weak = true',
            '__gc = "auto"'
          ],
          correctIndex: 0,
          explanation: '¡Muy bien! __mode = "v" convierte las referencias a los valores de la tabla en referencias débiles.'
        }
      },
      {
        id: '2.6',
        number: '2.6',
        title: '2.6 – Coroutines',
        duration: '8 min',
        summary: 'Multitarea cooperativa con pila propia: estados suspended, running, normal y dead.',
        code: `local co = coroutine.create(function(a)
  print("Paso 1 con:", a)
  coroutine.yield("Pausado en paso 1")
  print("Paso 2 reanudado")
  return "Completado"
end)

print(coroutine.resume(co, 100))
print(coroutine.resume(co))`,
        content: `
          <p>Una <strong>corrutina (tipo <code>thread</code>)</strong> representa un hilo independiente de ejecución con su propia pila de llamadas, variables locales y puntero de instrucción, pero compartiendo variables globales y tablas con el resto del programa.</p>
          <p>A diferencia de los hilos preemptivos del sistema operativo, las corrutinas son <strong>cooperativas</strong>: una corrutina solo suspende su ejecución cuando llama explícitamente a <code>coroutine.yield()</code>, eliminando condiciones de carrera y bloqueos complejos.</p>
          <h3>Ciclo de vida de una corrutina</h3>
          <ul>
            <li><code>suspended</code>: Recién creada o pausada tras llamar a <code>coroutine.yield</code>.</li>
            <li><code>running</code>: Ejecutándose activamente en ese instante.</li>
            <li><code>normal</code>: Cuando una corrutina A reanuda a otra corrutina B, A queda en estado <em>normal</em> esperando a que B ceda el control.</li>
            <li><code>dead</code>: Ha finalizado su función principal o ha lanzado un error no capturado.</li>
          </ul>
        `,
        quiz: {
          question: '¿Cómo cede el control voluntariamente una corrutina en ejecución para pausarse?',
          options: [
            'Llamando a coroutine.yield()',
            'Llamando a os.sleep()',
            'Escribiendo break fuera de un bucle'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! coroutine.yield() suspende la corrutina actual y devuelve valores a quien llamó a coroutine.resume().'
        }
      }
    ]
  },
  {
    id: 'mod-3',
    number: '03',
    title: '3 – The Language',
    subtitle: 'Convenciones léxicas, sentencias, variables <close>, expresiones y operadores.',
    accentColor: 'border-indigo-400',
    badge: { icon: '⚡', name: 'Maestro del Lenguaje', desc: 'Dominaste toda la sintaxis, sentencias y expresiones de Lua 5.5.' },
    lessons: [
      {
        id: '3',
        number: '3',
        title: '3 – The Language (Visión General)',
        duration: '5 min',
        summary: 'Estructura gramatical de Lua: bloques, sentencias sin punto y coma obligatorio y expresiones.',
        code: `local a, b = 10, 20
local mayor = (a > b) and a or b
print("El mayor es:", mayor)`,
        content: `
          <p>El capítulo 3 especifica la estructura léxica, las sentencias y las expresiones de Lua 5.5. Lua está diseñado con una sintaxis limpia y libre de formato (los saltos de línea y espacios solo separan tokens), donde el punto y coma <code>;</code> es completamente opcional entre sentencias.</p>
        `,
        quiz: {
          question: '¿Es obligatorio terminar cada línea de código en Lua con un punto y coma (;)?',
          options: [
            'Sí, de lo contrario ocurre un error de sintaxis.',
            'No, el punto y coma es completamente opcional en Lua.',
            'Solo dentro de las funciones locales.'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! El punto y coma es opcional en Lua y solo suele usarse si pones varias sentencias en una misma línea.'
        }
      },
      {
        id: '3.1',
        number: '3.1',
        title: '3.1 – Lexical Conventions',
        duration: '7 min',
        summary: 'Identificadores, palabras reservadas (incluyendo global en 5.5), comentarios y cadenas largas [[...]].',
        code: `-- Comentario de una línea
--[[
  Comentario multilínea usando corchetes largos
]]
local textoLargo = [[Línea uno
Línea dos sin escapes]]
print(textoLargo)`,
        content: `
          <p>Los identificadores en Lua pueden contener letras, dígitos y guiones bajos, sin empezar por un dígito. Lua distingue entre mayúsculas y minúsculas (<em>case-sensitive</em>).</p>
          <h3>Palabras reservadas en Lua 5.5</h3>
          <p><code>and</code>, <code>break</code>, <code>do</code>, <code>else</code>, <code>elseif</code>, <code>end</code>, <code>false</code>, <code>for</code>, <code>function</code>, <code>global</code> (nueva palabra reservada en Lua 5.5), <code>goto</code>, <code>if</code>, <code>in</code>, <code>local</code>, <code>nil</code>, <code>not</code>, <code>or</code>, <code>repeat</code>, <code>return</code>, <code>then</code>, <code>true</code>, <code>until</code>, <code>while</code>.</p>
          <h3>Cadenas literales y escapes</h3>
          <p>Las cadenas cortas se delimitan con comillas simples <code>'...'</code> o dobles <code>"..."</code> y admiten escapes tipo C (<code>\\n</code>, <code>\\t</code>, <code>\\xHH</code>, <code>\\u{XXX}</code> y <code>\\z</code> que omite espacios y saltos de línea siguientes). Las cadenas largas usan corchetes largos <code>[[ ... ]]</code> o <code>[=[ ... ]=]</code> sin interpretar secuencias de escape.</p>
        `,
        quiz: {
          question: '¿Qué palabra pasó a ser palabra reservada en Lua 5.5 (§3.1)?',
          options: [
            'class',
            'global',
            'var'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! En Lua 5.5 "global" es una palabra reservada para el nuevo sistema de declaraciones globales explícitas.'
        }
      },
      {
        id: '3.2',
        number: '3.2',
        title: '3.2 – Variables',
        duration: '6 min',
        summary: 'Variables simples, campos indexados t[k] y azúcar sintáctico t.nombre.',
        code: `local usuario = {}
usuario["rol"] = "Admin"
usuario.nivel = 99 -- equivalente exacto a usuario["nivel"] = 99
print(usuario.rol, usuario["nivel"])`,
        content: `
          <p>Las variables son lugares que almacenan valores. Existen tres formas sintácticas de variables en Lua: un identificador simple <code>x</code>, una indexación general <code>tabla[exp]</code> y una indexación de campo <code>tabla.Nombre</code>.</p>
          <p>La sintaxis <code>tabla.Nombre</code> es estrictamente <strong>azúcar sintáctico</strong> para <code>tabla["Nombre"]</code>, y solo funciona cuando <code>Nombre</code> es un identificador válido de Lua.</p>
        `,
        quiz: {
          question: '¿A qué expresión equivale exactamente la sintaxis jugador.puntos?',
          options: [
            'jugador[puntos]',
            'jugador["puntos"]',
            'jugador:puntos()'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! El punto es azúcar sintáctico para indexar una clave de tipo string literal.'
        }
      },
      {
        id: '3.3',
        number: '3.3',
        title: '3.3 – Statements',
        duration: '5 min',
        summary: 'Las unidades ejecutables de Lua: asignaciones, estructuras de control, bucles y declaraciones.',
        code: `do
  local temporal = "Bloque explícito"
  print(temporal)
end`,
        content: `
          <p>Lua soporta un conjunto compacto y expresivo de sentencias: asignación múltiple, llamadas a función, bloques explícitos <code>do ... end</code>, estructuras condicionales y repetitivas, saltos con <code>goto</code> y etiquetas <code>::etiqueta::</code>, y declaraciones de variables con atributos.</p>
        `,
        quiz: {
          question: '¿Para qué sirve un bloque explícito "do ... end" en Lua?',
          options: [
            'Para limitar el alcance léxico de variables locales y forzar el cierre determinístico de variables <close>.',
            'Para declarar funciones asíncronas.',
            'Para importar librerías de C.'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! Los bloques do...end permiten acotar variables locales y liberar recursos <close> antes de continuar.'
        }
      },
      {
        id: '3.3.1',
        number: '3.3.1',
        title: '3.3.1 – Blocks',
        duration: '5 min',
        summary: 'Lista secuencial de sentencias con sentencia de retorno opcional al final (retstat).',
        code: `local function pruebaBloque()
  local x = 1
  local y = 2
  return x + y -- retstat debe ser la última sentencia del bloque
end
print(pruebaBloque())`,
        content: `
          <p>Un <strong>bloque</strong> es una lista de sentencias ejecutadas secuencialmente. Cada bloque define un nuevo nivel de alcance léxico para las variables locales declaradas dentro de él.</p>
          <p>Por razones de diseño gramatical, una sentencia <code>return</code> o <code>break</code> solo puede aparecer como la <strong>última sentencia</strong> de un bloque. Si necesitas hacer un <code>return</code> intermedio para depurar, debes envolverlo en un bloque <code>do return end</code>.</p>
        `,
        quiz: {
          question: '¿Dónde debe ubicarse sintácticamente una sentencia "return" dentro de un bloque en Lua?',
          options: [
            'En cualquier línea sin restricciones.',
            'Como la última sentencia del bloque (o envuelta en "do return end").',
            'Siempre en la primera línea de la función.'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! Según la gramática de Lua, retstat (return) debe cerrar el bloque.'
        }
      },
      {
        id: '3.3.2',
        number: '3.3.2',
        title: '3.3.2 – Chunks',
        duration: '6 min',
        summary: 'La unidad de compilación en Lua: cómo Lua compila un archivo o cadena como una función anónima variádica con _ENV.',
        code: `-- Cada archivo o cadena cargada con load() es un chunk
local a = 5
print("Chunk ejecutado con a =", a)`,
        content: `
          <p>La unidad de compilación de Lua se denomina <strong>chunk</strong>. Sintácticamente, un chunk es simplemente un bloque.</p>
          <p>Internamente, Lua trata cada chunk como el cuerpo de una <strong>función anónima con número variable de argumentos (<code>...</code>)</strong> compilada dentro del alcance de una variable local externa llamada <code>_ENV</code>. Por ello, los chunks pueden declarar variables locales, recibir argumentos y devolver valores con <code>return</code>.</p>
        `,
        quiz: {
          question: '¿Cómo trata internamente Lua a un chunk (archivo o cadena de código) al compilarlo?',
          options: [
            'Como una función anónima variádica (...) con _ENV en su alcance.',
            'Como una clase estática sin variables locales.',
            'Como un archivo XML.'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! Un chunk es compilado como una función anónima variádica que recibe _ENV como upvalue.'
        }
      },
      {
        id: '3.3.3',
        number: '3.3.3',
        title: '3.3.3 – Assignment',
        duration: '6 min',
        summary: 'Asignación múltiple simultánea y el idiomatismo de intercambio de variables sin temporal (x, y = y, x).',
        code: `local x, y = 10, 99
x, y = y, x -- intercambio atómico sin variable auxiliar
print("x =", x, "| y =", y)`,
        content: `
          <p>Lua permite <strong>asignación múltiple</strong>: una lista de variables a la izquierda del signo <code>=</code> y una lista de expresiones a la derecha, ambas separadas por comas.</p>
          <p>Antes de realizar ninguna asignación, Lua evalúa <strong>todas las expresiones del lado derecho</strong>. Esto permite intercambiar valores en una sola línea: <code>a, b = b, a</code>. Si sobran valores a la derecha, se descartan; si faltan, se rellenan con <code>nil</code>.</p>
        `,
        quiz: {
          question: 'Tras ejecutar "local a, b = 1, 2; a, b = b, a", ¿qué valores contienen a y b?',
          options: [
            'a = 2, b = 2',
            'a = 2, b = 1',
            'a = 1, b = 1'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! Todas las expresiones de la derecha se evalúan antes de asignar, intercambiando los valores limpiamente.'
        }
      },
      {
        id: '3.3.4',
        number: '3.3.4',
        title: '3.3.4 – Control Structures',
        duration: '7 min',
        summary: 'Condicionales if/elseif/else, bucle while y bucle repeat...until (donde la condición ve las variables locales del cuerpo).',
        code: `local contador = 0
repeat
  local mensaje = "Iteración " .. (contador + 1)
  contador = contador + 1
  print(mensaje)
until contador >= 3`,
        content: `
          <p>Las estructuras de control en Lua son <code>if exp then ... elseif exp then ... else ... end</code>, <code>while exp do ... end</code> y <code>repeat ... until exp</code>.</p>
          <p>Un detalle distintivo del bucle <code>repeat ... until</code> es que el alcance de las variables locales declaradas dentro del cuerpo <strong>incluye la expresión de condición del <code>until</code></strong>.</p>
        `,
        quiz: {
          question: '¿Qué particularidad tiene el alcance en un bucle "repeat ... until cond"?',
          options: [
            'La condición del "until" puede acceder a las variables locales declaradas dentro del cuerpo del bucle.',
            'No permite usar variables locales dentro del bucle.',
            'Se ejecuta cero veces si la condición es falsa al inicio.'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! A diferencia de while, repeat...until evalúa su condición al final y con visibilidad sobre las variables locales del cuerpo.'
        }
      },
      {
        id: '3.3.5',
        number: '3.3.5',
        title: '3.3.5 – For Statement',
        duration: '8 min',
        summary: 'Bucle for numérico (con variable de control de solo lectura en Lua 5.5) y bucle for genérico con iteradores.',
        code: `for i = 1, 5, 2 do
  print("Paso impar:", i)
end`,
        content: `
          <p>El bucle <code>for</code> tiene dos variantes:</p>
          <ul>
            <li><strong>For numérico:</strong> <code>for var = inicio, limite, paso do ... end</code>. En <strong>Lua 5.5</strong>, la variable de control <code>var</code> es estrictamente <strong>de solo lectura</strong> dentro del cuerpo del bucle y el bucle maneja matemáticamente los límites enteros sin desbordamiento (<em>overflow</em>).</li>
            <li><strong>For genérico:</strong> <code>for k, v in pairs(tabla) do ... end</code>. Evalúa una lista de expresiones que devuelven hasta cuatro valores: función iteradora, estado invariante, variable de control inicial y un cuarto <strong>valor de cierre</strong> que actúa como variable <em>to-be-closed</em> al finalizar el bucle.</li>
          </ul>
        `,
        quiz: {
          question: 'En Lua 5.5, ¿puedes modificar directamente el valor de la variable de control dentro del cuerpo de un bucle "for i = 1, 10 do"?',
          options: [
            'Sí, asignar i = i + 2 es válido.',
            'No, en Lua 5.5 la variable de control del bucle for es de solo lectura.',
            'Solo si i es una variable global.'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! En Lua 5.5 la variable de control es read-only; si necesitas modificarla, debes crear una copia local.'
        }
      },
      {
        id: '3.3.6',
        number: '3.3.6',
        title: '3.3.6 – Function Calls as Statements',
        duration: '5 min',
        summary: 'Invocación de funciones por sus efectos secundarios y ajuste automático a cero resultados.',
        code: `local function registrar(evento)
  print("[LOG]", evento)
  return true, 200 -- resultados descartados cuando se llama como sentencia
end

registrar("Sistema iniciado")`,
        content: `
          <p>Para permitir efectos secundarios (como imprimir en consola, modificar una tabla o enviar datos por red), cualquier llamada a función puede ejecutarse como una sentencia independiente. En este caso, todos los valores retornados por la función se ajustan a cero resultados y se descartan.</p>
        `,
        quiz: {
          question: '¿Qué sucede con los valores devueltos por una función cuando se invoca como una sentencia independiente?',
          options: [
            'Se guardan automáticamente en una variable global llamada _RET.',
            'Se ajustan a cero resultados y se descartan.',
            'Provocan un error de compilación.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Al invocarse como sentencia, los resultados devueltos se descartan.'
        }
      },
      {
        id: '3.3.7',
        number: '3.3.7',
        title: '3.3.7 – Variable Declarations',
        duration: '7 min',
        summary: 'Declaraciones local y global en Lua 5.5, y el atributo <const> para variables inmutables.',
        code: `local PI <const> = 3.14159265
print("Constante local:", PI)`,
        content: `
          <p>Las variables locales pueden declararse en cualquier punto dentro de un bloque mediante <code>local</code>. Cada nombre declarado puede llevar un atributo opcional entre signos menor/mayor: <code>&lt;const&gt;</code> o <code>&lt;close&gt;</code>.</p>
          <p>Una variable declarada con <code>&lt;const&gt;</code> no puede ser reasignada después de su inicialización. En <strong>Lua 5.5</strong> también existe la sentencia <code>global</code> para declarar variables globales de forma explícita y controlada.</p>
        `,
        quiz: {
          question: '¿Qué efecto tiene declarar "local MAX_VIDAS <const> = 3"?',
          options: [
            'Impide que la variable MAX_VIDAS sea reasignada después de su inicialización.',
            'Convierte la variable en una tabla débil.',
            'Exporta la variable a todos los módulos externos.'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! El atributo <const> garantiza que la variable local sea constante (no reasignable).'
        }
      },
      {
        id: '3.3.8',
        number: '3.3.8',
        title: '3.3.8 – To-be-closed Variables',
        duration: '8 min',
        summary: 'Liberación determinística de recursos (archivos, locks, conexiones) mediante el atributo <close> y __close.',
        code: `local mt = {
  __close = function(self, err)
print("Cerrando recurso automáticamente:", self.id)
  end
}

do
  local archivo <close> = setmetatable({ id = "datos.txt" }, mt)
  print("Trabajando con:", archivo.id)
end`,
        content: `
          <p>Una variable local declarada con el atributo <code>&lt;close&gt;</code> es una variable <strong>to-be-closed</strong>. Al ser inicializada, su valor debe ser <code>nil</code>, <code>false</code> o un objeto cuya metatable defina el metamétodo <code>__close</code>.</p>
          <p>Cuando el control sale del bloque donde fue declarada —ya sea por flujo normal, por un <code>return</code>, un <code>break</code> o incluso porque ocurrió un error—, Lua invoca automáticamente <code>__close(valor, err)</code> en <strong>orden inverso al de declaración</strong>, garantizando limpieza determinística (similar a <code>defer</code> en Go o <code>with</code> en Python).</p>
        `,
        quiz: {
          question: '¿Qué metamétodo debe tener un objeto asignado a una variable declarada con <close>?',
          options: [
            '__gc',
            '__close',
            '__exit'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Lua invoca el metamétodo __close cuando la variable to-be-closed sale de alcance.'
        }
      },
      {
        id: '3.4',
        number: '3.4',
        title: '3.4 – Expressions',
        duration: '5 min',
        summary: 'Literales, llamadas a función, constructores de tablas y combinación mediante operadores.',
        code: `local expr = (10 + 5) * 2
print("Resultado de expresión:", expr)`,
        content: `
          <p>Las expresiones son las construcciones que producen valores: literales numéricos o textuales, variables, definiciones de funciones anónimas, constructores de tablas, llamadas a funciones y combinaciones mediante operadores aritméticos, bit a bit, relacionales, lógicos, de concatenación y de longitud.</p>
        `,
        quiz: {
          question: '¿Cuál de los siguientes elementos NO es una expresión válida en Lua?',
          options: [
            'Una función anónima: function(x) return x end',
            'Un constructor de tabla: { 1, 2, 3 }',
            'Una sentencia de bucle: while true do end'
          ],
          correctIndex: 2,
          explanation: '¡Exacto! while...do...end es una sentencia (statement), no una expresión.'
        }
      },
      {
        id: '3.4.1',
        number: '3.4.1',
        title: '3.4.1 – Arithmetic Operators',
        duration: '7 min',
        summary: 'Operadores +, -, *, /, // (división entera), % (módulo), ^ (potencia) y preservación de enteros vs flotantes.',
        code: `print("División flotante (7 / 2):", 7 / 2)
print("División entera (7 // 2):", 7 // 2)
print("Módulo (7 % 2):", 7 % 2)
print("Potencia (2 ^ 3):", 2 ^ 3)`,
        content: `
          <p>Lua soporta suma (<code>+</code>), resta (<code>-</code>), multiplicación (<code>*</code>), división flotante (<code>/</code>), división entera hacia menos infinito (<code>//</code>), módulo (<code>%</code>), exponenciación (<code>^</code>) y negación unaria (<code>-</code>).</p>
          <p>La división flotante <code>/</code> y la potencia <code>^</code> siempre convierten sus operandos a flotante y devuelven un <code>float</code>. El resto de operadores conservan el subtipo <code>integer</code> si ambos operandos son enteros.</p>
        `,
        quiz: {
          question: '¿Qué operador realiza una división entera (floor division) en Lua?',
          options: [
            '/',
            '//',
            'div'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! El operador // realiza división entera redondeando hacia menos infinito.'
        }
      },
      {
        id: '3.4.2',
        number: '3.4.2',
        title: '3.4.2 – Bitwise Operators',
        duration: '6 min',
        summary: 'Operaciones a nivel de bits sobre enteros: AND (&), OR (|), XOR/NOT (~), desplazamientos << y >>.',
        code: `print("5 & 3 (AND):", 5 & 3)
print("5 | 2 (OR):", 5 | 2)
print("1 << 4 (Shift izq):", 1 << 4)`,
        content: `
          <p>Lua incluye operadores nativos a nivel de bits que operan sobre todos los bits de su representación entera (64 bits por defecto):</p>
          <ul>
            <li><code>&amp;</code>: AND bit a bit.</li>
            <li><code>|</code>: OR inclusivo bit a bit.</li>
            <li><code>~</code>: XOR exclusivo binario, o NOT bit a bit cuando se usa como operador unario.</li>
            <li><code>&lt;&lt;</code> y <code>&gt;&gt;</code>: Desplazamiento lógico a la izquierda y a la derecha rellenando con ceros.</li>
          </ul>
        `,
        quiz: {
          question: '¿Qué operador realiza la operación XOR (o NOT unario) bit a bit en Lua?',
          options: [
            '^',
            '~',
            '!='
          ],
          correctIndex: 1,
          explanation: '¡Exacto! En Lua ^ es exponenciación, mientras que ~ es XOR binario y NOT unario bit a bit.'
        }
      },
      {
        id: '3.4.3',
        number: '3.4.3',
        title: '3.4.3 – Coercions and Conversions',
        duration: '6 min',
        summary: 'Conversión automática entre cadenas numéricas y números, y conversiones explícitas con tonumber() y tostring().',
        code: `print("Suma con coerción:", "10" + 5)
print("Concatenación con coerción:", "Nivel " .. 5)
print("Explícito:", tonumber("FF", 16))`,
        content: `
          <p>Lua realiza conversiones automáticas (<em>coercions</em>) en dos escenarios principales: cuando una operación aritmética recibe una cadena que representa un número válido, y cuando el operador de concatenación <code>..</code> recibe un número (que se convierte a cadena).</p>
          <p>Importante: <strong>los operadores relacionales (<code>==</code>, <code>&lt;</code>) nunca hacen coerción</strong>; por eso <code>"10" == 10</code> es siempre <code>false</code>. Para conversiones seguras y controladas usa <code>tonumber(e [, base])</code> y <code>tostring(v)</code>.</p>
        `,
        quiz: {
          question: '¿Qué devuelve la expresión "10" == 10 en Lua?',
          options: [
            'true, porque Lua convierte el texto a número automáticamente.',
            'false, porque el operador == no realiza coerción entre tipos distintos.',
            'Un error de ejecución.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Valores de distintos tipos nunca son iguales con == en Lua.'
        }
      },
      {
        id: '3.4.4',
        number: '3.4.4',
        title: '3.4.4 – Relational Operators',
        duration: '6 min',
        summary: 'Comparaciones ==, ~= (distinto), <, >, <=, >= y semántica de identidad para tablas y funciones.',
        code: `local t1 = { a = 1 }
local t2 = { a = 1 }
local t3 = t1
print("t1 == t2 (distinta identidad):", t1 == t2)
print("t1 == t3 (misma referencia):", t1 == t3)
print("10 ~= 20:", 10 ~= 20)`,
        content: `
          <p>Los operadores relacionales de Lua son <code>==</code> (igual), <code>~=</code> (distinto), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code> y <code>&gt;=</code>, y siempre devuelven un valor booleano.</p>
          <p>Las tablas, userdata y funciones se comparan por <strong>identidad (referencia)</strong>: dos tablas distintas con exactamente el mismo contenido no son iguales con <code>==</code> a menos que definan el metamétodo <code>__eq</code>.</p>
        `,
        quiz: {
          question: '¿Cómo se escribe el operador "distinto de" (desigualdad) en Lua?',
          options: [
            '!=',
            '~=',
            '<>'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! En Lua la desigualdad se escribe con virgulilla e igual: ~=.'
        }
      },
      {
        id: '3.4.5',
        number: '3.4.5',
        title: '3.4.5 – Logical Operators',
        duration: '7 min',
        summary: 'Evaluación en cortocircuito de and, or y not, y el patrón idiomático de valores por defecto.',
        code: `local nombreUsuario = nil
local visible = nombreUsuario or "Invitado"
print("Usuario:", visible)

-- Ternario idiomático en Lua:
local edad = 20
local estado = (edad >= 18) and "Mayor" or "Menor"
print("Estado:", estado)`,
        content: `
          <p>Los operadores lógicos son <code>and</code>, <code>or</code> y <code>not</code>. Al igual que las estructuras de control, consideran falsos únicamente a <code>false</code> y <code>nil</code>.</p>
          <p>Tanto <code>and</code> como <code>or</code> usan <strong>evaluación en cortocircuito</strong> y devuelven el propio operando que determinó el resultado (no necesariamente un booleano): <code>x or default</code> devuelve <code>x</code> si es verdadero, o <code>default</code> en caso contrario.</p>
        `,
        quiz: {
          question: '¿Qué devuelve la expresión: nil or "Por defecto" en Lua?',
          options: [
            'true',
            '"Por defecto"',
            'nil'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! El operador "or" devuelve el primer operando si es verdadero, o el segundo operando si el primero es falso/nil.'
        }
      },
      {
        id: '3.4.6',
        number: '3.4.6',
        title: '3.4.6 – Concatenation',
        duration: '5 min',
        summary: 'El operador .. para unir cadenas y números, y el metamétodo __concat.',
        code: `local saludo = "Hola" .. " " .. "Lua " .. 5.5
print(saludo)`,
        content: `
          <p>El operador de concatenación de cadenas en Lua se denota mediante dos puntos consecutivos (<code>..</code>). Si ambos operandos son cadenas o números, se convierten a cadena y se concatenan. De lo contrario, Lua invoca el metamétodo <code>__concat</code>. Como las cadenas en Lua son inmutables, para concatenar miles de fragmentos en un bucle se recomienda usar <code>table.concat()</code>.</p>
        `,
        quiz: {
          question: '¿Qué operador se utiliza en Lua para concatenar dos cadenas de texto?',
          options: [
            '+',
            '..',
            '&'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! El operador .. concatena cadenas en Lua.'
        }
      },
      {
        id: '3.4.7',
        number: '3.4.7',
        title: '3.4.7 – The Length Operator',
        duration: '7 min',
        summary: 'El operador unario # sobre cadenas (bytes) y secuencias en tablas (frontera sin huecos nil).',
        code: `local texto = "Lua"
local lista = { "a", "b", "c", "d" }
print("Bytes en texto:", #texto)
print("Elementos en lista:", #lista)`,
        content: `
          <p>El operador de longitud se denota mediante el prefijo <code>#</code>. Sobre una cadena, devuelve su longitud en bytes. Sobre una tabla sin metamétodo <code>__len</code>, devuelve una <strong>frontera (border)</strong>: un índice entero <code>n</code> tal que <code>t[n] ~= nil</code> y <code>t[n + 1] == nil</code>. Por ello, las listas secuenciales en Lua deben evitar huecos <code>nil</code> intermedios si se va a consultar <code>#lista</code>.</p>
        `,
        quiz: {
          question: '¿Qué devuelve #t cuando t = {10, 20, 30}?',
          options: [
            '2',
            '3',
            '4'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Como los índices en Lua empiezan en 1, #t devuelve 3.'
        }
      },
      {
        id: '3.4.8',
        number: '3.4.8',
        title: '3.4.8 – Precedence',
        duration: '6 min',
        summary: 'Jerarquía de precedencia de operadores (de ^ y unarios hasta or) y asociatividad a la derecha de ^ y ..',
        code: `-- ^ y .. asocian a la derecha; el resto a la izquierda
print("2 ^ 3 ^ 2 =", 2 ^ 3 ^ 2) -- equivale a 2 ^ (3 ^ 2) = 512`,
        content: `
          <p>De mayor a menor prioridad, la precedencia de operadores en Lua es:</p>
          <ol class="list-decimal pl-6 space-y-1 text-zinc-300 mb-4">
            <li><code>^</code> (exponenciación — asocia a la derecha)</li>
            <li>Operadores unarios: <code>not</code>, <code>#</code>, <code>-</code>, <code>~</code></li>
            <li><code>*</code>, <code>/</code>, <code>//</code>, <code>%</code></li>
            <li><code>+</code>, <code>-</code></li>
            <li><code>..</code> (concatenación — asocia a la derecha)</li>
            <li><code>&lt;&lt;</code>, <code>&gt;&gt;</code></li>
            <li><code>&amp;</code>, <code>~</code> (XOR), <code>|</code></li>
            <li><code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>~=</code>, <code>==</code></li>
            <li><code>and</code> y finalmente <code>or</code></li>
          </ol>
        `,
        quiz: {
          question: '¿Cuáles son los únicos dos operadores binarios en Lua que son asociativos por la derecha?',
          options: [
            '+ y *',
            '^ (potencia) y .. (concatenación)',
            'and y or'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! Tanto la exponenciación (^) como la concatenación (..) son asociativos a la derecha.'
        }
      },
      {
        id: '3.4.9',
        number: '3.4.9',
        title: '3.4.9 – Table Constructors',
        duration: '7 min',
        summary: 'Creación de tablas híbridas: listas indexadas desde 1, registros nombre = valor y claves dinámicas [expr] = valor.',
        code: `local claveDinamica = "nivel_max"
local juego = {
  "Espada",
  "Escudo",
  titulo = "Aventura Lua",
  [claveDinamica] = 50
}
print(juego[1], juego.titulo, juego.nivel_max)`,
        content: `
          <p>Los constructores de tablas son expresiones que crean una nueva tabla cada vez que se evalúan. Permiten mezclar en la misma llave <code>{ ... }</code> elementos secuenciales (asignados automáticamente a índices enteros consecutivos <strong>comenzando en 1</strong>), campos de registro <code>clave = valor</code> y claves arbitrarias entre corchetes <code>[expresion] = valor</code>.</p>
        `,
        quiz: {
          question: 'En un constructor de tabla tipo lista como t = {"rojo", "verde", "azul"}, ¿en qué índice se almacena "rojo"?',
          options: [
            'En el índice 0.',
            'En el índice 1.',
            'En el índice -1.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Por convención en Lua, los índices secuenciales de listas comienzan en 1.'
        }
      },
      {
        id: '3.4.10',
        number: '3.4.10',
        title: '3.4.10 – Function Calls',
        duration: '7 min',
        summary: 'Llamadas estándar f(args), llamadas orientadas a objetos v:metodo(args) y llamadas sin paréntesis con string o tabla.',
        code: `local persona = { nombre = "Elena" }
function persona:saludar()
  print("Hola, soy " .. self.nombre)
end

persona:saludar()`,
        content: `
          <p>En Lua, la sintaxis <code>v:nombre(args)</code> es azúcar sintáctico para <code>v.nombre(v, args)</code>, evaluando <code>v</code> una sola vez y pasándolo como primer argumento oculto (<code>self</code>).</p>
          <p>Además, si una función recibe un único argumento que es una <strong>cadena literal</strong> o un <strong>constructor de tabla</strong>, los paréntesis son opcionales: <code>print "Hola"</code> o <code>configurar { debug = true }</code>.</p>
        `,
        quiz: {
          question: '¿A qué llamada equivale exactamente nave:disparar(5)?',
          options: [
            'nave.disparar(nave, 5)',
            'nave.disparar(5, nave)',
            'disparar(nave)'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! El operador dos puntos (:) pasa el propio objeto receptor como primer argumento (self).'
        }
      },
      {
        id: '3.4.11',
        number: '3.4.11',
        title: '3.4.11 – Function Definitions',
        duration: '7 min',
        summary: 'Funciones anónimas, azúcar sintáctico local function f(), parámetro oculto self y funciones variádicas (...).',
        code: `local function sumarTodo(...)
  local args = { ... }
  local total = 0
  for i = 1, #args do
total = total + args[i]
  end
  return total
end

print("Suma variádica:", sumarTodo(10, 20, 30, 40))`,
        content: `
          <p>Las definiciones de función son expresiones ejecutables que producen un valor de tipo <code>function</code> (un <em>closure</em>). La forma <code>local function f(x) ... end</code> se expande a <code>local f; f = function(x) ... end</code>, permitiendo que la función pueda llamarse recursivamente a sí misma sin problemas de alcance.</p>
          <p>Las funciones que terminan su lista de parámetros con tres puntos (<code>...</code>) son <strong>variádicas</strong> y pueden recoger todos los argumentos extra mediante la expresión <code>...</code>.</p>
        `,
        quiz: {
          question: '¿Qué símbolo se coloca en la lista de parámetros para definir una función variádica en Lua?',
          options: [
            '*args',
            '...',
            '[]'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Los tres puntos (...) indican una función variádica y actúan como expresión de lista de argumentos.'
        }
      },
      {
        id: '3.4.12',
        number: '3.4.12',
        title: '3.4.12 – Lists of Expressions, Multiple Results, and Adjustment',
        duration: '7 min',
        summary: 'Cómo Lua ajusta múltiples retornos cuando una llamada está al final de una lista vs entre paréntesis (f()).',
        code: `local function par()
  return "A", "B"
end

print("Al final de lista:", par())
print("Forzado a 1 resultado con ():", (par()))`,
        content: `
          <p>Tanto las llamadas a funciones como las expresiones variádicas (<code>...</code>) pueden producir múltiples resultados. Cuando aparecen como el <strong>último elemento</strong> de una lista de expresiones (en un <code>return</code>, constructor de tabla <code>{f()}</code> o lista de argumentos), todos sus resultados se expanden. Si aparecen en medio o se encierran entre paréntesis adicionales <code>(f())</code>, Lua los ajusta estrictamente a <strong>un único resultado</strong>.</p>
        `,
        quiz: {
          question: 'Si la función f() devuelve (10, 20, 30), ¿cuántos valores produce la expresión (f()) envuelta entre paréntesis extra?',
          options: [
            'Los tres valores: 10, 20, 30.',
            'Únicamente el primer valor: 10.',
            'nil.'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! Envolver una llamada multirretorno entre paréntesis (f()) fuerza el ajuste a exactamente 1 resultado.'
        }
      }
    ]
  },
  {
    id: 'mod-4',
    number: '04',
    title: '4 – The Application Program Interface',
    subtitle: 'Interoperabilidad con C: pila virtual, C closures, Registry, errores y yields.',
    accentColor: 'border-sky-500',
    badge: { icon: '🔌', name: 'Ingeniero C-API', desc: 'Dominaste toda la arquitectura de interoperabilidad entre C y Lua.' },
    lessons: [
      {
        id: '4',
        number: '4',
        title: '4 – The Application Program Interface (Visión General)',
        duration: '6 min',
        summary: 'lua.h, el estado opaco lua_State *L y la comunicación sin punteros directos entre C y Lua.',
        code: `-- En C (#include "lua.h"):
-- lua_State *L = luaL_newstate();
-- Toda comunicación pasa por la pila virtual de L
print("C-API de Lua 5.5: puente limpio entre C y Lua")`,
        content: `
          <p>La API de Lua es el conjunto de funciones y tipos en C (declarados en <code>lua.h</code>) que permiten al programa anfitrión ejecutar código Lua, leer/escribir variables globales y registrar funciones C invocables desde scripts Lua. Toda la API es completamente reentrante y no utiliza variables globales en C: todo el estado reside en la estructura opaca <code>lua_State *L</code>.</p>
        `,
        quiz: {
          question: '¿Qué estructura opaca en C encapsula todo el estado de ejecución de un intérprete Lua?',
          options: [
            'lua_State *L',
            'lua_Engine *E',
            'void *main'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! lua_State *L contiene la pila, variables globales y estado de ejecución completo.'
        }
      },
      {
        id: '4.1',
        number: '4.1',
        title: '4.1 – The Stack',
        duration: '7 min',
        summary: 'Pila LIFO entre C y Lua, índices positivos desde el fondo (1) y negativos desde el tope (-1).',
        code: `-- Modelo mental de la Pila C-API:
-- Índice  3 (o -1): "resultado"  <-- Tope de pila
-- Índice  2 (o -2): 42
-- Índice  1 (o -3): "clave"      <-- Fondo de pila
print("Índice -1 = tope de pila | Índice 1 = fondo")`,
        content: `
          <p>Para resolver las diferencias entre los tipos dinámicos recolectados por basura de Lua y los tipos estáticos de C, ambos lenguajes intercambian datos a través de una <strong>pila virtual (LIFO)</strong>.</p>
          <p>Cada ranura de la pila puede contener cualquier valor de Lua. Los <strong>índices positivos</strong> comienzan en <code>1</code> en el fondo de la pila y crecen hacia arriba; los <strong>índices negativos</strong> comienzan en <code>-1</code> en el tope (cima) y decrecen hacia el fondo.</p>
        `,
        quiz: {
          question: 'En la pila de la C-API de Lua, ¿qué posición señala el índice negativo -1?',
          options: [
            'El fondo de la pila.',
            'El tope (último elemento apilado).',
            'Un error de memoria.'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! El índice -1 siempre apunta al elemento situado en la cima de la pila.'
        }
      },
      {
        id: '4.1.1',
        number: '4.1.1',
        title: '4.1.1 – Stack Size',
        duration: '5 min',
        summary: 'Garantía mínima de LUA_MINSTACK (20 ranuras) y verificación con lua_checkstack().',
        code: `-- Siempre que una función C vaya a apilar muchos elementos:
-- if (!lua_checkstack(L, extra)) { /* manejar desbordamiento */ }
print("LUA_MINSTACK garantiza al menos 20 espacios libres en la pila")`,
        content: `
          <p>Cuando Lua llama a una función en C, garantiza que existen al menos <code>LUA_MINSTACK</code> (normalmente 20) ranuras libres en la pila para trabajar con comodidad. Si tu función C necesita apilar más elementos (por ejemplo, dentro de un bucle), debe llamar previamente a <code>lua_checkstack(L, n)</code> para ampliar el espacio disponible de forma segura.</p>
        `,
        quiz: {
          question: '¿Qué función de la C-API debe llamarse antes de apilar una gran cantidad de elementos en la pila?',
          options: [
            'lua_checkstack(L, n)',
            'malloc(1024)',
            'lua_clear()'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! lua_checkstack verifica y amplía el espacio disponible en la pila virtual.'
        }
      },
      {
        id: '4.1.2',
        number: '4.1.2',
        title: '4.1.2 – Valid and Acceptable Indices',
        duration: '6 min',
        summary: 'Diferencia entre índices válidos, pseudo-índices (Registry/Upvalues) e índices aceptables (LUA_TNONE).',
        code: `-- lua_type(L, idx) devuelve LUA_TNONE si idx es aceptable pero vacío
print("Índices aceptables evitan comprobaciones redundantes del tope")`,
        content: `
          <p>Un <strong>índice válido</strong> apunta a un elemento real dentro de la pila (entre <code>1</code> y el tope actual) o es un <em>pseudo-índice</em> (como <code>LUA_REGISTRYINDEX</code> o <code>lua_upvalueindex(i)</code>).</p>
          <p>Un <strong>índice aceptable</strong> es cualquier índice válido o cualquier posición por encima del tope hasta el espacio reservado de la pila; las funciones de consulta tratan las posiciones vacías por encima del tope como si contuvieran el tipo especial <code>LUA_TNONE</code>.</p>
        `,
        quiz: {
          question: '¿Qué tipo devuelve lua_type() cuando consulta un índice aceptable situado por encima del tope actual de la pila?',
          options: [
            'LUA_TNIL',
            'LUA_TNONE',
            'LUA_TSTRING'
          ],
          correctIndex: 1,
          explanation: '¡Exacto! LUA_TNONE distingue una posición vacía fuera de la pila de un valor nil apilado.'
        }
      },
      {
        id: '4.1.3',
        number: '4.1.3',
        title: '4.1.3 – Pointers to Strings',
        duration: '6 min',
        summary: 'Regla crítica de seguridad: los punteros const char* devueltos por lua_tostring son válidos solo mientras el valor siga en la pila.',
        code: `-- Regla de oro en C:
-- Nunca hagas lua_pop(L, 1) antes de terminar de usar el const char*
print("Nunca desapiles una cadena mientras sigas usando su puntero en C")`,
        content: `
          <p>Al llamar a <code>lua_tolstring</code> o <code>lua_tostring</code>, Lua devuelve un puntero interno <code>const char *</code> directamente a su tabla de cadenas interna (terminado en <code>\\0</code>, aunque puede contener ceros intermedios).</p>
          <p><strong>Advertencia de seguridad:</strong> Lua no garantiza que ese puntero siga siendo válido una vez que el valor correspondiente sea eliminado de la pila, ya que el Garbage Collector podría recolectar la cadena.</p>
        `,
        quiz: {
          question: '¿Hasta cuándo garantiza Lua la validez de un puntero const char* obtenido con lua_tostring()?',
          options: [
            'Para siempre, hasta que se cierre el programa.',
            'Únicamente mientras el valor correspondiente permanezca en la pila de Lua.',
            'Solo durante 1 milisegundo.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Si desapilas la cadena antes de terminar de leer el puntero, el GC puede liberar esa memoria.'
        }
      },
      {
        id: '4.2',
        number: '4.2',
        title: '4.2 – C Closures',
        duration: '6 min',
        summary: 'Asociación de estado privado (upvalues) a funciones en C con lua_pushcclosure y lua_upvalueindex.',
        code: `-- En C: lua_pushcclosure(L, mi_funcion_c, num_upvalues)
-- Acceso dentro de C: lua_upvalueindex(1)
print("C Closures: funciones nativas con upvalues privados")`,
        content: `
          <p>Cuando se registra una función en C mediante <code>lua_pushcclosure(L, fn, n)</code>, se pueden asociar hasta 255 valores de Lua (<em>upvalues</em>) que quedan ligados a esa instancia de función C. Dentro de la función C, estos valores se leen y modifican usando el pseudo-índice <code>lua_upvalueindex(i)</code>.</p>
        `,
        quiz: {
          question: '¿Qué macro se utiliza en C para obtener el pseudo-índice del i-ésimo upvalue de una C Closure?',
          options: [
            'lua_upvalueindex(i)',
            'lua_getglobal(i)',
            'lua_self(i)'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! lua_upvalueindex(i) devuelve el pseudo-índice del upvalue correspondiente (rango 1..256).'
        }
      },
      {
        id: '4.3',
        number: '4.3',
        title: '4.3 – Registry',
        duration: '6 min',
        summary: 'Tabla predefinida LUA_REGISTRYINDEX exclusiva para código C, luaL_ref y raíces del Garbage Collector.',
        code: `-- LUA_REGISTRYINDEX almacena referencias persistentes desde C
-- Incluye LUA_RIDX_MAINTHREAD y LUA_RIDX_GLOBALS (_G)
print("El Registry protege objetos C frente al Garbage Collector")`,
        content: `
          <p>Lua proporciona el <strong>Registry (Registro)</strong>, una tabla global predefinida accesible únicamente desde código C mediante el pseudo-índice <code>LUA_REGISTRYINDEX</code>. Todo objeto almacenado en el Registro es considerado una raíz viva por el Garbage Collector.</p>
          <p>Contiene dos entradas predefinidas bajo índices enteros: <code>LUA_RIDX_MAINTHREAD</code> (el hilo principal) y <code>LUA_RIDX_GLOBALS</code> (el entorno global por defecto).</p>
        `,
        quiz: {
          question: '¿Quién puede acceder directamente a la tabla Registry (LUA_REGISTRYINDEX)?',
          options: [
            'Cualquier script Lua mediante _G.Registry.',
            'Exclusivamente código C a través de la C-API (y Lua solo si usa la librería debug).',
            'Solo los archivos JSON.'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! El Registry es un espacio privado para que bibliotecas en C guarden estado persistente.'
        }
      },
      {
        id: '4.4',
        number: '4.4',
        title: '4.4 – Error Handling in C',
        duration: '6 min',
        summary: 'Mecanismo longjmp / setjmp interno, lua_error, lua_pcall y función de pánico (lua_atpanic).',
        code: `-- En C: lua_pcall(L, nargs, nresults, msgh) captura errores sin abortar el host
print("lua_pcall protege al programa anfitrión en C de errores en scripts Lua")`,
        content: `
          <p>Internamente, Lua utiliza <code>setjmp</code> y <code>longjmp</code> de C (o excepciones de C++ si se compila como C++) para implementar el manejo de errores. Cuando un código C llama a Lua mediante <code>lua_pcall</code>, crea un punto de recuperación protegido. Si ocurre un error no protegido fuera de un <code>lua_pcall</code>, Lua invoca la <em>función de pánico</em> registrada con <code>lua_atpanic</code> antes de abortar el proceso anfitrión.</p>
        `,
        quiz: {
          question: '¿Qué mecanismo estándar de C utiliza Lua internamente para propagar errores?',
          options: [
            'setjmp y longjmp',
            'fork y exec',
            'printf y scanf'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! Lua utiliza setjmp/longjmp en C (o try/catch si se compila como C++).'
        }
      },
      {
        id: '4.4.1',
        number: '4.4.1',
        title: '4.4.1 – Status Codes',
        duration: '6 min',
        summary: 'Significado de LUA_OK (0), LUA_ERRRUN, LUA_ERRMEM, LUA_ERRERR, LUA_ERRSYNTAX, LUA_YIELD y LUA_ERRFILE.',
        code: `-- Códigos de retorno de lua_pcall y luaL_loadfile:
-- LUA_OK (0), LUA_ERRRUN, LUA_ERRSYNTAX, LUA_ERRMEM, LUA_ERRERR, LUA_YIELD
print("LUA_OK == 0 indica ejecución exitosa sin errores")`,
        content: `
          <p>Las funciones protegidas de la API devuelven uno de estos códigos enteros de estado:</p>
          <ul>
            <li><code>LUA_OK (0)</code>: Ejecución o compilación exitosa sin errores.</li>
            <li><code>LUA_ERRRUN</code>: Error en tiempo de ejecución.</li>
            <li><code>LUA_ERRSYNTAX</code>: Error de sintaxis durante la precompilación o formato inválido en un chunk binario.</li>
            <li><code>LUA_ERRMEM</code>: Error de asignación de memoria (no invoca el <em>message handler</em>).</li>
            <li><code>LUA_ERRERR</code>: Error ocurrido mientras se ejecutaba el propio <em>message handler</em>.</li>
            <li><code>LUA_YIELD</code>: El hilo (corrutina) se ha suspendido mediante yield.</li>
            <li><code>LUA_ERRFILE</code>: Error relacionado con apertura o lectura de archivos.</li>
          </ul>
        `,
        quiz: {
          question: '¿Qué código de estado devuelve lua_pcall() cuando el script Lua se ejecuta sin ningún error?',
          options: [
            'LUA_OK (0)',
            'LUA_ERRRUN',
            'LUA_YIELD'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! LUA_OK (0) indica éxito total.'
        }
      },
      {
        id: '4.5',
        number: '4.5',
        title: '4.5 – Handling Yields in C',
        duration: '6 min',
        summary: 'Continuaciones en C con lua_callk, lua_pcallk, lua_yieldk y el tipo lua_KFunction.',
        code: `-- lua_pcallk y lua_yieldk permiten que una corrutina haga yield atravesando funciones C
print("Las funciones de continuación (lua_KFunction) preservan el estado al reanudar")`,
        content: `
          <p>En C estándar no es posible suspender el medio de una función C mediante <code>longjmp</code> y reanudarla exactamente en la misma línea más tarde. Para permitir que una corrutina haga <code>yield</code> mientras atraviesa una llamada C, Lua ofrece <code>lua_yieldk</code>, <code>lua_callk</code> y <code>lua_pcallk</code>, donde se pasa una <strong>función de continuación (<code>lua_KFunction</code>)</strong> y un contexto entero <code>lua_KContext</code> que Lua invocará al reanudar la corrutina.</p>
        `,
        quiz: {
          question: '¿Qué mecanismo permite que una corrutina realice un yield a través de una función escrita en C?',
          options: [
            'Funciones de continuación (lua_KFunction) con lua_yieldk / lua_pcallk.',
            'Reiniciar todo el estado lua_State desde cero.',
            'No existe forma alguna de hacer yield con C en la pila.'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! Las funciones de continuación lua_KFunction permiten reanudar la lógica tras un yield.'
        }
      },
      {
        id: '4.6',
        number: '4.6',
        title: '4.6 – Functions and Types',
        duration: '6 min',
        summary: 'Tipos fundamentales de C (lua_Integer, lua_Number, lua_CFunction) y notación de efecto en pila [-o, +p, x].',
        code: `-- Notación estándar del manual C-API: [-o, +p, x]
-- o = elementos desapilados, p = elementos apilados, x = errores posibles
print("lua_Integer (64-bit int) y lua_Number (double) son los tipos numéricos base")`,
        content: `
          <p>En el manual de la C-API, cada función documenta su impacto sobre la pila mediante el indicador <code>[-o, +p, x]</code>: <code>o</code> indica cuántos elementos extrae de la pila, <code>p</code> cuántos nuevos apila y <code>x</code> si puede lanzar errores (<code>m</code> por memoria, <code>e</code> por cualquier error, <code>v</code> por error explícito, o <code>–</code> si nunca lanza errores).</p>
          <p>Los tipos numéricos se abstraen como <code>lua_Integer</code> (por defecto <code>long long</code> de 64 bits) y <code>lua_Number</code> (por defecto <code>double</code>).</p>
        `,
        quiz: {
          question: 'En la notación de pila [-2, +1, e] de una función de la C-API, ¿qué significan -2 y +1?',
          options: [
            'Desapila 2 elementos de la pila y apila 1 nuevo resultado.',
            'Resta 2 segundos al temporizador.',
            'Crea 2 variables globales y borra 1.'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! -2 indica los elementos consumidos del tope y +1 el elemento apilado como resultado.'
        }
      },
      {
        id: '4.7',
        number: '4.7',
        title: '4.7 – The Debug Interface',
        duration: '6 min',
        summary: 'Introspección de marcos de pila (lua_Debug, lua_getstack), locales, upvalues y hooks en C.',
        code: `-- lua_sethook permite interceptar eventos LUA_HOOKCALL, LUA_HOOKRET y LUA_HOOKLINE
print("Interfaz Debug C-API: base de profilers, depuradores y límites de instrucciones")`,
        content: `
          <p>Lua carece de un depurador integrado por defecto, pero expone una completa <strong>interfaz de depuración en C</strong> mediante la estructura <code>lua_Debug</code> y funciones como <code>lua_getstack</code>, <code>lua_getinfo</code>, <code>lua_getlocal</code>, <code>lua_getupvalue</code> y <code>lua_sethook</code> (que permite ejecutar un callback cada vez que se llama a una función, se retorna o se ejecutan <em>N</em> instrucciones de bytecode).</p>
        `,
        quiz: {
          question: '¿Qué función de la C-API permite instalar un gancho (hook) para interceptar llamadas o conteo de instrucciones?',
          options: [
            'lua_sethook',
            'lua_pushstring',
            'lua_newtable'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! lua_sethook instala hooks de depuración o control de tiempo/instrucciones en tiempo de ejecución.'
        }
      }
    ]
  },
  {
    id: 'mod-5',
    number: '05',
    title: '5 – The Auxiliary Library',
    subtitle: 'Biblioteca auxiliar lauxlib.h: validación de argumentos, buffers y userdata.',
    accentColor: 'border-cyan-400',
    badge: { icon: '🧰', name: 'Constructor lauxlib', desc: 'Dominaste las herramientas de alto nivel de lauxlib.h.' },
    lessons: [
      {
        id: '5',
        number: '5',
        title: '5 – The Auxiliary Library (Visión General)',
        duration: '5 min',
        summary: 'Propósito de lauxlib.h (prefijo luaL_): utilidades prácticas construidas únicamente sobre la API pública de Lua.',
        code: `-- lauxlib.h usa únicamente funciones públicas de lua.h
-- Todas sus funciones comienzan con el prefijo luaL_
print("Biblioteca Auxiliar (lauxlib.h): productividad y seguridad en C")`,
        content: `
          <p>La <strong>Biblioteca Auxiliar</strong> (definida en <code>lauxlib.h</code>, con prefijo <code>luaL_</code>) ofrece funciones de alto nivel para las tareas más repetitivas al escribir extensiones en C: comprobar tipos de argumentos, generar mensajes de error descriptivos con número de línea, cargar archivos y construir cadenas de manera eficiente.</p>
        `,
        quiz: {
          question: '¿Qué prefijo identificativo llevan todas las funciones y tipos de la Biblioteca Auxiliar (lauxlib.h)?',
          options: [
            'luaX_',
            'luaL_',
            'aux_'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Todas las definiciones de lauxlib.h llevan el prefijo luaL_.'
        }
      },
      {
        id: '5.1',
        number: '5.1',
        title: '5.1 – Functions and Types',
        duration: '8 min',
        summary: 'luaL_checkstring, luaL_checkudata, luaL_newmetatable, luaL_Buffer y luaL_Reg.',
        code: `-- Patrón típico en C con lauxlib:
-- luaL_newmetatable(L, "MiVector2D");
-- luaL_setfuncs(L, vector_funcs, 0);
print("luaL_Buffer evita fragmentar memoria al concatenar en C")`,
        content: `
          <p>Entre las primitivas más importantes de <code>lauxlib.h</code> destacan:</p>
          <ul>
            <li><strong>Validación de argumentos:</strong> <code>luaL_checkstring</code>, <code>luaL_checkinteger</code>, <code>luaL_checktype</code> y <code>luaL_optnumber</code> comprueban el tipo en la pila y lanzan automáticamente un error formateado si no coincide.</li>
            <li><strong>Gestión segura de Userdata:</strong> <code>luaL_newmetatable(L, tname)</code> crea y registra una metatable única en el Registry con <code>__name = tname</code>, y <code>luaL_checkudata(L, arg, tname)</code> verifica en tiempo de ejecución que un userdata pertenece realmente a ese tipo.</li>
            <li><strong>Buffers de cadenas (<code>luaL_Buffer</code>):</strong> Mediante <code>luaL_buffinit</code>, <code>luaL_addstring</code> y <code>luaL_pushresult</code>, una función en C puede ensamblar cadenas grandes sin crear miles de cadenas intermedias en el recolector de basura.</li>
          </ul>
        `,
        quiz: {
          question: '¿Qué función de lauxlib verifica que un argumento userdata recibido desde Lua posee la metatable registrada bajo un nombre específico?',
          options: [
            'luaL_checkudata',
            'luaL_newstate',
            'luaL_dostring'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! luaL_checkudata garantiza seguridad de tipos al manipular punteros userdata en C.'
        }
      }
    ]
  },
  {
    id: 'mod-6',
    number: '06',
    title: '6 – The Standard Libraries',
    subtitle: 'Todas las librerías estándar: Basic, Coroutine, Package, String, UTF-8, Table, Math, I/O, OS y Debug.',
    accentColor: 'border-blue-400',
    badge: { icon: '📚', name: 'Erudito Estándar', desc: 'Dominaste las 11 secciones de las bibliotecas estándar de Lua 5.5.' },
    lessons: [
      {
        id: '6',
        number: '6',
        title: '6 – The Standard Libraries (Visión General)',
        duration: '5 min',
        summary: 'Servicios esenciales del núcleo, acceso al exterior (I/O, OS) y algoritmos optimizados en C.',
        code: `print("Librerías disponibles:", type(math), type(string), type(table), type(utf8))`,
        content: `
          <p>Las bibliotecas estándar de Lua están implementadas en C sobre la propia C-API y proveen servicios esenciales del lenguaje, manejo de cadenas, soporte Unicode UTF-8, manipulación de tablas, matemáticas, entrada/salida y depuración.</p>
        `,
        quiz: {
          question: '¿En qué lenguaje están implementadas las bibliotecas estándar oficiales de Lua?',
          options: [
            'En C a través de la propia C-API de Lua.',
            'En Python.',
            'En Assembly x86.'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! Están escritas en C usando la C-API oficial.'
        }
      },
      {
        id: '6.1',
        number: '6.1',
        title: '6.1 – Loading the Libraries in C code',
        duration: '5 min',
        summary: 'Inicialización completa con luaL_openlibs(L) o carga selectiva sandboxed con luaL_requiref.',
        code: `-- En C (#include "lualib.h"):
-- luaL_openlibs(L); // abre todas las librerías estándar
print("En entornos sandbox (como videojuegos) se omiten os e io por seguridad")`,
        content: `
          <p>Un programa anfitrión en C puede abrir todas las bibliotecas estándar con una sola llamada a <code>luaL_openlibs(L)</code> (declarada en <code>lualib.h</code>), o cargar solo un subconjunto seguro (por ejemplo, omitiendo <code>os</code> e <code>io</code> en juegos multijugador) mediante <code>luaL_requiref</code>.</p>
        `,
        quiz: {
          question: '¿Qué función en C abre de una sola vez todas las bibliotecas estándar de Lua en un lua_State?',
          options: [
            'luaL_openlibs(L)',
            'lua_close(L)',
            'lua_pushnil(L)'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! luaL_openlibs(L) carga todas las bibliotecas estándar.'
        }
      },
      {
        id: '6.2',
        number: '6.2',
        title: '6.2 – Basic Functions',
        duration: '7 min',
        summary: 'assert, error, getmetatable, setmetatable, next, pairs, ipairs, pcall, xpcall, rawget, rawset, select, tonumber, tostring, type y warn.',
        code: `local t = { a = 10, b = 20 }
local k, v = next(t, nil)
print("Primer par con next():", k, v)
print("select('#', 'x', 'y', 'z'):", 3)`,
        content: `
          <p>La biblioteca básica reside directamente en el entorno global e incluye las funciones fundamentales del lenguaje: <code>assert</code>, <code>collectgarbage</code>, <code>dofile</code>, <code>error</code>, <code>getmetatable</code>, <code>setmetatable</code>, <code>ipairs</code>, <code>pairs</code>, <code>next</code>, <code>load</code>, <code>loadfile</code>, <code>pcall</code>, <code>xpcall</code>, <code>print</code>, <code>rawequal</code>, <code>rawget</code>, <code>rawlen</code>, <code>rawset</code>, <code>select</code>, <code>tonumber</code>, <code>tostring</code>, <code>type</code> y <code>warn</code>.</p>
        `,
        quiz: {
          question: '¿Qué función básica permite recorrer todos los pares clave-valor de una tabla asociativa en un bucle for genérico?',
          options: [
            'pairs(t)',
            'type(t)',
            'assert(t)'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! pairs(t) itera sobre todas las claves de la tabla utilizando next.'
        }
      },
      {
        id: '6.3',
        number: '6.3',
        title: '6.3 – Coroutine Manipulation',
        duration: '6 min',
        summary: 'coroutine.create, resume, yield, wrap, status, running, isyieldable y coroutine.close.',
        code: `local generar = coroutine.wrap(function()
  coroutine.yield("Primer valor")
  return "Segundo valor"
end)
print(generar())
print(generar())`,
        content: `
          <p>Agrupadas en la tabla <code>coroutine</code>, destacan <code>coroutine.create</code>, <code>coroutine.resume</code>, <code>coroutine.yield</code>, <code>coroutine.wrap</code> (que devuelve una función normal que reanuda la corrutina cada vez que se llama), <code>coroutine.status</code>, <code>coroutine.isyieldable</code> y <code>coroutine.close</code> (que cierra la corrutina ejecutando sus variables <code>&lt;close&gt;</code> pendientes).</p>
        `,
        quiz: {
          question: '¿Qué función cierra una corrutina suspendida y ejecuta los metamétodos __close de sus variables to-be-closed?',
          options: [
            'coroutine.close(co)',
            'coroutine.status(co)',
            'coroutine.running()'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! coroutine.close() limpia y cierra los recursos asociados a la corrutina.'
        }
      },
      {
        id: '6.4',
        number: '6.4',
        title: '6.4 – Modules',
        duration: '7 min',
        summary: 'El sistema de módulos require(modname), caché package.loaded, rutas package.path / cpath y package.searchers.',
        code: `-- require("modulo") consulta primero package.loaded["modulo"]
-- Si ya fue cargado, devuelve la instancia cacheada al instante
print("Rutas de búsqueda Lua:", type(package))`,
        content: `
          <p>La biblioteca <code>package</code> gestiona la carga de módulos mediante <code>require(modname)</code>. Al llamar a <code>require</code>, Lua verifica primero si el módulo ya existe en <code>package.loaded[modname]</code>; si está presente, retorna ese valor inmediatamente sin volver a ejecutar el archivo.</p>
          <p>Si no está cargado, recorre la lista de buscadores en <code>package.searchers</code> (precargados en <code>package.preload</code>, archivos Lua en <code>package.path</code> y bibliotecas dinámicas C en <code>package.cpath</code>).</p>
        `,
        quiz: {
          question: '¿En qué tabla almacena Lua en caché los módulos ya cargados por require() para no volver a ejecutarlos?',
          options: [
            'package.loaded',
            'string.cache',
            'math.modules'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! package.loaded guarda el resultado de cada módulo cargado por require.'
        }
      },
      {
        id: '6.5',
        number: '6.5',
        title: '6.5 – String Manipulation',
        duration: '6 min',
        summary: 'Métodos de string (byte, char, find, format, gmatch, gsub, len, lower, upper, match, rep, reverse, sub) y metatable compartida.',
        code: `-- Toda cadena comparte una metatable con __index = string
local s = "lua 5.5"
print("Longitud:", #s)`,
        content: `
          <p>La biblioteca <code>string</code> provee manipulación eficiente de cadenas. Además, establece una metatable compartida para todas las cadenas de Lua cuyo campo <code>__index</code> apunta a la tabla <code>string</code>, permitiendo invocar funciones en estilo orientado a objetos como <code>texto:upper()</code> o <code>texto:sub(1, 3)</code>.</p>
        `,
        quiz: {
          question: '¿Por qué es posible escribir ("hola"):upper() directamente sobre una cadena literal en Lua?',
          options: [
            'Porque todas las cadenas comparten una metatable cuyo __index apunta a la librería string.',
            'Porque las cadenas son tablas ocultas.',
            'Porque upper es una palabra reservada.'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! La librería string configura __index = string en la metatable compartida del tipo string.'
        }
      },
      {
        id: '6.5.1',
        number: '6.5.1',
        title: '6.5.1 – Patterns',
        duration: '7 min',
        summary: 'Patrones propios de Lua: clases %a, %d, %s, %w, carácter de escape %, %bxy balanceado y frontera %f[set].',
        code: `-- Patrones en Lua (usan % en lugar de \\):
-- %a = letras, %d = dígitos, %s = espacios, %b() = paréntesis balanceados
print("Patrones Lua: ligeros, rápidos y sin dependencias externas")`,
        content: `
          <p>En lugar de incluir un motor pesado de expresiones regulares POSIX/PCRE (que ocuparía más código que todo el núcleo de Lua), Lua implementa su propio lenguaje de <strong>patrones</strong> compacto y ultrarrápido.</p>
          <ul>
            <li><strong>Clases de caracteres:</strong> <code>%a</code> (letras), <code>%d</code> (dígitos), <code>%l</code> (minúsculas), <code>%u</code> (mayúsculas), <code>%s</code> (espacios), <code>%w</code> (alfanuméricos) y sus mayúsculas (<code>%D</code> = no dígitos) para el complemento.</li>
            <li><strong>Modificadores:</strong> <code>*</code> (0 o más codicioso), <code>+</code> (1 o más codicioso), <code>-</code> (0 o más perezoso), <code>?</code> (0 o 1).</li>
            <li><strong>Exclusivos de Lua:</strong> <code>%bxy</code> empareja subcadenas balanceadas entre <code>x</code> e <code>y</code> (como <code>%b()</code> para paréntesis anidados), y <code>%f[set]</code> detecta transiciones de frontera.</li>
          </ul>
        `,
        quiz: {
          question: '¿Qué carácter utiliza Lua como escape dentro de sus patrones de búsqueda (por ejemplo para representar un dígito)?',
          options: [
            'La barra invertida (\\d)',
            'El signo de porcentaje (%d)',
            'El símbolo dólar ($d)'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Lua utiliza % como carácter mágico en patrones (por ejemplo %d para dígitos y %a para letras).'
        }
      },
      {
        id: '6.5.2',
        number: '6.5.2',
        title: '6.5.2 – Format Strings for Pack and Unpack',
        duration: '6 min',
        summary: 'Serialización binaria nativa con string.pack, string.unpack y string.packsize (< little endian, > big endian).',
        code: `-- Cadenas de formato binario:
-- "<I4f" = Little-endian, entero sin signo de 4 bytes + float IEEE 754
print("string.pack / string.unpack permiten protocolos de red binarios en Lua puro")`,
        content: `
          <p>Las funciones <code>string.pack(fmt, v1, v2, ...)</code>, <code>string.unpack(fmt, s [, pos])</code> y <code>string.packsize(fmt)</code> permiten empaquetar y desempaquetar valores Lua hacia y desde cadenas binarias crudas, ideal para protocolos de red, formatos de archivo y comunicación con hardware.</p>
          <p>Las cadenas de formato controlan la endianness (<code>&lt;</code> little-endian, <code>&gt;</code> big-endian, <code>=</code> nativo) y tipos como <code>b/B</code> (byte), <code>h/H</code> (short), <code>i4/I4</code> (int 32-bit), <code>f</code> (float), <code>d</code> (double) y <code>z</code> (cadena terminada en cero).</p>
        `,
        quiz: {
          question: '¿Qué carácter en el formato de string.pack indica codificación Little-Endian?',
          options: [
            '<',
            '>',
            '@'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! < indica little-endian y > indica big-endian.'
        }
      },
      {
        id: '6.6',
        number: '6.6',
        title: '6.6 – UTF-8 Support',
        duration: '6 min',
        summary: 'La biblioteca utf8: utf8.len, utf8.codes, utf8.codepoint, utf8.char, utf8.offset y utf8.charpattern.',
        code: `-- En Lua, #texto cuenta bytes; utf8.len(texto) cuenta caracteres Unicode
print("La biblioteca utf8 trabaja sobre cadenas estándar sin un tipo string separado")`,
        content: `
          <p>Dado que las cadenas de Lua son secuencias limpias de bytes de 8 bits, el soporte UTF-8 se ofrece mediante la biblioteca <code>utf8</code> sin necesidad de duplicar el tipo string. Incluye <code>utf8.len(s)</code> (cuenta puntos de código reales), <code>utf8.codes(s)</code> (iterador para <code>for p, c in utf8.codes(s)</code>), <code>utf8.char(...)</code>, <code>utf8.codepoint</code> y <code>utf8.offset</code>.</p>
        `,
        quiz: {
          question: '¿Qué función de la biblioteca utf8 cuenta el número real de caracteres Unicode (puntos de código) en una cadena UTF-8?',
          options: [
            'utf8.len(s)',
            'string.bytes(s)',
            'table.count(s)'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! Mientras #s devuelve el número de bytes, utf8.len(s) devuelve la cantidad de caracteres UTF-8.'
        }
      },
      {
        id: '6.7',
        number: '6.7',
        title: '6.7 – Table Manipulation',
        duration: '7 min',
        summary: 'table.insert, table.remove, table.concat, table.move, table.sort, table.pack/unpack y table.create en Lua 5.5.',
        code: `local nums = { 40, 10, 30, 20 }
table.insert(nums, 50)
print("Cantidad tras insert:", #nums)
print("Primer y último:", nums[1], nums[#nums])`,
        content: `
          <p>La biblioteca <code>table</code> provee operaciones optimizadas en C sobre listas secuenciales:</p>
          <ul>
            <li><code>table.insert(list, [pos,] value)</code> y <code>table.remove(list [, pos])</code>: Insertan y eliminan desplazando los elementos superiores.</li>
            <li><code>table.concat(list [, sep [, i [, j]]])</code>: Une una lista de cadenas o números en una sola cadena en tiempo lineal <em>O(n)</em>.</li>
            <li><code>table.sort(list [, comp])</code>: Ordena la lista <em>in-place</em> usando un algoritmo de ordenación rápida estable.</li>
            <li><code>table.move(a1, f, e, t [, a2])</code>: Copia rangos de elementos entre tablas.</li>
            <li><code>table.create(nseq [, nrec])</code> (<strong>novedad de Lua 5.5</strong>): Crea una nueva tabla preasignando memoria para <code>nseq</code> elementos secuenciales y <code>nrec</code> campos asociativos, evitando reasignaciones dinámicas.</li>
          </ul>
        `,
        quiz: {
          question: '¿Qué nueva función de Lua 5.5 permite preasignar capacidad secuencial y asociativa al crear una tabla?',
          options: [
            'table.create(nseq, nrec)',
            'table.alloc()',
            'table.resize()'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! table.create(nseq [, nrec]) preasigna memoria interna para optimizar el rendimiento.'
        }
      },
      {
        id: '6.8',
        number: '6.8',
        title: '6.8 – Mathematical Functions',
        duration: '6 min',
        summary: 'Biblioteca math: trigonometría, math.floor, math.ceil, math.type, math.random, math.randomseed y límites maxinteger/mininteger.',
        code: `print("math.floor(3.9):", math.floor(3.9))
print("math.ceil(3.1):", math.ceil(3.1))
print("math.sqrt(81):", math.sqrt(81))`,
        content: `
          <p>La biblioteca <code>math</code> incluye funciones trigonométricas en radianes (<code>sin</code>, <code>cos</code>, <code>tan</code>, <code>atan</code>), redondeo (<code>floor</code>, <code>ceil</code>), exponenciales/logaritmos (<code>exp</code>, <code>log</code>, <code>sqrt</code>), constantes (<code>math.pi</code>, <code>math.huge</code>, <code>math.maxinteger</code>, <code>math.mininteger</code>), <code>math.type(x)</code> (que distingue <code>"integer"</code> de <code>"float"</code>) y el generador pseudoaleatorio <code>xoshiro256**</code> en <code>math.random</code>.</p>
        `,
        quiz: {
          question: '¿Qué devuelve math.type(42) frente a math.type(42.0)?',
          options: [
            'Ambos devuelven "number".',
            '"integer" para 42 y "float" para 42.0.',
            '"int32" y "double".'
          ],
          correctIndex: 1,
          explanation: '¡Correcto! Mientras type() devuelve "number" para ambos, math.type() distingue los subtipos "integer" y "float".'
        }
      },
      {
        id: '6.9',
        number: '6.9',
        title: '6.9 – Input and Output Facilities',
        duration: '6 min',
        summary: 'Manipulación de archivos con io.open, manejadores file:read / write / close / lines y archivos estándar stdin/stdout/stderr.',
        code: `-- Patrón seguro con <close> en Lua 5.5:
-- local f <close> = assert(io.open("datos.txt", "r"))
-- for linea in f:lines() do print(linea) end
print("La librería io abstrae archivos de C (FILE*) con seguridad de memoria")`,
        content: `
          <p>La biblioteca <code>io</code> ofrece dos estilos de trabajo: funciones implícitas sobre los archivos por defecto (<code>io.input</code>, <code>io.output</code>, <code>io.read</code>, <code>io.write</code>) y manejadores explícitos devueltos por <code>io.open(filename [, mode])</code> (con métodos <code>file:read</code>, <code>file:write</code>, <code>file:seek</code>, <code>file:lines</code> y <code>file:close</code>). Además, los manejadores de archivo implementan <code>__close</code>, por lo que funcionan nativamente con <code>local f &lt;close&gt;</code>.</p>
        `,
        quiz: {
          question: '¿Qué ocurre cuando declaras "local f <close> = io.open(...)" y termina el bloque donde fue declarada?',
          options: [
            'El archivo se cierra automáticamente gracias al metamétodo __close del manejador.',
            'El archivo queda abierto hasta reiniciar la computadora.',
            'Se borra el archivo del disco.'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! Los manejadores de io.open soportan variables to-be-closed (<close>).'
        }
      },
      {
        id: '6.10',
        number: '6.10',
        title: '6.10 – Operating System Facilities',
        duration: '6 min',
        summary: 'Fecha y hora con os.time, os.date, os.clock, variables de entorno con os.getenv y comandos con os.execute.',
        code: `-- os.clock() mide tiempo de CPU en segundos con alta precisión
-- os.time() y os.date() gestionan marcas de tiempo POSIX
print("La librería os es minimalista para mantener la portabilidad ANSI C")`,
        content: `
          <p>Para preservar la portabilidad en cualquier plataforma con compilador C estándar, la biblioteca <code>os</code> contiene únicamente las funciones POSIX/ANSI C universales: <code>os.clock</code>, <code>os.date</code>, <code>os.difftime</code>, <code>os.time</code>, <code>os.execute</code>, <code>os.exit</code>, <code>os.getenv</code>, <code>os.remove</code>, <code>os.rename</code>, <code>os.setlocale</code> y <code>os.tmpname</code>.</p>
        `,
        quiz: {
          question: '¿Qué función de la biblioteca os devuelve una aproximación en segundos del tiempo de CPU consumido por el programa?',
          options: [
            'os.clock()',
            'os.getenv()',
            'os.rename()'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! os.clock() es ideal para realizar benchmarks rápidos de rendimiento.'
        }
      },
      {
        id: '6.11',
        number: '6.11',
        title: '6.11 – The Debug Library',
        duration: '6 min',
        summary: 'Introspección en Lua: debug.getinfo, debug.getlocal, debug.setupvalue, debug.getmetatable y debug.traceback.',
        code: `-- debug.traceback() genera la traza completa de llamadas de la pila
print("debug.getmetatable / setmetatable permiten inspeccionar metatables protegidas")`,
        content: `
          <p>La biblioteca <code>debug</code> expone en Lua la interfaz de depuración de la C-API: <code>debug.getinfo</code>, <code>debug.getlocal</code>, <code>debug.setlocal</code>, <code>debug.getupvalue</code>, <code>debug.setupvalue</code>, <code>debug.sethook</code> y <code>debug.traceback</code>. Debe usarse con precaución en producción ya que puede romper invariantes de encapsulación (por ejemplo, modificar metatables de tipos primitivos).</p>
        `,
        quiz: {
          question: '¿Qué función de la biblioteca debug devuelve una cadena legible con la traza completa de la pila de llamadas?',
          options: [
            'debug.traceback()',
            'debug.sethook()',
            'debug.getregistry()'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! debug.traceback() construye el stack trace completo del hilo actual.'
        }
      }
    ]
  },
  {
    id: 'mod-7',
    number: '07',
    title: '7 – Lua Standalone',
    subtitle: 'El intérprete CLI lua, opciones -e/-l/-i/-E/-W, LUA_INIT y la tabla arg.',
    accentColor: 'border-sky-300',
    badge: { icon: '💻', name: 'Operador CLI', desc: 'Dominaste el intérprete independiente lua y sus variables de entorno.' },
    lessons: [
      {
        id: '7',
        number: '7',
        title: '7 – Lua Standalone',
        duration: '7 min',
        summary: 'Ejecución desde terminal: flags -e, -l, -i, -v, -E, -W, variables LUA_INIT_5_5 y la tabla global arg.',
        code: `-- Simulación de línea de comandos:
-- $ lua -e "debug=true" juego.lua mapa1 dificil
local arg = {
  [-2] = "lua",
  [-1] = "-e debug=true",
  [0]  = "juego.lua",
  [1]  = "mapa1",
  [2]  = "dificil"
}
print("Script (arg[0]):", arg[0], "| Arg 1 (arg[1]):", arg[1])`,
        content: `
          <p>Aunque Lua está diseñado como lenguaje embebido, se distribuye junto con el intérprete independiente <code>lua</code> para ejecutar scripts desde línea de comandos o como modo interactivo (REPL):</p>
          <p><code>lua [opciones] [script [args]]</code></p>
          <h3>Opciones principales (ejecutadas en orden de aparición)</h3>
          <ul>
            <li><code>-e stat</code>: Ejecuta directamente la cadena de código Lua <code>stat</code>.</li>
            <li><code>-l mod</code>: Carga el módulo <code>mod</code> (equivale a <code>mod = require("mod")</code>).</li>
            <li><code>-i</code>: Entra en modo interactivo después de ejecutar el script.</li>
            <li><code>-W</code>: Activa el sistema de advertencias (<code>warn</code>).</li>
            <li><code>-E</code>: Ignora todas las variables de entorno (<code>LUA_INIT_5_5</code>, <code>LUA_PATH</code>, <code>LUA_CPATH</code>).</li>
          </ul>
          <h3>La tabla global arg</h3>
          <p>Antes de correr el script, <code>lua</code> recoge todos los argumentos en la tabla global <code>arg</code>: el nombre del script ocupa <code>arg[0]</code>, sus argumentos ocupan <code>arg[1], arg[2]...</code> y el ejecutable junto con las opciones previas ocupan índices negativos (<code>arg[-1], arg[-2]...</code>).</p>
        `,
        quiz: {
          question: '¿Qué opción del intérprete independiente "lua" obliga a ignorar todas las variables de entorno como LUA_INIT o LUA_PATH?',
          options: [
            '-E',
            '-i',
            '-v'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! La opción -E ignora las variables de entorno y registra LUA_NOENV en el Registry.'
        }
      }
    ]
  },
  {
    id: 'mod-8',
    number: '08',
    title: '8 – Incompatibilities with the Previous Version',
    subtitle: 'Guía de migración de Lua 5.4 a Lua 5.5 en lenguaje, librerías y C-API.',
    accentColor: 'border-indigo-500',
    badge: { icon: '🛡️', name: 'Migrador Lua 5.5', desc: 'Dominaste las diferencias técnicas entre Lua 5.4 y Lua 5.5.' },
    lessons: [
      {
        id: '8',
        number: '8',
        title: '8 – Incompatibilities with the Previous Version (Visión General)',
        duration: '5 min',
        summary: 'Principios de versionado de Lua (5.x) y áreas de atención al actualizar proyectos a Lua 5.5.',
        code: `print("Migración Lua 5.4 -> Lua 5.5: revisión de lenguaje, stdlib y C-API")`,
        content: `
          <p>En Lua, cada versión menor (5.3, 5.4, 5.5) introduce mejoras arquitectónicas y refinamientos que pueden contener pequeñas incompatibilidades respecto a la versión anterior. El capítulo 8 detalla cada una para facilitar la migración segura.</p>
        `,
        quiz: {
          question: '¿Qué objetivo cumple el Capítulo 8 del Manual de Referencia de Lua 5.5?',
          options: [
            'Documentar todos los cambios de comportamiento respecto a Lua 5.4 en lenguaje, bibliotecas y C-API.',
            'Enseñar a instalar Linux.',
            'Listar videojuegos hechos en C#.'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! Permite auditar y migrar código base existente de Lua 5.4 a Lua 5.5.'
        }
      },
      {
        id: '8.1',
        number: '8.1',
        title: '8.1 – Incompatibilities in the Language',
        duration: '7 min',
        summary: 'Palabra reservada global, variable de control read-only en for, límite de 15 objetos en __call y error(nil).',
        code: `-- En Lua 5.5:
-- 1. 'global' es palabra reservada
-- 2. La variable de control del bucle 'for' es de solo lectura
for i = 1, 3 do
  local editable = i + 10
  print("Control read-only:", i, "| Copia local:", editable)
end`,
        content: `
          <ul>
            <li><strong>Palabra reservada <code>global</code>:</strong> <code>global</code> pasa a ser palabra reservada (salvo si se compila con <code>LUA_COMPAT_GLOBAL</code>). No puede emplearse como nombre de variable ordinaria.</li>
            <li><strong>Variable de control del <code>for</code> de solo lectura:</strong> No es válido asignar un nuevo valor a la variable de control dentro del cuerpo de un bucle <code>for</code> numérico o genérico.</li>
            <li><strong>Cadena de <code>__call</code> limitada a 15 niveles:</strong> Una cadena encadenada de metamétodos <code>__call</code> no puede superar los 15 objetos.</li>
            <li><strong>Errores lanzados con <code>nil</code>:</strong> Si se invoca <code>error(nil)</code>, Lua sustituye <code>nil</code> por un mensaje descriptivo no nulo.</li>
          </ul>
        `,
        quiz: {
          question: '¿Cuál es el límite máximo de longitud de una cadena de metamétodos __call encadenados en Lua 5.5 (§8.1)?',
          options: [
            '15 objetos.',
            '2 objetos.',
            'Ilimitado.'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! Lua 5.5 limita las cadenas de resolución __call a un máximo de 15 objetos.'
        }
      },
      {
        id: '8.2',
        number: '8.2',
        title: '8.2 – Incompatibilities in the Libraries',
        duration: '6 min',
        summary: 'Cambios en math.randomseed, formato de números y opciones de collectgarbage("param").',
        code: `print("collectgarbage('param', nombre, valor) unifica el ajuste de parámetros del GC en Lua 5.5")`,
        content: `
          <p>En las bibliotecas estándar de Lua 5.5, <code>collectgarbage</code> unifica la configuración de parámetros del recolector bajo la subopción <code>"param"</code> (<code>minormul</code>, <code>majorminor</code>, <code>minormajor</code>, <code>pause</code>, <code>stepmul</code>, <code>stepsize</code>), y <code>math.randomseed</code> ajusta su manejo de semillas y resultados retornados.</p>
        `,
        quiz: {
          question: '¿Qué opción de collectgarbage() permite leer o modificar parámetros como "minormul" o "pause" en Lua 5.5?',
          options: [
            '"param"',
            '"config"',
            '"set"'
          ],
          correctIndex: 0,
          explanation: '¡Exacto! collectgarbage("param", nombre, valor) consulta y ajusta los parámetros del GC.'
        }
      },
      {
        id: '8.3',
        number: '8.3',
        title: '8.3 – Incompatibilities in the API',
        duration: '6 min',
        summary: 'Actualizaciones en lua_gc (LUA_GCPARAM), firmas de funciones en C y constantes de compatibilidad.',
        code: `-- En C-API Lua 5.5:
-- lua_gc(L, LUA_GCPARAM, LUA_GCPMINORMUL, val)
print("La C-API de Lua 5.5 alinea lua_gc con los nuevos multiplicadores generacionales")`,
        content: `
          <p>En la C-API, la función variádica <code>lua_gc</code> sustituye las antiguas constantes individuales de parámetros por <code>LUA_GCPARAM</code> junto con identificadores específicos (<code>LUA_GCPMINORMUL</code>, <code>LUA_GCPPAUSE</code>, etc.), y se actualizan algunas firmas para reforzar la seguridad de tipos entre <code>lua_Integer</code> y <code>size_t</code>.</p>
        `,
        quiz: {
          question: '¿Qué constante de lua_gc() se introduce en la C-API de Lua 5.5 para ajustar parámetros del recolector?',
          options: [
            'LUA_GCPARAM',
            'LUA_GCOLD',
            'LUA_GCFREE'
          ],
          correctIndex: 0,
          explanation: '¡Correcto! LUA_GCPARAM centraliza la consulta y modificación de parámetros en lua_gc.'
        }
      }
    ]
  },
  {
    id: 'mod-9',
    number: '09',
    title: '9 – The Complete Syntax of Lua',
    subtitle: 'La gramática formal completa de Lua 5.5 en notación EBNF extendida.',
    accentColor: 'border-blue-600',
    badge: { icon: '👑', name: 'Gran Maestro BNF', desc: 'Completaste los 9 capítulos y los 52 temas del Manual de Lua 5.5.' },
    lessons: [
      {
        id: '9',
        number: '9',
        title: '9 – The Complete Syntax of Lua',
        duration: '8 min',
        summary: 'Producciones formales completas de Lua 5.5 en EBNF: chunk, block, stat, attnamelist, exp, prefixexp y fieldlist.',
        code: `-- Demostración de una gramática EBNF completa en acción:
local function evaluarGramatica(n)
  local acc <const> = n * 2
  if acc > 10 then
return acc
  else
return 0
  end
end

print("Resultado gramática BNF:", evaluarGramatica(8))`,
        content: `
          <p>El capítulo 9 recoge la <strong>gramática formal completa de Lua 5.5</strong> expresada en notación EBNF extendida, donde <code>{A}</code> indica 0 o más repeticiones y <code>[A]</code> indica opcionalidad:</p>
          <pre class="p-4 rounded-xl bg-[#0d0d0f] border border-zinc-800 font-mono text-xs text-sky-300 overflow-x-auto leading-relaxed my-4">chunk ::= block

block ::= {stat} [retstat]

stat ::= ';' |
varlist '=' explist |
functioncall |
label |
break |
goto Name |
do block end |
while exp do block end |
repeat block until exp |
if exp then block {elseif exp then block} [else block] end |
for Name '=' exp ',' exp [',' exp] do block end |
for namelist in explist do block end |
function funcname funcbody |
local function Name funcbody |
local attnamelist ['=' explist] |
global attnamelist ['=' explist] |
global '*'

attnamelist ::= Name attrib {',' Name attrib}
attrib ::= ['<' Name '>']
retstat ::= return [explist] [';']
label ::= '::' Name '::'
funcname ::= Name {'.' Name} [':' Name]
varlist ::= var {',' var}
var ::= Name | prefixexp '[' exp ']' | prefixexp '.' Name
namelist ::= Name {',' Name}
explist ::= exp {',' exp}
exp ::= nil | false | true | Numeral | LiteralString | '...' | functiondef |
prefixexp | tableconstructor | exp binop exp | unop exp
prefixexp ::= var | functioncall | '(' exp ')'
functioncall ::= prefixexp args | prefixexp ':' Name args
args ::= '(' [explist] ')' | tableconstructor | LiteralString
functiondef ::= function funcbody
funcbody ::= '(' [parlist] ')' block end
parlist ::= namelist [',' '...'] | '...'
tableconstructor ::= '{' [fieldlist] '}'
fieldlist ::= field {fieldsep field} [fieldsep]
field ::= '[' exp ']' '=' exp | Name '=' exp | exp
fieldsep ::= ',' | ';'</pre>
        `,
        quiz: {
          question: 'Según la gramática formal completa de Lua 5.5 (§9), ¿qué dos caracteres pueden actuar como separadores de campos (fieldsep) dentro de un constructor de tabla?',
          options: [
            'La coma (,) y el punto y coma (;).',
            'Dos puntos (:) y barra (/).',
            'El signo más (+) y el asterisco (*).'
          ],
          correctIndex: 0,
          explanation: '¡Felicidades! Según la regla fieldsep ::= \',\' | \';\', tanto la coma como el punto y coma separan elementos dentro de { ... }.'
        }
      }
    ]
  }
];
