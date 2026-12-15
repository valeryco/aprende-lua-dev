/* Explicaciones en palabras simples para cada clase.
 * nivel: Principiante | Intermedio | Avanzado
 * frase: la idea en una línea · texto: párrafos (HTML permitido) · tip: error común · words: glosario [término, significado]
 * code (opcional): reemplaza el ejemplo del editor por uno más didáctico. */
const SIMPLE = {
'1': { nivel: 'Principiante', frase: 'Lua es un lenguaje de programación pequeño, rápido y fácil de aprender.',
  texto: ['Imagina un motor muy pequeño que puedes instalar dentro de otra máquina. Eso es Lua: casi siempre vive <strong>dentro de otros programas</strong> (videojuegos, editores, aplicaciones) para que se puedan personalizar sin tocar el programa original.',
    'Nació en 1993 en Brasil (en la universidad PUC-Rio). “Lua” significa “luna” en portugués. Su gran idea: tener pocas reglas, pero muy flexibles.'],
  tip: 'No necesitas saber programar antes. Si es tu primer lenguaje, ve en orden: módulo 1, luego el 3 (el lenguaje) y después el 6 (las herramientas).',
  words: [['script', 'un programa corto que automatiza o personaliza algo'], ['intérprete', 'el programa que lee tu código Lua y lo ejecuta línea por línea'], ['embebido', 'que viene incluido dentro de otro programa']] },

'2': { nivel: 'Principiante', frase: 'En Lua las variables no tienen tipo fijo; los valores sí.',
  texto: ['Piensa en una variable como una <strong>caja sin etiqueta</strong>. Hoy puedes guardar un texto y mañana un número. Lo que importa es lo que hay dentro, no la caja.',
    'Este módulo explica las piezas base: los tipos de valores, dónde “vive” una variable, qué pasa cuando algo falla, y herramientas más avanzadas como las metatablas y las corrutinas.'],
  tip: 'No te preocupes si algo suena raro: cada tema tiene su propia clase y las irás viendo una por una.',
  words: [['tipado dinámico', 'las variables aceptan cualquier tipo de valor'], ['valor', 'un dato concreto: 5, "hola", true…']] },

'2.1': { nivel: 'Principiante', frase: 'Todo valor en Lua es de uno de 8 tipos, y solo <code>false</code> y <code>nil</code> cuentan como “falso”.',
  texto: ['Los tipos más usados: <code>nil</code> (nada), <code>boolean</code> (true/false), <code>number</code> (números), <code>string</code> (texto), <code>function</code> (funciones) y <code>table</code> (tablas, la estructura más importante de Lua). Con <code>type(x)</code> puedes preguntar el tipo de cualquier valor.',
    'Los números tienen dos “sabores”: enteros (<code>3</code>) y decimales (<code>3.5</code>). Lua los mezcla sin que tengas que pensarlo.',
    'En un <code>if</code>, Lua solo considera falso a <code>false</code> y a <code>nil</code>. Todo lo demás es verdadero, <strong>incluso el 0 y el texto vacío</strong>.'],
  tip: 'Si vienes de otros lenguajes: aquí <code>0</code> es verdadero. Es la sorpresa más común.',
  words: [['nil', 'la ausencia de valor, “nada”'], ['table', 'una colección que sirve como lista, diccionario u objeto']] },

'2.2': { nivel: 'Principiante', frase: '<code>local</code> hace que una variable solo exista dentro de su bloque; sin <code>local</code> es global.',
  texto: ['Una variable <strong>local</strong> es como un apunte en tu cuaderno: solo tú lo ves. Una <strong>global</strong> es como escribir en una pizarra pública: cualquiera la puede leer o cambiar.',
    'Por eso la regla de oro es: <strong>usa siempre <code>local</code></strong>. Evita errores raros y tu código es más rápido.',
    'Una función también “recuerda” las variables locales que existían donde fue creada. A eso se le llama <strong>closure</strong>: es como una mochila que la función carga consigo.'],
  tip: 'Olvidar escribir <code>local</code> crea una variable global sin avisarte.',
  words: [['alcance (scope)', 'la zona del código donde una variable existe'], ['sombrear', 'crear una variable local con el mismo nombre que otra de afuera; la de adentro “tapa” a la otra'], ['closure', 'función que recuerda las variables de donde nació']] },

'2.3': { nivel: 'Principiante', frase: '<code>error()</code> lanza un problema; <code>pcall()</code> lo atrapa para que el programa no se caiga.',
  texto: ['Cuando algo sale mal (por ejemplo, dividir entre cero), puedes lanzar un error con <code>error("mensaje")</code>. Si nadie lo atrapa, el programa se detiene.',
    '<code>pcall</code> es como una <strong>red de seguridad de circo</strong>: ejecutas tu función dentro de ella y, si se cae, no pasa nada grave. Te devuelve <code>true</code> si todo fue bien o <code>false</code> + el mensaje de error si falló.'],
  tip: 'Siempre guarda los dos resultados: <code>local ok, resultado = pcall(...)</code>. El primero te dice si funcionó.',
  words: [['pcall', '“protected call”: llamada protegida que no deja que el error rompa tu programa'], ['xpcall', 'como pcall, pero te deja elegir una función que procese el error']] },

'2.4': { nivel: 'Intermedio', frase: 'Una metatabla es un “manual de instrucciones extra” que le dice a una tabla cómo comportarse.',
  texto: ['Normalmente una tabla solo guarda cosas. Con una metatabla puedes cambiar <strong>qué pasa cuando la sumas, la imprimes o le pides algo que no tiene</strong>.',
    'El caso estrella es <code>__index</code>: significa “si no encuentras esa clave aquí, búscala allá”. Así se logra la <strong>herencia</strong>: una tabla puede “heredar” valores de otra.',
    'Se asigna con <code>setmetatable(tabla, metatabla)</code>. Los nombres que empiezan con dos guiones bajos (<code>__add</code>, <code>__tostring</code>…) se llaman metamétodos.'],
  tip: 'Un error típico: olvidar que <code>__index</code> solo actúa cuando la clave <em>no existe</em> en la tabla original.',
  words: [['metatabla', 'tabla auxiliar que define comportamientos especiales'], ['metamétodo', 'función dentro de una metatabla, como __add o __index'], ['herencia', 'reutilizar valores o funciones de otra tabla']] },

'2.5': { nivel: 'Intermedio', frase: 'Lua limpia la memoria que ya no usas, tú no tienes que hacerlo.',
  texto: ['Imagina un <strong>camión de la basura</strong> que pasa solo y se lleva lo que nadie usa. Eso es el recolector de basura (<em>garbage collector</em>). Si dejas de usar un dato, Lua lo borra en algún momento.',
    'Con <code>collectgarbage("count")</code> puedes ver cuánta memoria usa tu programa, en kilobytes.'],
  tip: 'No necesitas llamar al recolector manualmente en el 99 % de los casos. Déjalo trabajar.',
  words: [['memoria', 'espacio de la computadora donde viven tus datos mientras el programa corre'], ['recolector de basura', 'el sistema que libera memoria que ya no se usa']] },

'2.5.1': { nivel: 'Avanzado', frase: 'El modo incremental limpia la memoria en trocitos pequeños mientras tu programa sigue funcionando.',
  texto: ['En vez de detener todo para limpiar (lo que se sentiría como un “tirón”), Lua <strong>limpia un poquito, trabaja un poquito, limpia otro poquito</strong>…',
    'Puedes ajustar qué tan agresivo es, pero para empezar los valores por defecto sirven.'],
  tip: 'Este tema es de ajuste fino. Si estás aprendiendo, puedes saltarlo sin perder nada.',
  words: [['incremental', 'hecho por partes, poco a poco']] },

'2.5.2': { nivel: 'Avanzado', frase: 'El modo generacional revisa seguido los objetos nuevos, porque suelen “morir” jóvenes.',
  texto: ['Casi siempre, lo que creas hace poco (datos temporales) se tira pronto, y lo que lleva mucho tiempo vivo se queda. Entonces conviene <strong>revisar mucho lo nuevo y poco lo viejo</strong>.',
    'Eso es el modo generacional: aprovecha esa costumbre para ahorrar trabajo.'],
  tip: 'Es una optimización. No cambia lo que hace tu programa, solo qué tan rápido va.',
  words: [['generacional', 'que separa los objetos por “edad”']] },

'2.5.3': { nivel: 'Avanzado', frase: '<code>__gc</code> es el “último deseo” de un objeto: una función que corre justo antes de que lo borren.',
  texto: ['Sirve para limpiar cosas externas, como cerrar una conexión o un archivo que el objeto tenía abierto.',
    'Pero ojo: <strong>no sabes exactamente cuándo</strong> se ejecutará, porque depende de cuándo pase el recolector.'],
  tip: 'No uses <code>__gc</code> para lógica importante que deba pasar en un momento exacto. Para eso existen las variables <code>&lt;close&gt;</code> (clase 3.3.8).',
  words: [['finalizador', 'función que se ejecuta cuando un objeto está por eliminarse']] },

'2.5.4': { nivel: 'Avanzado', frase: 'Una tabla débil guarda referencias que NO impiden que Lua borre el objeto.',
  texto: ['Normalmente, si una tabla guarda un objeto, ese objeto no se borra mientras esté ahí. En una tabla <strong>débil</strong>, Lua puede borrarlo igual si nadie más lo usa.',
    'Es perfecto para una <strong>caché</strong>: guardas resultados para reutilizarlos, pero si hace falta memoria, Lua los suelta solo. Se activa con <code>__mode = "v"</code> (valores débiles), <code>"k"</code> (claves) o <code>"kv"</code> (ambos).'],
  tip: 'Los textos y números nunca se borran de una tabla débil; solo los objetos como tablas y funciones.',
  words: [['caché', 'copia guardada para no repetir un cálculo'], ['referencia', 'un “puntero” o enlace a un objeto']] },

'2.6': { nivel: 'Intermedio', frase: 'Una corrutina es una función que puedes pausar y continuar más tarde.',
  texto: ['Piensa en <strong>pausar una serie y seguir después justo donde la dejaste</strong>. <code>coroutine.yield()</code> es el botón de pausa y <code>coroutine.resume()</code> es “continuar”.',
    'Sirven para tareas por turnos: generadores, animaciones, IA de juegos, repartir trabajo entre varias tareas sin complicaciones.'],
  tip: 'No son hilos de verdad: nunca corren al mismo tiempo, se turnan cuando <em>tú</em> les das permiso.',
  words: [['yield', 'pausar la corrutina y devolver un valor'], ['resume', 'reanudar la corrutina'], ['multitarea cooperativa', 'las tareas se turnan voluntariamente']] },

'3': { nivel: 'Principiante', frase: 'Un programa en Lua es una lista de instrucciones que se ejecutan una detrás de otra.',
  texto: ['Este módulo es el corazón del curso: cómo se escribe Lua. Verás variables, condiciones, bucles, funciones, operadores y tablas.',
    'Buenas noticias: <strong>no necesitas punto y coma</strong> al final de cada línea, y los bloques se cierran con la palabra <code>end</code> (en vez de llaves).'],
  tip: 'Escribe el código tú mismo en el editor de cada clase. Se aprende mucho más que solo leyendo.',
  words: [['sentencia', 'una instrucción completa'], ['expresión', 'algo que produce un valor, como 2 + 3']] },

'3.1': { nivel: 'Principiante', frase: 'Las reglas básicas de escritura: nombres, palabras reservadas y comentarios.',
  texto: ['Los nombres de variables pueden tener letras, números y <code>_</code>, pero <strong>no pueden empezar con número</strong>. Importan las mayúsculas: <code>Edad</code> y <code>edad</code> son distintas.',
    'Hay palabras reservadas (como <code>if</code>, <code>end</code>, <code>local</code>) que no puedes usar como nombres.',
    'Los comentarios (notas para ti, Lua los ignora) empiezan con <code>--</code>. Los de varias líneas usan <code>--[[ ... ]]</code>.'],
  tip: 'Comentar tu código ayuda a tu “yo del futuro”.',
  words: [['identificador', 'el nombre de una variable o función'], ['palabra reservada', 'palabra con significado especial en el lenguaje']] },

'3.2': { nivel: 'Principiante', frase: 'Una variable es un nombre que apunta a un valor; también puedes guardar datos dentro de tablas.',
  texto: ['Hay tres formas de variable: una <strong>simple</strong> (<code>edad = 20</code>), un <strong>campo de tabla con corchetes</strong> (<code>t["clave"]</code>) y un <strong>campo con punto</strong> (<code>t.clave</code>).',
    'Las dos últimas hacen exactamente lo mismo. El punto es solo una forma más cómoda de escribirlo.'],
  tip: '<code>t.nombre</code> es lo mismo que <code>t["nombre"]</code>, pero <em>no</em> es lo mismo que <code>t[nombre]</code> (ese usa el valor de la variable nombre).',
  words: [['campo', 'un dato guardado dentro de una tabla']] },

'3.3': { nivel: 'Principiante', frase: 'Una sentencia es una orden que Lua ejecuta: asignar, repetir, decidir, llamar a una función…',
  texto: ['Un programa es una secuencia de sentencias. Las siguientes clases explican cada tipo: bloques, asignaciones, condicionales, bucles y declaraciones.',
    'Con <code>do ... end</code> puedes crear un bloque aparte, útil para que las variables locales vivan poco.'],
  tip: 'No hace falta terminar con <code>;</code>. Es opcional.',
  words: [['sentencia', 'una instrucción completa']] },

'3.3.1': { nivel: 'Principiante', frase: 'Un bloque es un grupo de instrucciones; <code>return</code> solo puede ir al final.',
  texto: ['Cada vez que abres un <code>if</code>, un <code>for</code>, una función o un <code>do</code>, estás creando un bloque que termina en <code>end</code>.',
    '<code>return</code> sirve para devolver un resultado y salir de la función. Como termina la función, <strong>debe ser lo último del bloque</strong>.'],
  tip: 'Si necesitas un <code>return</code> “en medio”, envuélvelo así: <code>do return end</code>.',
  words: [['bloque', 'grupo de instrucciones con su propio alcance local']] },

'3.3.2': { nivel: 'Intermedio', frase: 'Un chunk es un archivo (o texto) de Lua completo, tratado como una gran función.',
  texto: ['Cuando Lua carga un archivo, lo convierte en una función invisible y la ejecuta. Por eso en el nivel principal también puedes usar <code>return</code>.',
    'Con <code>load("código")</code> puedes convertir un <strong>texto</strong> en una función y ejecutarla después. Mira el ejemplo.'],
  tip: 'Usar <code>load</code> con texto que viene de fuera (por ejemplo, de un usuario) puede ser peligroso: ejecutaría lo que él escriba.',
  words: [['chunk', 'unidad de código que Lua compila de una vez'], ['load', 'función que convierte texto en código ejecutable']],
  code: `-- load() convierte texto en una función
local f = load("return 2 + 3")
print("Resultado:", f())

-- El código cargado puede crear variables globales
local g = load("x = 10; return x * 2")
print(g(), x)

-- Si el texto no es Lua válido, load no explota: devuelve nil y el error
local h, err = load("esto no es Lua")
print(h, err)` },

'3.3.3': { nivel: 'Principiante', frase: 'Puedes asignar varios valores a la vez, e incluso intercambiar dos variables sin ayuda.',
  texto: ['<code>a, b = 1, 2</code> asigna a las dos en un solo paso. Lua primero calcula todo lo de la derecha y luego asigna.',
    'Por eso <code>x, y = y, x</code> <strong>intercambia</strong> los valores sin necesitar una variable temporal.',
    'Si hay más variables que valores, las que sobran quedan en <code>nil</code>.'],
  tip: 'Si sobran valores a la derecha, Lua simplemente los ignora.',
  words: [['asignación', 'guardar un valor en una variable']] },

'3.3.4': { nivel: 'Principiante', frase: 'Con <code>if</code> decides, con <code>while</code> y <code>repeat</code> repites.',
  texto: ['<code>if ... then ... elseif ... else ... end</code> elige qué camino seguir según una condición.',
    '<code>while condición do ... end</code> repite <em>mientras</em> la condición sea verdadera (puede no ejecutarse ni una vez).',
    '<code>repeat ... until condición</code> repite <em>hasta que</em> se cumpla (siempre se ejecuta al menos una vez).'],
  tip: 'Si la condición nunca cambia, el bucle nunca termina. ¡Cuidado con los bucles infinitos!',
  words: [['condición', 'una pregunta que da verdadero o falso'], ['bucle', 'código que se repite']] },

'3.3.5': { nivel: 'Principiante', frase: '<code>for</code> repite algo contando, o recorre los elementos de una tabla.',
  texto: ['<strong>For numérico:</strong> <code>for i = 1, 5 do</code> cuenta de 1 a 5. Con un tercer número cambias el paso: <code>for i = 10, 1, -2</code> cuenta hacia atrás de dos en dos.',
    '<strong>For genérico:</strong> <code>for i, v in ipairs(lista)</code> recorre una lista; <code>for k, v in pairs(tabla)</code> recorre cualquier tabla.'],
  tip: 'Las listas en Lua empiezan en <code>1</code>, no en 0.',
  words: [['ipairs', 'recorre una lista en orden (1, 2, 3…)'], ['pairs', 'recorre todos los pares clave-valor, sin orden garantizado']] },

'3.3.6': { nivel: 'Principiante', frase: 'Puedes llamar a una función solo por lo que hace, ignorando lo que devuelve.',
  texto: ['Si escribes <code>registrar("hola")</code> en una línea sola, Lua ejecuta la función y <strong>descarta</strong> los valores que devuelva.',
    'Es lo normal para funciones como <code>print</code>, que hacen algo (mostrar texto) más que calcular algo.'],
  tip: 'Si sí necesitas el resultado, guárdalo: <code>local r = f()</code>.',
  words: [['efecto secundario', 'algo que una función hace además de devolver un valor (imprimir, guardar…)']] },

'3.3.7': { nivel: 'Principiante', frase: '<code>local</code> crea variables locales y <code>&lt;const&gt;</code> las vuelve imposibles de cambiar.',
  texto: ['Declarar una variable es avisar “esta existe”. Con <code>local</code> vive solo en su bloque.',
    'Si le agregas <code>&lt;const&gt;</code>, es una <strong>constante</strong>: se le da valor una vez y ya no se puede cambiar. Ideal para cosas como π o una configuración fija.',
    'Lua 5.5 añade además la palabra <code>global</code> para declarar variables globales de forma explícita.'],
  tip: 'En esta página (que usa Lua 5.3 por dentro) <code>&lt;const&gt;</code> se ignora, pero en Lua 5.5 real sí protege la variable.',
  words: [['constante', 'valor que no cambia después de asignarse']] },

'3.3.8': { nivel: 'Avanzado', frase: '<code>&lt;close&gt;</code> hace que un recurso se limpie solo al salir del bloque, como apagar la luz al irte.',
  texto: ['Imagina abrir un archivo: siempre hay que cerrarlo. Con <code>local f &lt;close&gt; = ...</code>, Lua <strong>llama automáticamente</strong> a <code>__close</code> cuando el bloque termina, incluso si hubo un error.',
    'Así no dependes de acordarte de cerrar.'],
  tip: 'En esta página no verás “Cerrando recurso…” al correr el ejemplo, porque el intérprete del navegador usa Lua 5.3. En Lua 5.5 real sí ocurre.',
  words: [['recurso', 'algo que hay que cerrar: archivo, conexión…'], ['__close', 'función que se ejecuta al salir del bloque']] },

'3.4': { nivel: 'Principiante', frase: 'Una expresión es cualquier cosa que produce un valor.',
  texto: ['<code>5</code>, <code>"hola"</code>, <code>a + b</code>, <code>f(x)</code>, <code>{1, 2}</code>: todas son expresiones.',
    'Las siguientes clases explican los operadores (aritméticos, de comparación, lógicos) y cómo se combinan.'],
  tip: 'Usa paréntesis cuando dudes en qué orden se calcula algo.',
  words: [['operador', 'símbolo que combina valores: +, -, ==, and…']] },

'3.4.1': { nivel: 'Principiante', frase: 'Las operaciones matemáticas básicas; ojo con la diferencia entre <code>/</code> y <code>//</code>.',
  texto: ['<code>+ - *</code> como siempre. <code>/</code> <strong>siempre da decimal</strong> (<code>7 / 2 = 3.5</code> y <code>10 / 2 = 5.0</code>).',
    '<code>//</code> es la división entera (<code>7 // 2 = 3</code>), <code>%</code> te da el resto (<code>7 % 2 = 1</code>) y <code>^</code> es la potencia (<code>2 ^ 3 = 8.0</code>).'],
  tip: '<code>%</code> es muy útil para saber si un número es par: <code>n % 2 == 0</code>.',
  words: [['módulo (%)', 'el resto de una división']] },

'3.4.2': { nivel: 'Avanzado', frase: 'Los operadores de bits trabajan con los 1 y 0 internos de un número entero.',
  texto: ['Un número entero se guarda como una fila de interruptores (bits) encendidos o apagados. Estos operadores manipulan esos interruptores directamente.',
    'Se usan para banderas, permisos, protocolos o gráficos. Si recién empiezas, puedes saltarte esta clase.'],
  tip: 'En Lua, <code>~</code> es XOR cuando va entre dos números, y NOT cuando va delante de uno.',
  words: [['bit', 'la unidad mínima: 0 o 1'], ['shift (<<, >>)', 'mover los bits a la izquierda o derecha']] },

'3.4.3': { nivel: 'Principiante', frase: 'Lua convierte automáticamente entre texto y números cuando tiene sentido.',
  texto: ['<code>"10" + 5</code> da <code>15</code> (el texto se convierte a número). <code>"Nivel " .. 5</code> da <code>"Nivel 5"</code> (el número se convierte a texto).',
    'Para hacerlo tú mismo y con control: <code>tonumber("42")</code> y <code>tostring(42)</code>.'],
  tip: 'Si <code>tonumber</code> no puede convertir (por ejemplo <code>"abc"</code>), devuelve <code>nil</code> en vez de dar error.',
  words: [['coerción', 'conversión automática entre tipos']] },

'3.4.4': { nivel: 'Principiante', frase: 'Los operadores de comparación dan <code>true</code> o <code>false</code>.',
  texto: ['<code>==</code> igual, <code>~=</code> distinto (¡no es <code>!=</code>!), <code>&lt; &gt; &lt;= &gt;=</code>.',
    'Con tablas, <code>==</code> compara <strong>si son la misma tabla</strong>, no si tienen el mismo contenido. Dos tablas separadas con los mismos datos son distintas.'],
  tip: 'Comparar un número con un texto usando <code>&lt;</code> da error. <code>1 == "1"</code> es <code>false</code>.',
  words: [['identidad', 'ser exactamente el mismo objeto']] },

'3.4.5': { nivel: 'Principiante', frase: '<code>and</code>, <code>or</code> y <code>not</code> combinan condiciones y sirven para valores por defecto.',
  texto: ['<code>and</code> y <code>or</code> se detienen apenas saben la respuesta (cortocircuito) y devuelven <strong>uno de los valores</strong>, no solo true/false.',
    'Truco muy usado: <code>nombre = nombre or "Invitado"</code> significa “si no hay nombre, usa Invitado”.',
    'Y el “ternario” de Lua: <code>condicion and A or B</code>.'],
  tip: 'El truco <code>and ... or</code> falla si A es <code>false</code> o <code>nil</code>.',
  words: [['cortocircuito', 'no evaluar lo que sobra una vez conocido el resultado']] },

'3.4.6': { nivel: 'Principiante', frase: 'Dos puntos <code>..</code> unen textos.',
  texto: ['<code>"Hola" .. " " .. "Lua"</code> da <code>"Hola Lua"</code>. Los números se convierten a texto solos.',
    'Si vas a unir muchísimos pedazos, es más eficiente usar <code>table.concat</code>.'],
  tip: 'Con números pega espacios: <code>1 .. 2</code> funciona, pero <code>1..2</code> da error porque Lua lo lee como un número raro.',
  words: [['concatenar', 'unir cadenas de texto']] },

'3.4.7': { nivel: 'Principiante', frase: '<code>#</code> te dice cuánto mide un texto o una lista.',
  texto: ['<code>#"Lua"</code> es <code>3</code>. <code>#lista</code> es la cantidad de elementos si la lista no tiene huecos.',
    'En texto, cuenta <strong>bytes</strong>, no letras: <code>#"ñ"</code> da 2. Para contar letras de verdad, mira la clase 6.6 (utf8).'],
  tip: 'Si una lista tiene <code>nil</code> en medio, <code>#</code> puede dar un número inesperado.',
  words: [['byte', 'unidad de almacenamiento; las letras con tilde usan más de uno']] },

'3.4.8': { nivel: 'Principiante', frase: 'La precedencia es el orden en que Lua calcula una operación con varios operadores.',
  texto: ['Igual que en matemáticas, <code>2 + 3 * 4</code> es <code>14</code> (primero la multiplicación).',
    'Orden general (de mayor a menor): <code>^</code>, unarios (<code>not # -</code>), <code>* / // %</code>, <code>+ -</code>, <code>..</code>, comparaciones, <code>and</code>, <code>or</code>.'],
  tip: 'Cuando tengas dudas, usa paréntesis. Hacen tu código más claro, incluso si no eran necesarios.',
  words: [['precedencia', 'qué operador se calcula primero'], ['asociatividad', 'de qué lado se agrupa cuando hay varios iguales seguidos']] },

'3.4.9': { nivel: 'Principiante', frase: 'Las llaves <code>{ }</code> crean tablas: listas, “registros” o ambos mezclados.',
  texto: ['<strong>Lista:</strong> <code>{"Espada", "Escudo"}</code> (se numera desde 1).',
    '<strong>Registro:</strong> <code>{nombre = "Ana", edad = 20}</code> (con nombres).',
    '<strong>Mixta:</strong> puedes combinar ambas. Y si quieres una clave calculada, usa corchetes: <code>[clave] = valor</code>.'],
  tip: 'La tabla es la ÚNICA estructura de datos de Lua: con ella haces listas, diccionarios, objetos y más.',
  words: [['constructor', 'la forma de escribir una tabla nueva']] },

'3.4.10': { nivel: 'Principiante', frase: 'Hay varias formas de llamar a una función; los dos puntos <code>:</code> son un atajo para objetos.',
  texto: ['Lo normal: <code>f(a, b)</code>.',
    'Con objetos: <code>obj:metodo(a)</code> equivale a <code>obj.metodo(obj, a)</code>. Los dos puntos <strong>pasan el propio objeto</strong> como primer argumento (llamado <code>self</code>).',
    'Atajo: si el único argumento es un texto o una tabla, puedes omitir los paréntesis: <code>print "hola"</code>.'],
  tip: 'Confundir <code>.</code> con <code>:</code> es el error más común con objetos.',
  words: [['método', 'función que pertenece a un objeto'], ['argumento', 'dato que le das a una función']] },

'3.4.11': { nivel: 'Principiante', frase: 'Las funciones son valores: puedes guardarlas en variables y pasarlas como datos.',
  texto: ['Se definen con <code>function nombre(parametros) ... end</code>. Con <code>local function</code> quedan locales.',
    'Con <code>...</code> aceptas una cantidad variable de argumentos.',
    'En una función dentro de una tabla, <code>function t:metodo()</code> crea automáticamente el parámetro oculto <code>self</code>.'],
  tip: 'Dentro de una función con <code>...</code>, usa <code>{...}</code> para guardar todos los argumentos en una lista.',
  words: [['parámetro', 'variable que recibe el dato dentro de la función'], ['variádica', 'que acepta cualquier cantidad de argumentos']] },

'3.4.12': { nivel: 'Intermedio', frase: 'Una función puede devolver varios valores, y Lua los recorta o completa según dónde la uses.',
  texto: ['<code>return "A", "B"</code> devuelve dos cosas. Si llamas a la función <strong>al final de una lista</strong>, se usan todos. En cualquier otro lugar, solo el primero.',
    'Con paréntesis, <code>(f())</code>, <strong>fuerzas</strong> que sea un único valor.'],
  tip: 'Si te faltan valores, Lua rellena con <code>nil</code>; si sobran, los descarta.',
  words: [['ajuste', 'recortar o rellenar los valores para que cuadren']] },

'4': { nivel: 'Avanzado', frase: 'La API de C es la puerta para conectar Lua con programas escritos en C.',
  texto: ['Este módulo es para quien quiere <strong>meter Lua dentro de un programa en C</strong> (por ejemplo, un motor de videojuegos). Si estás aprendiendo Lua para escribir scripts, puedes saltarlo.',
    'C y Lua no comparten datos directamente: se pasan mensajes mediante una <strong>pila</strong>, como dos personas que se entregan platos uno encima de otro.'],
  tip: 'Los ejemplos de este módulo son solo ilustrativos (el código real es en C).',
  words: [['API', 'conjunto de funciones para comunicarse con un programa'], ['lua_State', 'el “estado” de Lua dentro de C, que guarda todo lo necesario']] },

'4.1': { nivel: 'Avanzado', frase: 'La pila es una columna de datos donde C y Lua se pasan valores.',
  texto: ['Piensa en una pila de platos: pones (push) uno encima y sacas (pop) el de arriba. C pone valores para Lua y Lua devuelve resultados en la misma pila.',
    'Cada plato tiene un número: <code>1</code> es el de abajo y <code>-1</code> es el de arriba (el tope). Ejecuta el ejemplo: simulamos la pila con una tabla de Lua.'],
  tip: 'Recuerda: números positivos cuentan desde el fondo, negativos desde el tope.',
  words: [['LIFO', 'último en entrar, primero en salir'], ['tope', 'el elemento de más arriba de la pila']],
  code: `-- Simulamos la pila de la API de C con una tabla de Lua
local pila = {}

local function push(v)
  pila[#pila + 1] = v
  print("push", v, "-> tamaño:", #pila)
end

local function pop()
  local v = pila[#pila]
  pila[#pila] = nil
  return v
end

push("clave"); push(42); push("resultado")

print("Índice 1 (fondo):", pila[1])
print("Índice -1 (tope):", pila[#pila])
print("pop() devuelve:", pop())
print("Ahora el tope es:", pila[#pila])` },

'4.1.1': { nivel: 'Avanzado', frase: 'La pila tiene un tamaño máximo, y debes pedir espacio si vas a usar mucho.',
  texto: ['Lua garantiza al menos 20 huecos libres. Si tu función en C va a poner más, debe avisar con <code>lua_checkstack</code>.',
    'Es como pedir una mesa más grande antes de que lleguen más invitados.'],
  tip: 'Olvidarlo puede causar fallos difíciles de encontrar.', words: [['lua_checkstack', 'pide más espacio en la pila']] },

'4.1.2': { nivel: 'Avanzado', frase: 'No todos los números de posición de la pila son válidos del mismo modo.',
  texto: ['Un índice <strong>válido</strong> apunta a algo que realmente existe en la pila. Uno <strong>aceptable</strong> puede apuntar a “nada” y Lua lo trata como tipo <code>none</code> sin romperse.',
    'Los <strong>pseudo-índices</strong> son posiciones especiales (como el registry) que no están en la pila real.'],
  tip: 'Un índice aceptable evita muchas comprobaciones extra.', words: [['pseudo-índice', 'posición especial que apunta a datos fuera de la pila']] },

'4.1.3': { nivel: 'Avanzado', frase: 'Un puntero a un texto solo es seguro mientras el texto siga en la pila.',
  texto: ['Cuando C obtiene un texto de Lua, recibe una dirección de memoria. Si sacas el texto de la pila y el recolector lo borra, <strong>esa dirección queda apuntando a nada</strong>.',
    'Regla de oro: usa el texto antes de hacer <code>lua_pop</code>.'],
  tip: 'Usar un puntero “muerto” es un error clásico en C.', words: [['puntero', 'dirección de memoria donde vive un dato']] },

'4.2': { nivel: 'Avanzado', frase: 'Una closure de C es una función nativa con datos privados guardados.',
  texto: ['Igual que una función de Lua puede recordar variables de afuera, una función de C puede llevar valores asociados (<em>upvalues</em>).',
    'Sirven, por ejemplo, para un contador que cada función llamada recuerda por sí misma.'],
  tip: 'Los upvalues solo se ven desde dentro de esa función.', words: [['upvalue', 'valor guardado dentro de una función']] },

'4.3': { nivel: 'Avanzado', frase: 'El registry es una caja fuerte donde C guarda cosas para que Lua no las borre.',
  texto: ['Es una tabla especial a la que solo C puede acceder. Todo lo que guardas ahí queda “protegido” del recolector de basura.',
    '<code>luaL_ref</code> te da un número para recuperar después lo que guardaste.'],
  tip: 'Libera lo que guardes (<code>luaL_unref</code>) para no acumular memoria.', words: [['registry', 'tabla privada para uso del código C']] },

'4.4': { nivel: 'Avanzado', frase: '<code>lua_pcall</code> es el equivalente en C de <code>pcall</code>: llama una función sin que un error derribe todo.',
  texto: ['Dentro de Lua los errores “saltan” hasta quien los atrape. En C, si nadie atrapa el error, se llama a una función de pánico y el programa suele cerrarse.',
    'Por eso casi siempre se usa <code>lua_pcall</code>, que devuelve un código de estado en vez de explotar.'],
  tip: 'Cuando incrustes scripts de terceros, protégelos siempre con pcall.', words: [['pánico', 'último recurso cuando un error no fue atrapado']] },

'4.4.1': { nivel: 'Avanzado', frase: 'Los códigos de estado dicen cómo terminó una llamada: <code>0</code> significa “todo bien”.',
  texto: ['<code>LUA_OK</code> (0) es éxito. Los demás indican el tipo de problema: error al ejecutar, error de sintaxis, falta de memoria, etc.',
    'Es como el semáforo: verde es 0, cualquier otro valor merece revisión.'],
  tip: 'Siempre revisa el código antes de usar el resultado.', words: [['código de estado', 'número que resume el resultado de una operación']] },

'4.5': { nivel: 'Avanzado', frase: 'Permite que una corrutina se pause aunque haya pasado por una función de C.',
  texto: ['Normalmente una función de C no puede “pausarse” a la mitad. Con las funciones <em>k</em> (continuación) le dices a Lua <strong>qué ejecutar cuando se reanude</strong>.',
    'Es un tema muy específico; la mayoría de personas nunca lo necesita.'],
  tip: 'Lee esto solo si ya dominas corrutinas y la API de C.', words: [['continuación', 'función que se ejecuta cuando se reanuda una pausa']] },

'4.6': { nivel: 'Avanzado', frase: 'Aquí están las funciones y tipos de la API, con una notación que indica qué hacen a la pila.',
  texto: ['Cada función del manual trae una etiqueta como <code>[-1, +1, e]</code>: cuántos elementos <strong>quita</strong>, cuántos <strong>pone</strong> y si puede dar error.',
    'Es una tabla de consulta: no se estudia de memoria, se busca cuando hace falta.'],
  tip: 'Úsala como diccionario, no como lectura continua.', words: [['lua_Integer / lua_Number', 'los tipos de C para enteros y decimales de Lua']] },

'4.7': { nivel: 'Avanzado', frase: 'La interfaz de depuración permite inspeccionar un programa Lua mientras corre.',
  texto: ['Con ella se construyen depuradores, perfiladores (medir qué tan lenta es cada parte) y límites de tiempo.',
    '<code>lua_sethook</code> permite que C reciba un aviso en cada llamada, retorno o línea ejecutada. Esta página lo usa para cortar bucles infinitos.'],
  tip: 'Es una herramienta para quien crea herramientas.', words: [['hook', 'gancho: función que se ejecuta ante ciertos eventos']] },

'5': { nivel: 'Avanzado', frase: 'La biblioteca auxiliar son atajos que hacen la API de C más cómoda y segura.',
  texto: ['Es como una caja de herramientas encima de la API básica: todas sus funciones empiezan con <code>luaL_</code>.',
    'Ahorra mucho código repetido, por ejemplo al revisar que los argumentos sean del tipo correcto.'],
  tip: 'Si programas en C con Lua, usarás esto todo el tiempo.', words: [['lauxlib', 'el nombre de la biblioteca auxiliar']] },

'5.1': { nivel: 'Avanzado', frase: 'Funciones listas para validar argumentos, crear tipos nuevos y armar textos eficientemente.',
  texto: ['<code>luaL_checkstring</code> comprueba que un argumento sea texto y da un error claro si no lo es.',
    '<code>luaL_newmetatable</code> y <code>luaL_checkudata</code> ayudan a crear “objetos” propios desde C. <code>luaL_Buffer</code> sirve para construir textos grandes sin gastar memoria de más.'],
  tip: 'Prefiere estas funciones antes que hacer tus propias validaciones manuales.', words: [['userdata', 'dato de C guardado dentro de Lua']] },

'6': { nivel: 'Principiante', frase: 'Las bibliotecas estándar son herramientas ya hechas que vienen con Lua.',
  texto: ['Piensa en una caja de herramientas: <code>string</code> para textos, <code>table</code> para listas, <code>math</code> para cálculos, <code>os</code> para fecha y sistema, <code>io</code> para archivos…',
    'Se usan escribiendo <code>biblioteca.funcion()</code>, por ejemplo <code>math.sqrt(81)</code>.'],
  tip: 'Antes de escribir una función tuya, revisa si ya existe en la biblioteca estándar.', words: [['biblioteca', 'colección de funciones listas para usar']] },

'6.1': { nivel: 'Avanzado', frase: 'Al incrustar Lua en C, tú decides qué bibliotecas quedan disponibles.',
  texto: ['<code>luaL_openlibs</code> abre todas. Pero si ejecutas scripts de terceros (por ejemplo, mods de un juego), conviene <strong>abrir solo algunas</strong> y dejar fuera <code>io</code> y <code>os</code> por seguridad.',
    'A eso se le llama un <em>sandbox</em> (caja de arena): un espacio controlado.'],
  tip: 'Nunca dejes acceso a archivos o comandos a scripts que no controlas.', words: [['sandbox', 'entorno aislado y con permisos limitados']] },

'6.2': { nivel: 'Principiante', frase: 'Las funciones básicas están disponibles siempre, sin escribir el nombre de ninguna biblioteca.',
  texto: ['Son las que más usarás: <code>print</code>, <code>type</code>, <code>tostring</code>, <code>tonumber</code>, <code>pairs</code>, <code>ipairs</code>, <code>pcall</code>, <code>select</code>, <code>assert</code>, <code>setmetatable</code>…',
    'Prueba el ejemplo: recorre una lista, convierte datos y atrapa un error.'],
  tip: '<code>assert(condicion, "mensaje")</code> es una forma rápida de comprobar algo y detener el programa con un mensaje si falla.', words: [['assert', 'comprueba una condición y da error si es falsa']],
  code: `-- Recorrer una lista en orden
local frutas = { "manzana", "pera", "uva" }
for i, fruta in ipairs(frutas) do
  print(i, fruta)
end

-- Recorrer una tabla con nombres (el orden puede variar)
local persona = { nombre = "Ana", edad = 25 }
for clave, valor in pairs(persona) do
  print(clave, valor)
end

-- Convertir
print(tonumber("42") + 1)     -- 43
print(tonumber("abc"))        -- nil (no es un número)
print(tostring(99) .. "!")    -- "99!"

-- select cuenta o recorta argumentos
print(select("#", "x", "y", "z"))  -- 3
print(select(2, "x", "y", "z"))    -- y  z

-- pcall atrapa errores
local ok, err = pcall(error, "¡boom!")
print(ok, err)` },

'6.3': { nivel: 'Intermedio', frase: 'La biblioteca <code>coroutine</code> son los botones para crear, pausar y reanudar corrutinas.',
  texto: ['<code>coroutine.create</code> la crea, <code>resume</code> la arranca o continúa, <code>yield</code> la pausa y <code>status</code> te dice su estado.',
    '<code>coroutine.wrap</code> es la versión cómoda: te devuelve una función que reanuda la corrutina cada vez que la llamas. Perfecta para generadores.'],
  tip: 'Si ya terminó, reanudar una corrutina da error. Compruébalo con <code>coroutine.status</code>.', words: [['wrap', 'envuelve una corrutina en una función normal'], ['generador', 'función que entrega valores uno a uno']] },

'6.4': { nivel: 'Intermedio', frase: '<code>require</code> carga un módulo (otro archivo) una sola vez y guarda el resultado.',
  texto: ['Un <strong>módulo</strong> es un archivo que devuelve una tabla con funciones. Con <code>require("nombre")</code> lo cargas.',
    'La primera vez lo ejecuta y guarda el resultado en <code>package.loaded</code>. Las siguientes veces devuelve lo mismo sin volver a ejecutarlo.',
    'En el ejemplo creamos un módulo en memoria (con <code>package.preload</code>) porque aquí no hay archivos.'],
  tip: 'Si tu módulo no encuentra, revisa <code>package.path</code>: son las carpetas donde Lua busca.', words: [['módulo', 'archivo reutilizable con funciones'], ['package.loaded', 'tabla que recuerda los módulos ya cargados']],
  code: `-- Creamos un módulo "en memoria" (en un proyecto real sería un archivo saludos.lua)
package.preload["saludos"] = function()
  local M = {}
  function M.hola(nombre)
    return "Hola, " .. nombre
  end
  print("(el módulo se carga solo la primera vez)")
  return M
end

local s = require("saludos")
print(s.hola("Ana"))

-- Pedirlo otra vez NO lo vuelve a ejecutar: devuelve el mismo objeto
local otra = require("saludos")
print(s == otra)
print(package.loaded["saludos"] == s)` },

'6.5': { nivel: 'Principiante', frase: 'La biblioteca <code>string</code> trae todo para trabajar con texto: cortar, buscar, reemplazar y dar formato.',
  texto: ['Puedes llamarlas de dos maneras: <code>string.upper(s)</code> o, más corto, <code>s:upper()</code>.',
    'Las más útiles: <code>sub</code> (cortar), <code>find</code> (buscar), <code>gsub</code> (reemplazar), <code>format</code> (armar texto con datos), <code>rep</code> (repetir), <code>upper/lower</code>.'],
  tip: 'En Lua, los textos <strong>no se modifican</strong>: cada función devuelve un texto nuevo.', words: [['cadena (string)', 'texto'], ['format', 'arma un texto con huecos: %s texto, %d entero, %.2f decimal']],
  code: `local s = "Lua es genial"

print(#s, s:upper(), s:lower())   -- largo, mayúsculas, minúsculas
print(s:sub(1, 3))                -- "Lua" (de la letra 1 a la 3)
print(s:find("es"))               -- posición inicial y final: 5  6
print(s:gsub("a", "4"))           -- reemplaza y dice cuántos cambió
print(("ab"):rep(3, "-"))         -- "ab-ab-ab"
print(s:reverse())

-- format: armar texto con datos
print(string.format("%s tiene %d letras (%.1f%% seguro)", "Lua", 3, 99.5))` },

'6.5.1': { nivel: 'Intermedio', frase: 'Los patrones son una forma de describir “qué forma tiene” el texto que buscas.',
  texto: ['En vez de buscar un texto exacto, describes su forma: <code>%d</code> es un dígito, <code>%a</code> una letra, <code>%s</code> un espacio, <code>%w</code> letra o número.',
    'Con <code>+</code> significa “uno o más”: <code>%d+</code> encuentra cualquier número entero. Los paréntesis <code>( )</code> capturan partes.',
    'Son parecidos a las expresiones regulares, pero más simples. Usan <code>%</code> en lugar de <code>\\</code>.'],
  tip: 'Los caracteres especiales (<code>. - + * ? ( ) [ ] ^ $</code>) se “escapan” con <code>%</code>: <code>%.</code> busca un punto de verdad.', words: [['patrón', 'plantilla que describe una forma de texto'], ['captura', 'parte del texto encontrado que guardas con paréntesis']],
  code: `local texto = "Llama al 300-123-4567 o al 604-555-0101"

-- Encontrar el primer teléfono (dígitos-dígitos-dígitos)
print(texto:match("%d+-%d+-%d+"))

-- Encontrarlos todos
for tel in texto:gmatch("%d+-%d+-%d+") do
  print("encontré:", tel)
end

-- Quitar espacios de los lados
print("[" .. ("   hola   "):match("^%s*(.-)%s*$") .. "]")

-- Separar una fecha con capturas
local anio, mes, dia = ("2026-12-15"):match("(%d+)-(%d+)-(%d+)")
print(dia, mes, anio)

-- Poner cada palabra en mayúsculas
print(("hola mundo"):gsub("%w+", string.upper))` },

'6.5.2': { nivel: 'Avanzado', frase: '<code>string.pack</code> convierte datos a bytes (binario) y <code>unpack</code> los recupera.',
  texto: ['Sirve para guardar o enviar datos “crudos”: archivos binarios, protocolos de red, etc.',
    'Con un formato como <code>"&lt;I2 I1"</code> dices cómo ordenar los bytes: <code>&lt;</code> little-endian, <code>&gt;</code> big-endian, <code>I2</code> entero sin signo de 2 bytes…'],
  tip: 'Si apenas estás empezando, puedes saltar esta clase.', words: [['binario', 'datos como bytes, no como texto legible'], ['endian', 'el orden en que se guardan los bytes de un número']],
  code: `-- Guardar dos números como bytes: uno de 2 bytes y otro de 1 byte
local bin = string.pack("<I2 I1", 513, 7)

print("Tamaño en bytes:", #bin)
print("Los bytes son:", string.byte(bin, 1, -1))

-- Recuperarlos (el último valor es la posición siguiente)
print(string.unpack("<I2 I1", bin))

print("Un I4 ocupa:", string.packsize("<I4"), "bytes")` },

'6.6': { nivel: 'Intermedio', frase: 'En Lua un texto son bytes; la biblioteca <code>utf8</code> te ayuda con letras con tilde, ñ y emojis.',
  texto: ['Letras como <code>ñ</code>, <code>é</code> o <code>€</code> ocupan <strong>más de un byte</strong>. Por eso <code>#"canción"</code> no da 7.',
    '<code>utf8.len</code> cuenta letras reales, <code>utf8.char</code> crea caracteres a partir de su código y <code>utf8.codes</code> los recorre uno por uno.'],
  tip: 'Si tu programa usa español, ¡esta biblioteca te evitará errores!', words: [['UTF-8', 'forma estándar de guardar texto de todos los idiomas'], ['codepoint', 'el número que identifica a cada carácter']],
  code: `local t = "canción"

print("Bytes:", #t)             -- 8 (la ó ocupa 2)
print("Letras:", utf8.len(t))    -- 7

-- Recorrer letra por letra
for pos, codigo in utf8.codes("añ") do
  print(pos, codigo, utf8.char(codigo))
end

print(utf8.char(72, 252, 8364))   -- H ü €
print(utf8.codepoint("€"))        -- 8364` },

'6.7': { nivel: 'Principiante', frase: 'La biblioteca <code>table</code> sirve para agregar, quitar, ordenar y unir elementos de una lista.',
  texto: ['<code>table.insert(lista, x)</code> agrega al final; <code>table.remove(lista, pos)</code> quita; <code>table.sort(lista)</code> ordena; <code>table.concat(lista, ", ")</code> une todo en un texto.',
    'Todas modifican la lista original (excepto concat, que devuelve un texto).'],
  tip: '<code>table.sort</code> necesita que los elementos sean comparables entre sí (no mezcles números con texto).', words: [['sort', 'ordenar'], ['concat', 'unir elementos en un solo texto']] },

'6.8': { nivel: 'Principiante', frase: 'La biblioteca <code>math</code> trae redondeos, raíces, trigonometría y números al azar.',
  texto: ['<code>math.floor</code> redondea hacia abajo, <code>math.ceil</code> hacia arriba, <code>math.sqrt</code> es la raíz cuadrada, <code>math.max</code> y <code>math.min</code> comparan.',
    '<code>math.random(1, 6)</code> da un número al azar (como tirar un dado).'],
  tip: 'En versiones recientes, el azar se inicia solo. Si necesitas repetir resultados, usa <code>math.randomseed(n)</code>.', words: [['pi', 'se escribe math.pi']] },

'6.9': { nivel: 'Intermedio', frase: 'La biblioteca <code>io</code> sirve para leer y escribir archivos y la consola.',
  texto: ['<code>io.write</code> imprime <strong>sin salto de línea</strong>. <code>io.open("archivo.txt", "r")</code> abre un archivo, y luego lees con <code>f:read()</code> o <code>f:lines()</code>.',
    'Siempre hay que cerrar el archivo con <code>f:close()</code> (o usar <code>&lt;close&gt;</code> en Lua 5.5).',
    'Esta página corre en el navegador, que no tiene acceso a tus archivos, así que el ejemplo simula la lectura con un texto.'],
  tip: '<code>io.open</code> devuelve <code>nil</code> y un mensaje si no puede abrir: revísalo con <code>assert</code>.', words: [['stdin / stdout', 'la entrada y salida estándar (teclado y pantalla)']],
  code: `-- io.write imprime sin salto de línea automático
io.write("Nombre: ", "Ana", "\\n")
io.write(string.format("Pi con 2 decimales: %.2f\\n", math.pi))

-- Así se leería un archivo (aquí no hay archivos, solo está de ejemplo):
--   local f = assert(io.open("datos.txt", "r"))
--   for linea in f:lines() do print(linea) end
--   f:close()

-- Simulamos lo mismo con un texto de varias líneas
local contenido = "uno\\ndos\\ntres"
for linea in contenido:gmatch("[^\\n]+") do
  print("línea:", linea)
end` },

'6.10': { nivel: 'Intermedio', frase: 'La biblioteca <code>os</code> da la fecha, la hora y datos del sistema.',
  texto: ['<code>os.time()</code> da la hora actual como número, <code>os.date("%Y-%m-%d")</code> la da como texto bonito y <code>os.clock()</code> mide cuánto tarda tu código.',
    '<code>os.getenv("HOME")</code> lee variables del sistema y <code>os.execute</code> ejecuta comandos (¡con cuidado!).'],
  tip: '<code>os.clock</code> sirve para medir tiempos: guarda el valor antes y después, y réstalos.', words: [['timestamp', 'un número que representa un instante de tiempo']],
  code: `-- Fecha de hoy como texto
print("Hoy es:", os.date("%Y-%m-%d"))

-- Medir cuánto tarda un cálculo
local inicio = os.clock()
local suma = 0
for i = 1, 10000 do suma = suma + i end
local fin = os.clock()
print("Suma:", suma)
print("¿El cálculo tomó tiempo no negativo?", fin - inicio >= 0)

-- Crear una fecha concreta
local navidad = os.time({ year = 2026, month = 12, day = 25, hour = 0 })
print("Navidad 2026 cae el:", os.date("%A", navidad))` },

'6.11': { nivel: 'Avanzado', frase: 'La biblioteca <code>debug</code> te deja “mirar por dentro” el programa mientras corre.',
  texto: ['<code>debug.traceback()</code> te muestra el camino de llamadas que llevó hasta ese punto: muy útil para encontrar errores.',
    '<code>debug.getinfo</code> te dice dónde estás (archivo, línea, nombre de la función).'],
  tip: 'No la uses para la lógica normal de tu programa: es una herramienta de diagnóstico.', words: [['traceback', 'lista de las funciones que se estaban ejecutando']],
  code: `local function interna()
  return debug.traceback("Aquí estoy")
end

local function externa()
  return interna()
end

print(externa())

-- ¿Dónde estoy ahora?
local info = debug.getinfo(1, "Sl")
print("Archivo:", info.short_src, "Línea:", info.currentline)` },

'7': { nivel: 'Intermedio', frase: 'Lua también se ejecuta desde la terminal con el comando <code>lua</code>.',
  texto: ['Escribes <code>lua mi_script.lua</code> y se ejecuta. Con <code>lua -i</code> abres un modo interactivo para probar líneas sueltas.',
    'Los argumentos extra llegan en la tabla <code>arg</code>: <code>arg[0]</code> es el script, <code>arg[1]</code> el primer argumento, etc.'],
  tip: '<code>lua -v</code> muestra la versión instalada.', words: [['terminal', 'ventana donde escribes comandos'], ['standalone', 'que funciona por sí solo, fuera de otro programa']] },

'8': { nivel: 'Intermedio', frase: 'Aquí se resumen los cambios de Lua 5.4 a Lua 5.5 que podrían romper programas viejos.',
  texto: ['Si vienes de una versión anterior, esta sección te dice qué revisar antes de actualizar.',
    'Si empiezas de cero con Lua 5.5, no necesitas leerla.'],
  tip: 'Es una lista de “cosas que cambiaron”, no de cosas nuevas.', words: [['incompatibilidad', 'un cambio que puede hacer fallar código antiguo']] },

'8.1': { nivel: 'Intermedio', frase: 'Cambios en el lenguaje: <code>global</code> es palabra reservada y el contador del <code>for</code> es de solo lectura.',
  texto: ['Si tenías una variable llamada <code>global</code>, tendrás que renombrarla.',
    'En un <code>for i = 1, 3</code>, ya <strong>no puedes cambiar <code>i</code></strong> dentro del bucle. Si necesitas modificarlo, haz una copia: <code>local j = i</code>.'],
  tip: 'Usa una copia local cuando quieras alterar el valor del contador.', words: [['solo lectura', 'se puede mirar pero no cambiar']] },

'8.2': { nivel: 'Intermedio', frase: 'Cambios en las bibliotecas: ajustes del recolector, <code>math.randomseed</code> y formato de números.',
  texto: ['<code>collectgarbage("param", ...)</code> ahora agrupa los ajustes del recolector en una sola forma.',
    '<code>math.randomseed</code> también pudo cambiar su comportamiento al iniciar el azar.'],
  tip: 'Revisa tu código si usabas opciones antiguas de <code>collectgarbage</code>.', words: [['semilla (seed)', 'valor inicial del generador de números al azar']] },

'8.3': { nivel: 'Avanzado', frase: 'Cambios en la API de C: <code>lua_gc</code> y algunas firmas de funciones.',
  texto: ['Solo afecta a quien programa en C con Lua. Si usas Lua solo para scripts, no te toca.'],
  tip: 'Recompila tu código C y revisa los avisos del compilador.', words: [['firma', 'cómo se declara una función: nombre, parámetros y tipo de resultado']] },

'9': { nivel: 'Avanzado', frase: 'La sintaxis completa es el “reglamento” exacto de cómo se puede escribir Lua.',
  texto: ['Está escrita en EBNF, una notación formal. Se lee así: <code>::=</code> significa “se define como”, <code>{ }</code> “cero o más veces”, <code>[ ]</code> “opcional” y <code>|</code> “o”.',
    'Es una referencia: se consulta cuando tienes una duda precisa sobre qué es válido escribir.'],
  tip: 'No hace falta memorizarla.', words: [['EBNF', 'notación para describir la gramática de un lenguaje']] }
};
