// ID del curso
export const ID_TALLER_UNIX = "taller-sistema-operativo-unix";

// Array de preguntas
export const preguntasTallerUnix = [
    // --- 1. Historia de Unix (10 Preguntas) ---
    {
        pregunta: "¿Dónde se originó el sistema operativo UNIX a finales de los años 60?",
        opciones: { A: "En Microsoft.", B: "En los Laboratorios Bell de AT&T.", C: "En la Universidad de Berkeley.", D: "En IBM." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ken Thompson, Dennis Ritchie y otros desarrollaron la primera versión de UNIX en los Bell Labs.",
        unidad: 1, orden: 1, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué lenguaje de programación se creó específicamente para reescribir UNIX y hacerlo portable?",
        opciones: { A: "Java", B: "Pascal", C: "C", D: "Ensamblador" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Dennis Ritchie creó el lenguaje C para poder portar UNIX a diferentes arquitecturas de hardware.",
        unidad: 1, orden: 2, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cuál es una característica fundamental de la filosofía de diseño de UNIX?",
        opciones: { A: "Crear programas grandes que hagan todo.", B: "Hacer programas pequeños que hagan una sola cosa bien y trabajen juntos.", C: "Ocultar el código fuente.", D: "Usar solo interfaz gráfica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la famosa 'Filosofía UNIX': herramientas simples, modulares y combinables (mediante tuberías).",
        unidad: 1, orden: 3, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué significa que UNIX sea un sistema 'multiusuario'?",
        opciones: { A: "Que una persona puede usar muchas computadoras.", B: "Que varios usuarios pueden usar el sistema y sus recursos simultáneamente sin interferir entre sí.", C: "Que tiene muchos nombres de usuario.", D: "Que es gratis." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Desde sus inicios, UNIX fue diseñado para soportar múltiples terminales conectadas a un servidor central.",
        unidad: 1, orden: 4, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es el 'Kernel' (núcleo) en UNIX?",
        opciones: { A: "El navegador web.", B: "La parte central del SO que gestiona el hardware (CPU, memoria, discos) y provee servicios a los programas.", C: "La interfaz gráfica.", D: "El disco duro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El kernel es el corazón del sistema, operando en modo privilegiado y controlando todos los recursos.",
        unidad: 1, orden: 5, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cuál es la relación entre Linux y UNIX?",
        opciones: { A: "Son lo mismo.", B: "Linux es un 'clon' de UNIX escrito desde cero por Linus Torvalds, que sigue los estándares de UNIX (tipo-UNIX).", C: "Linux es una versión vieja de UNIX.", D: "UNIX es una copia de Linux." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Linux no contiene código del UNIX original de AT&T, pero funciona y se comporta igual (es compatible).",
        unidad: 1, orden: 6, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es POSIX?",
        opciones: { A: "Un virus.", B: "Un conjunto de estándares para mantener la compatibilidad entre diferentes sistemas operativos tipo-UNIX.", C: "Una marca de computadoras.", D: "Un editor de texto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. POSIX define cómo deben comportarse las APIs y el shell para que un programa pueda correr en Linux, macOS o Solaris.",
        unidad: 1, orden: 7, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué sistema operativo moderno popular está certificado oficialmente como UNIX?",
        opciones: { A: "Windows 11", B: "Android", C: "macOS (de Apple)", D: "Ubuntu" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. macOS está basado en Darwin/BSD y tiene la certificación oficial de UNIX, a diferencia de la mayoría de Linux que son 'tipo-UNIX'.",
        unidad: 1, orden: 8, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué significa que UNIX sea 'multitarea'?",
        opciones: { A: "Que el usuario tiene que hacer muchas cosas.", B: "Que puede ejecutar múltiples procesos (programas) concurrentemente, compartiendo el tiempo de CPU.", C: "Que tiene muchas ventanas.", D: "Que usa mucha memoria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite tener el navegador, el editor y el servidor corriendo al mismo tiempo.",
        unidad: 1, orden: 9, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué proyecto de software libre, iniciado por Richard Stallman, buscaba crear un sistema completo compatible con UNIX?",
        opciones: { A: "GNU", B: "Windows", C: "Apache", D: "Mozilla" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. GNU (GNU's Not Unix) proveyó muchas de las herramientas (compilador, shell, utilidades) que luego se usaron con el kernel Linux.",
        unidad: 1, orden: 10, subtema: "1. Historia de Unix", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },

    // --- 2. Operaciones del shell (10 Preguntas) ---
    {
        pregunta: "¿Qué es el 'Shell' en UNIX?",
        opciones: { A: "El protector de pantalla.", B: "Un intérprete de comandos que actúa como interfaz entre el usuario y el kernel del sistema operativo.", C: "El hardware.", D: "Un juego." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El shell lee lo que escribes (ej. `ls`) y le dice al kernel que ejecute ese programa.",
        unidad: 1, orden: 11, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cuál es el shell por defecto más común en sistemas Linux modernos?",
        opciones: { A: "cmd.exe", B: "PowerShell", C: "Bash (Bourne Again Shell)", D: "Ksh" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Bash es el estándar de facto en la mayoría de las distribuciones, aunque existen otros como Zsh o Fish.",
        unidad: 1, orden: 12, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué operador se usa para 'redirigir' la salida de un comando a un archivo (sobrescribiéndolo)?",
        opciones: { A: "<", B: ">>", C: ">", D: "|" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `ls > lista.txt` guarda la salida de `ls` en `lista.txt`. `>>` añadiría al final sin borrar.",
        unidad: 1, orden: 13, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es una 'Tubería' (Pipe) representada por `|`?",
        opciones: { A: "Un carácter decorativo.", B: "Un mecanismo que conecta la salida estándar de un comando con la entrada estándar del siguiente.", C: "Un error de sintaxis.", D: "Una forma de ejecutar en segundo plano." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `comando1 | comando2` permite encadenar herramientas. Ej. `ls | grep txt`.",
        unidad: 1, orden: 14, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cómo ejecutas un proceso en 'segundo plano' (background)?",
        opciones: { A: "Añadiendo `&` al final del comando.", B: "Presionando Ctrl+C.", C: "Escribiendo `bg` al inicio.", D: "No se puede." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `sleep 100 &` devuelve el control al shell inmediatamente mientras el comando corre 'detrás'.",
        unidad: 1, orden: 15, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué significan los caracteres comodín `*` y `?` en el shell?",
        opciones: { A: "Multiplicar y preguntar.", B: "`*` coincide con cualquier cadena de caracteres; `?` coincide con un solo carácter cualquiera.", C: "`*` es para archivos ocultos.", D: "Son signos de puntuación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `*.txt` selecciona todos los archivos que terminan en .txt. `file?.txt` selecciona file1.txt, fileA.txt, etc.",
        unidad: 1, orden: 16, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué comando muestra el manual o ayuda de otro comando?",
        opciones: { A: "help", B: "info", C: "man (manual)", D: "whatis" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `man ls` muestra la documentación completa del comando `ls`.",
        unidad: 1, orden: 17, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es una 'variable de entorno' (ej. PATH, HOME)?",
        opciones: { A: "Una variable global del sistema que afecta el comportamiento de los procesos y el shell.", B: "Una variable en C.", C: "El clima del sistema.", D: "Un archivo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `PATH`, por ejemplo, le dice al shell en qué carpetas buscar los comandos ejecutables.",
        unidad: 1, orden: 18, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cómo accedes al valor de una variable en el shell (ej. nombre)?",
        opciones: { A: "nombre", B: "%nombre%", C: "$nombre", D: "@nombre" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El signo `$` se usa para la sustitución de variables. `echo $HOME` imprime la ruta de tu carpeta personal.",
        unidad: 1, orden: 19, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué tecla suele usarse para 'autocompletar' nombres de archivos o comandos en el shell?",
        opciones: { A: "Enter", B: "Tabulador (Tab)", C: "Espacio", D: "Esc" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una de las funciones más útiles del shell para escribir rápido y evitar errores.",
        unidad: 1, orden: 20, subtema: "2. Operaciones del shell", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },

    // --- 3. Sistema de archivos (10 Preguntas) ---
    {
        pregunta: "¿Cuál es el directorio raíz (root) en un sistema UNIX?",
        opciones: { A: "C:\\", B: "/ (barra inclinada)", C: "root", D: "home" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Todo el sistema de archivos de UNIX es un árbol único que comienza en `/`.",
        unidad: 1, orden: 21, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué diferencia hay entre una ruta absoluta y una relativa?",
        opciones: { A: "No hay diferencia.", B: "La absoluta empieza desde la raíz `/` (ej. `/home/user`); la relativa empieza desde el directorio actual (ej. `docs/file.txt`).", C: "La absoluta es más corta.", D: "La relativa usa letras." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La absoluta siempre funciona igual; la relativa depende de dónde estés parado (`pwd`).",
        unidad: 1, orden: 22, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué representan los directorios especiales `.` y `..`?",
        opciones: { A: "Archivos basura.", B: "`.` es el directorio actual; `..` es el directorio padre (un nivel arriba).", C: "Errores de disco.", D: "Archivos ocultos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `cd ..` te lleva a la carpeta anterior en la jerarquía.",
        unidad: 1, orden: 23, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué significan los permisos `rwx` en un archivo?",
        opciones: { A: "Read (leer), Write (escribir), Execute (ejecutar).", B: "Run, Wait, Exit.", C: "Red, White, Xylophone.", D: "Root, Windows, X11." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Son los tres permisos básicos que se asignan al propietario, al grupo y a otros.",
        unidad: 1, orden: 24, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué comando se usa para cambiar los permisos de un archivo?",
        opciones: { A: "chown", B: "chmod (change mode)", C: "perm", D: "attrib" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ej. `chmod 755 archivo` da permisos de lectura/ejecución a todos y escritura solo al dueño.",
        unidad: 1, orden: 25, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué comando se usa para cambiar el propietario (owner) de un archivo?",
        opciones: { A: "chmod", B: "chown (change owner)", C: "useradd", D: "su" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ej. `chown usuario:grupo archivo` cambia quién es el dueño del archivo.",
        unidad: 1, orden: 26, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es 'montar' (mount) un sistema de archivos?",
        opciones: { A: "Subirse al servidor.", B: "Hacer que un dispositivo de almacenamiento (ej. USB) sea accesible integrándolo en un directorio del árbol principal (punto de montaje).", C: "Formatear el disco.", D: "Copiar archivos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En UNIX no hay 'Unidad D:'. El USB se 'pega' en una carpeta como `/media/usb`.",
        unidad: 1, orden: 27, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es un 'enlace simbólico' (soft link)?",
        opciones: { A: "Un acceso directo o puntero que apunta a la ruta de otro archivo.", B: "Una copia del archivo.", C: "Un archivo corrupto.", D: "Un enlace de internet." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Se crea con `ln -s`. Si borras el original, el enlace simbólico queda roto.",
        unidad: 1, orden: 28, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "Según el estándar FHS, ¿qué se guarda típicamente en `/etc`?",
        opciones: { A: "Los archivos personales de los usuarios.", B: "Los archivos de configuración del sistema.", C: "Los binarios ejecutables.", D: "Archivos temporales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `/etc` contiene configs como contraseñas (`passwd`), redes, etc. `/home` es para usuarios.",
        unidad: 1, orden: 29, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es un 'i-node' (nodo-i)?",
        opciones: { A: "Un producto de Apple.", B: "Una estructura de datos en el disco que almacena metadatos de un archivo (permisos, dueño, ubicación de bloques), pero no su nombre.", C: "El nombre del archivo.", D: "Un directorio." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El nombre del archivo está en el directorio y apunta al número de inodo. El inodo tiene la información real.",
        unidad: 1, orden: 30, subtema: "3. Sistema de archivos", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },

    // --- 4. Filtros (10 Preguntas) ---
    {
        pregunta: "¿Qué es un 'filtro' en UNIX?",
        opciones: { A: "Un programa que limpia la pantalla.", B: "Un programa que lee datos de la entrada estándar, los transforma de alguna manera y los escribe en la salida estándar.", C: "Un antivirus.", D: "Un protector de pantalla." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Diseñados para usarse con tuberías. Ej. `sort`, `grep`, `wc`.",
        unidad: 1, orden: 31, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué hace el comando `grep`?",
        opciones: { A: "Borra archivos.", B: "Busca patrones de texto (usando expresiones regulares) dentro de archivos o flujos de datos.", C: "Ordena líneas.", D: "Cuenta palabras." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Global Regular Expression Print'. Es esencial para búsquedas.",
        unidad: 1, orden: 32, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué hace el comando `cat`?",
        opciones: { A: "Muestra un gato.", B: "Concatena y muestra el contenido de uno o más archivos en la salida estándar.", C: "Crea directorios.", D: "Corta líneas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se usa comúnmente para leer archivos cortos rápidamente.",
        unidad: 1, orden: 33, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué hacen los comandos `head` y `tail`?",
        opciones: { A: "Muestran el principio y el final de un archivo, respectivamente (por defecto 10 líneas).", B: "Muestran el tamaño del archivo.", C: "Copian y pegan.", D: "Buscan cabeceras." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Útiles para inspeccionar archivos grandes sin abrirlos completos.",
        unidad: 1, orden: 34, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué hace el comando `sort`?",
        opciones: { A: "Borra duplicados.", B: "Ordena las líneas de un archivo de texto (alfabética o numéricamente).", C: "Selecciona líneas al azar.", D: "Busca texto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. A menudo se usa antes de `uniq`.",
        unidad: 1, orden: 35, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué hace el comando `wc` (word count)?",
        opciones: { A: "Cuenta líneas, palabras y bytes (caracteres) de un archivo.", B: "Cuenta archivos en un directorio.", C: "Escribe contenido.", D: "Es un procesador de texto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `wc -l` es muy usado para contar líneas.",
        unidad: 1, orden: 36, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué hace el comando `cut`?",
        opciones: { A: "Borra el archivo.", B: "Extrae secciones (columnas) de cada línea de un archivo, basado en un delimitador.", C: "Corta el acceso a internet.", D: "Divide un archivo en dos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Útil para procesar archivos CSV o logs. Ej. `cut -d',' -f1 archivo.csv`.",
        unidad: 1, orden: 37, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Para qué sirve `sed` (Stream Editor)?",
        opciones: { A: "Para editar video.", B: "Para realizar transformaciones de texto básicas (buscar y reemplazar) en un flujo de entrada, línea por línea.", C: "Para enviar correos.", D: "Es un editor gráfico." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Muy potente para scripts. Ej. `sed 's/hola/adios/g'` reemplaza texto.",
        unidad: 1, orden: 38, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué hace el comando `uniq`?",
        opciones: { A: "Borra todo.", B: "Filtra u omite las líneas repetidas adyacentes en un archivo (requiere que esté ordenado).", C: "Busca líneas únicas en todo el disco.", D: "Encripta el archivo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se suele usar como `sort | uniq`.",
        unidad: 1, orden: 39, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cómo usarías filtros para contar cuántos archivos en la carpeta actual terminan en '.txt'?",
        opciones: { A: "count .txt", B: "`ls | grep \".txt$\" | wc -l`", C: "ls *.txt", D: "grep .txt" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `ls` lista, `grep` filtra los que terminan en .txt, y `wc -l` cuenta las líneas resultantes.",
        unidad: 1, orden: 40, subtema: "4. Filtros", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },

    // --- 5. Editores (10 Preguntas) ---
    {
        pregunta: "¿Qué es `vi` (o `vim`)?",
        opciones: { A: "Un comando para ver imágenes.", B: "Un editor de texto modal clásico y muy potente disponible en casi todos los sistemas UNIX.", C: "Un virus.", D: "Una versión de Windows." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es famoso por su curva de aprendizaje y su eficiencia una vez dominado.",
        unidad: 1, orden: 41, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué significa que `vi` sea un editor 'modal'?",
        opciones: { A: "Que está de moda.", B: "Que tiene diferentes modos (Inserción, Comando) donde las mismas teclas hacen cosas diferentes.", C: "Que usa mouse.", D: "Que es gráfico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En modo 'Comando', la tecla 'd' borra; en modo 'Inserción', escribe la letra 'd'.",
        unidad: 1, orden: 42, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cómo se entra al 'Modo Inserción' en `vi` para empezar a escribir?",
        opciones: { A: "Presionando 'i'.", B: "Presionando 'Esc'.", C: "Haciendo clic.", D: "Escribiendo ':start'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. 'i' (insert), 'a' (append), u 'o' (open line) inician la edición.",
        unidad: 1, orden: 43, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cómo se sale del 'Modo Inserción' para volver al 'Modo Comando' en `vi`?",
        opciones: { A: "Ctrl+C", B: "Enter", C: "Presionando la tecla 'Esc' (Escape).", D: "Alt+F4" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la tecla fundamental para controlar el editor.",
        unidad: 1, orden: 44, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué comando de `vi` guarda los cambios y sale?",
        opciones: { A: ":wq (write quit) o ZZ", B: ":exit", C: "Ctrl+S", D: ":q!" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `:w` guarda, `:q` sale. Se combinan como `:wq`.",
        unidad: 1, orden: 45, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es `nano`?",
        opciones: { A: "Una tecnología pequeña.", B: "Un editor de texto de terminal simple y fácil de usar (no modal), común para principiantes.", C: "Un reproductor de música.", D: "Un comando de red." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Muestra los atajos de teclado en la parte inferior de la pantalla (ej. Ctrl+O guardar).",
        unidad: 1, orden: 46, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es `Emacs`?",
        opciones: { A: "Un sistema operativo disfrazado de editor.", B: "Un editor de texto muy potente, extensible y personalizable (rival histórico de vi).", C: "Una marca de computadoras.", D: "Un comando para enviar emails." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Famoso por ser altamente programable en Lisp.",
        unidad: 1, orden: 47, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cómo sales de `vi` *sin* guardar cambios (forzando la salida)?",
        opciones: { A: ":q!", B: ":exit", C: "Ctrl+Z", D: ":w" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El signo de exclamación `!` fuerza la acción ignorando advertencias.",
        unidad: 1, orden: 48, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es el archivo `.vimrc`?",
        opciones: { A: "Un virus.", B: "El archivo de configuración del usuario para personalizar el editor Vim.", C: "Un archivo temporal.", D: "El ejecutable de vim." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Ahí se definen preferencias como colores, números de línea, plugins, etc.",
        unidad: 1, orden: 49, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Por qué es importante saber usar un editor de terminal (como vi o nano)?",
        opciones: { A: "Para presumir.", B: "Porque muchas veces administras servidores remotamente (SSH) que no tienen interfaz gráfica.", C: "Porque son más bonitos.", D: "Porque Word no existe en Linux." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En la administración de sistemas, a menudo la única herramienta disponible es la terminal.",
        unidad: 1, orden: 50, subtema: "5. Editores", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },

    // --- 6. Sistemas de ventanas (10 Preguntas) ---
    {
        pregunta: "¿Qué es el 'X Window System' (X11 o X)?",
        opciones: { A: "El sistema operativo Windows 10.", B: "El protocolo y sistema base para construir interfaces gráficas de usuario (GUI) en sistemas UNIX/Linux.", C: "Un navegador web.", D: "Un programa de dibujo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. X provee el marco básico para dibujar ventanas, moverlas e interactuar con teclado/ratón.",
        unidad: 1, orden: 51, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "La arquitectura de X11 es 'Cliente-Servidor'. ¿Qué hace el 'Servidor X'?",
        opciones: { A: "Guarda archivos en internet.", B: "Es el programa que controla la pantalla, el teclado y el ratón, y dibuja lo que los clientes le piden.", C: "Es la aplicación (ej. Firefox).", D: "Es el kernel." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Curiosamente, el 'servidor' corre en tu monitor local y los 'clientes' son las aplicaciones (que pueden estar en otra máquina remota).",
        unidad: 1, orden: 52, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es un 'Gestor de Ventanas' (Window Manager)?",
        opciones: { A: "El administrador de tareas.", B: "Un programa del sistema que controla la ubicación, apariencia y comportamiento de las ventanas (bordes, minimizar, cerrar).", C: "Un virus.", D: "El fondo de pantalla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. X solo dibuja rectángulos; el Window Manager añade los bordes, barras de título y permite moverlas.",
        unidad: 1, orden: 53, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es un 'Entorno de Escritorio' (Desktop Environment)?",
        opciones: { A: "La mesa donde pones la PC.", B: "Un paquete completo que incluye gestor de ventanas, paneles, explorador de archivos y apps básicas, dando una experiencia integrada (ej. GNOME, KDE).", C: "Solo el fondo de pantalla.", D: "Un protector de pantalla." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Provee una experiencia de usuario completa similar a Windows o macOS.",
        unidad: 1, orden: 54, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Cuál de los siguientes es un Entorno de Escritorio popular en Linux?",
        opciones: { A: "Bash", B: "GNOME", C: "Apache", D: "MySQL" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. GNOME, KDE Plasma y XFCE son los más comunes.",
        unidad: 1, orden: 55, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es 'Wayland'?",
        opciones: { A: "Un juego.", B: "Un protocolo moderno destinado a reemplazar a X11, diseñado para ser más simple, seguro y eficiente.", C: "Un navegador.", D: "Una distribución de Linux." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. X11 es muy viejo (1984); Wayland es el futuro del grafismo en Linux.",
        unidad: 1, orden: 56, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es un 'Emulador de Terminal' en un sistema de ventanas?",
        opciones: { A: "Un programa gráfico que simula una consola de texto para acceder al shell dentro de la GUI.", B: "Un error.", C: "Un juego de naves.", D: "El kernel." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Ejemplos: GNOME Terminal, Konsole, xterm.",
        unidad: 1, orden: 57, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué es un 'Display Manager' (ej. GDM, LightDM)?",
        opciones: { A: "El controlador de la tarjeta de video.", B: "La pantalla gráfica de inicio de sesión (login) que aparece al arrancar el sistema.", C: "El protector de pantalla.", D: "Un monitor extra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Gestiona las sesiones de usuario gráficas y la autenticación.",
        unidad: 1, orden: 58, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿Qué significa la 'Transparencia de Red' en X11?",
        opciones: { A: "Que las ventanas son transparentes.", B: "Que puedes ejecutar un programa en una máquina remota y ver su ventana en tu pantalla local como si fuera nativa.", C: "Que el WiFi es gratis.", D: "Que no hay seguridad." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una característica poderosa de X (ej. SSH con X11 forwarding).",
        unidad: 1, orden: 59, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    },
    {
        pregunta: "¿CLI vs GUI?",
        opciones: { A: "Son iguales.", B: "CLI (Línea de Comandos) usa texto; GUI (Interfaz Gráfica) usa ventanas e iconos.", C: "CLI es para jugar, GUI para trabajar.", D: "CLI es más lento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. UNIX es fuerte en CLI, pero los sistemas de ventanas proveen la GUI.",
        unidad: 1, orden: 60, subtema: "6. Sistemas de ventanas", tituloUnidad: "Taller de Sistema Operativo UNIX"
    }
];