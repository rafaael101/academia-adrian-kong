// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_APLICACIONES_WEB = "aplicaciones-web";

// --- 🤖 PREGUNTAS DE APLICACIONES WEB ---
export const preguntasAplicacionesWeb = [
    // =========================================================
    // UNIDAD 1: Fundamentos de aplicaciones web
    // =========================================================

    // ---------------------------------------------------------
    // 1.1 Evolución de las aplicaciones web
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué caracterizaba a la Web 1.0 en sus inicios?",
        opciones: { A: "Redes sociales interactivas.", B: "Páginas estáticas de solo lectura donde el usuario era un consumidor pasivo de información.", C: "Inteligencia Artificial.", D: "Aplicaciones móviles." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Web 1.0 era unidireccional, el usuario solo leía contenido subido por el webmaster.",
        unidad: 1, orden: 1, subtema: "1.1 Evolución de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué tecnología impulsó el nacimiento de la Web 2.0 al permitir la actualización asíncrona de contenido sin recargar la página?",
        opciones: { A: "Flash.", B: "AJAX (Asynchronous JavaScript and XML).", C: "HTML 1.0.", D: "Java Applets." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. AJAX permitió crear experiencias dinámicas e interactivas similares a las de escritorio (ej. Google Maps).",
        unidad: 1, orden: 2, subtema: "1.1 Evolución de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál es el enfoque principal de la Web 3.0 (Web Semántica)?",
        opciones: { A: "Más colores en las páginas.", B: "Que las máquinas puedan interpretar y procesar la información mediante metadatos para ofrecer resultados más inteligentes y personalizados.", C: "Solo usar realidad virtual.", D: "Eliminar los servidores." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Busca dar significado a los datos para que sean entendibles por computadoras.",
        unidad: 1, orden: 3, subtema: "1.1 Evolución de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Quién es considerado el padre de la World Wide Web?",
        opciones: { A: "Steve Jobs.", B: "Tim Berners-Lee.", C: "Bill Gates.", D: "Linus Torvalds." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Desarrolló el primer servidor, navegador y los protocolos HTTP/HTML en el CERN.",
        unidad: 1, orden: 4, subtema: "1.1 Evolución de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué cambio fundamental trajo la introducción de las PWAs (Progressive Web Apps) en la evolución web?",
        opciones: { A: "Hacer las webs más lentas.", B: "Permitir que las aplicaciones web se comporten como nativas, con acceso a hardware, notificaciones y funcionamiento offline.", C: "Eliminar el uso de JavaScript.", D: "Cobrar por visitar páginas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Las PWAs cierran la brecha entre la web y las apps móviles nativas.",
        unidad: 1, orden: 5, subtema: "1.1 Evolución de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // ---------------------------------------------------------
    // 1.2 Definición de las aplicaciones web
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué define a una Aplicación Web frente a un sitio web tradicional?",
        opciones: { A: "Tiene más imágenes.", B: "Está orientada a realizar tareas y funciones complejas con alta interacción del usuario, más que solo mostrar información.", C: "No usa HTML.", D: "Solo funciona en Chrome." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una App Web es software que se ejecuta en el navegador (ej. Gmail, Trello).",
        unidad: 1, orden: 6, subtema: "1.2 Definición de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál es una ventaja principal de las aplicaciones web sobre las de escritorio?",
        opciones: { A: "Funcionan sin internet siempre.", B: "No requieren instalación en el dispositivo del cliente y son accesibles desde cualquier lugar con navegador.", C: "Son más rápidas que el ensamblador.", D: "No usan memoria RAM." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La accesibilidad universal y la facilidad de actualización centralizada son sus mayores ventajas.",
        unidad: 1, orden: 7, subtema: "1.2 Definición de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué protocolo de comunicación utilizan fundamentalmente las aplicaciones web?",
        opciones: { A: "FTP.", B: "HTTP / HTTPS.", C: "SMTP.", D: "Telnet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. HTTP es el protocolo de transferencia de hipertexto que sustenta la web.",
        unidad: 1, orden: 8, subtema: "1.2 Definición de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué componente interpreta y ejecuta el código del lado del cliente en una web app?",
        opciones: { A: "El sistema operativo.", B: "El navegador web (Browser).", C: "El router.", D: "La tarjeta gráfica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El navegador renderiza HTML/CSS y ejecuta el JavaScript.",
        unidad: 1, orden: 9, subtema: "1.2 Definición de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué significa que una aplicación web sea 'Cross-platform'?",
        opciones: { A: "Que cruza la calle.", B: "Que puede funcionar en diferentes sistemas operativos (Windows, Mac, Linux, Android) siempre que tengan un navegador compatible.", C: "Que es muy cara.", D: "Que usa cables cruzados." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La independencia del SO es una característica clave de la web.",
        unidad: 1, orden: 10, subtema: "1.2 Definición de las aplicaciones web", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // ---------------------------------------------------------
    // 1.3 Tipos de aplicaciones web (General + Subtemas)
    // ---------------------------------------------------------
    
    // 1.3.1 Estáticas
    {
        pregunta: "¿Qué caracteriza a una página web estática?",
        opciones: { A: "Se mueve mucho.", B: "El contenido no cambia a menos que se edite manualmente el archivo HTML en el servidor; muestra lo mismo a todos los usuarios.", C: "Usa bases de datos complejas.", D: "Requiere login." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son archivos HTML planos entregados tal cual están almacenados.",
        unidad: 1, orden: 11, subtema: "1.3.1 Estáticas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál es una ventaja de los sitios estáticos modernos (Jamstack)?",
        opciones: { A: "Son lentos.", B: "Alta velocidad de carga, seguridad (menor superficie de ataque) y bajo costo de hospedaje.", C: "Permiten registros de usuarios complejos nativamente.", D: "Usan PHP antiguo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Al ser pre-renderizados y servidos por CDN, son extremadamente rápidos.",
        unidad: 1, orden: 12, subtema: "1.3.1 Estáticas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué lenguaje es suficiente para crear una web puramente estática?",
        opciones: { A: "PHP.", B: "HTML (y CSS para estilo).", C: "SQL.", D: "Java." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. No requieren procesamiento del lado del servidor.",
        unidad: 1, orden: 13, subtema: "1.3.1 Estáticas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Para qué escenario es ideal una web estática?",
        opciones: { A: "Una red social.", B: "Un portafolio personal o una landing page informativa.", C: "Una tienda en línea gigante.", D: "Un sistema bancario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Contenido que no cambia frecuentemente no necesita base de datos.",
        unidad: 1, orden: 14, subtema: "1.3.1 Estáticas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué generador de sitios estáticos es popular actualmente?",
        opciones: { A: "Wordpress.", B: "Jekyll, Hugo o Astro.", C: "MySQL.", D: "Tomcat." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Estas herramientas compilan plantillas y contenido en archivos HTML estáticos.",
        unidad: 1, orden: 15, subtema: "1.3.1 Estáticas", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // 1.3.2 Dinámicas
    {
        pregunta: "¿Qué define a una aplicación web dinámica?",
        opciones: { A: "Tiene animaciones.", B: "El contenido se genera en tiempo real procesando datos (usualmente de una BD) según la interacción del usuario.", C: "Siempre es igual.", D: "No usa servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La página 'se construye' al momento de pedirla (ej. tu perfil de Facebook).",
        unidad: 1, orden: 16, subtema: "1.3.2 Dinámicas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué elemento es esencial en el backend de una web dinámica para persistir información?",
        opciones: { A: "Una impresora.", B: "Una Base de Datos.", C: "Un monitor.", D: "Un teclado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La BD almacena usuarios, productos, comentarios, etc.",
        unidad: 1, orden: 17, subtema: "1.3.2 Dinámicas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué lenguajes son típicos para crear webs dinámicas del lado del servidor?",
        opciones: { A: "Solo HTML.", B: "PHP, Python, Ruby, Java, C#.", C: "CSS.", D: "Photoshop." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Estos lenguajes contienen la lógica para procesar datos y generar HTML.",
        unidad: 1, orden: 18, subtema: "1.3.2 Dinámicas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué es una SPA (Single Page Application) en el contexto de webs dinámicas?",
        opciones: { A: "Un spa de relajación.", B: "Una aplicación que carga una sola página HTML y actualiza el contenido dinámicamente vía JavaScript sin recargar todo el sitio.", C: "Una página muy larga.", D: "Una web lenta." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ofrece una experiencia fluida similar a una app de escritorio.",
        unidad: 1, orden: 19, subtema: "1.3.2 Dinámicas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál es un desafío de las webs dinámicas comparadas con las estáticas?",
        opciones: { A: "Son más fáciles de hackear.", B: "Requieren más recursos de servidor y gestión de seguridad (base de datos, sesiones).", C: "Son aburridas.", D: "Nadie las usa." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La complejidad de la infraestructura es mayor.",
        unidad: 1, orden: 20, subtema: "1.3.2 Dinámicas", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // 1.3.3 E-Commerce
    {
        pregunta: "¿Cuál es la función principal de una aplicación E-Commerce?",
        opciones: { A: "Mostrar noticias.", B: "Facilitar la compra y venta de productos o servicios a través de medios electrónicos.", C: "Jugar online.", D: "Chatear." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Incluye catálogo, carrito de compras y pasarela de pagos.",
        unidad: 1, orden: 21, subtema: "1.3.3 E-Commerce", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué elemento crítico de seguridad es obligatorio en un E-Commerce para procesar pagos?",
        opciones: { A: "Un logo bonito.", B: "Certificado SSL/TLS (HTTPS) para cifrar datos sensibles.", C: "Música de fondo.", D: "Fotos HD." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Sin HTTPS, los datos de tarjetas de crédito viajarían expuestos.",
        unidad: 1, orden: 22, subtema: "1.3.3 E-Commerce", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué es una 'Pasarela de Pago' (Payment Gateway)?",
        opciones: { A: "La puerta de la tienda.", B: "El servicio que autoriza y procesa pagos con tarjeta de crédito/débito en aplicaciones web (ej. Stripe, PayPal).", C: "Un banco.", D: "El carrito de compras." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Conecta el sitio web con la red bancaria.",
        unidad: 1, orden: 23, subtema: "1.3.3 E-Commerce", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué modelo de E-Commerce representa una tienda como Amazon vendiendo a consumidores finales?",
        opciones: { A: "B2B (Business to Business).", B: "B2C (Business to Consumer).", C: "C2C (Consumer to Consumer).", D: "G2C (Government to Consumer)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la venta directa de empresa a cliente.",
        unidad: 1, orden: 24, subtema: "1.3.3 E-Commerce", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué es el 'Carrito de Compras' a nivel técnico?",
        opciones: { A: "Un carrito real.", B: "Una estructura de datos (sesión o local storage) que almacena temporalmente los productos seleccionados antes del checkout.", C: "Una base de datos.", D: "Una imagen." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Mantiene el estado de la selección del usuario mientras navega.",
        unidad: 1, orden: 25, subtema: "1.3.3 E-Commerce", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // 1.3.4 Portal
    {
        pregunta: "¿Qué es un 'Portal Web'?",
        opciones: { A: "Una puerta mágica.", B: "Un sitio web que sirve como punto de entrada único a una variedad de recursos y servicios (correo, noticias, foros, buscadores).", C: "Un blog personal.", D: "Una página de error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ejemplos clásicos son Yahoo! o MSN, que aglomeran muchos servicios.",
        unidad: 1, orden: 26, subtema: "1.3.4 Portal", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué característica distingue a un 'Portal Corporativo' (Intranet)?",
        opciones: { A: "Es público para todos.", B: "El acceso está restringido a empleados y provee herramientas internas, documentos y aplicaciones de la empresa.", C: "Vende productos.", D: "Tiene juegos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Centraliza la información interna de la organización.",
        unidad: 1, orden: 27, subtema: "1.3.4 Portal", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué función cumple el 'Single Sign-On' (SSO) en los portales modernos?",
        opciones: { A: "Firmar documentos.", B: "Permitir al usuario acceder a múltiples aplicaciones o servicios del portal con una sola autenticación (un solo login).", C: "Bloquear usuarios.", D: "Borrar contraseñas." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Mejora la experiencia de usuario y la seguridad al centralizar la identidad.",
        unidad: 1, orden: 28, subtema: "1.3.4 Portal", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué es la personalización en un portal?",
        opciones: { A: "Poner tu foto.", B: "La capacidad de adaptar el contenido y los servicios mostrados según el perfil, rol o preferencias del usuario.", C: "Cambiar el color de fondo.", D: "Usar el nombre real." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un portal relevante muestra información pertinente para quien lo visita.",
        unidad: 1, orden: 29, subtema: "1.3.4 Portal", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál es la diferencia entre un Portal Vertical y uno Horizontal?",
        opciones: { A: "La orientación de la pantalla.", B: "El Horizontal cubre muchos temas generales (Yahoo); el Vertical se especializa en un nicho o industria específica (Portal de Medicina).", C: "El precio.", D: "El idioma." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Se refiere a la amplitud o profundidad del contenido.",
        unidad: 1, orden: 30, subtema: "1.3.4 Portal", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // 1.3.5 CMS
    {
        pregunta: "¿Qué significan las siglas CMS?",
        opciones: { A: "Computer Making System.", B: "Content Management System (Sistema de Gestión de Contenidos).", C: "Code Master Service.", D: "Customer Main Server." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es software para crear y administrar contenido digital.",
        unidad: 1, orden: 31, subtema: "1.3.5 CMS", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de usar un CMS como WordPress?",
        opciones: { A: "Es el único que existe.", B: "Permite a usuarios sin conocimientos técnicos de programación crear y editar sitios web fácilmente mediante una interfaz gráfica.", C: "Es el más rápido del mundo.", D: "No usa base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Democratizó la publicación en la web.",
        unidad: 1, orden: 32, subtema: "1.3.5 CMS", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué diferencia hay entre un CMS Tradicional (Acoplado) y un CMS Headless?",
        opciones: { A: "Ninguna.", B: "El tradicional une el backend y el frontend (plantillas); el Headless solo ofrece el contenido vía API y permite usar cualquier frontend (React, Vue, etc.).", C: "El Headless no tiene cabeza.", D: "El tradicional es más caro." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. El enfoque Headless es popular en arquitecturas modernas desacopladas.",
        unidad: 1, orden: 33, subtema: "1.3.5 CMS", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué son los 'Plugins' o 'Módulos' en un CMS?",
        opciones: { A: "Cables de corriente.", B: "Extensiones de software que se instalan para añadir funcionalidades específicas (SEO, seguridad, tienda) sin reprogramar el núcleo.", C: "Virus.", D: "Temas de diseño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permiten expandir las capacidades del CMS.",
        unidad: 1, orden: 34, subtema: "1.3.5 CMS", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de CMS orientado específicamente a E-Commerce?",
        opciones: { A: "Moodle.", B: "Magento (Adobe Commerce) o Shopify.", C: "Drupal.", D: "Joomla." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Aunque WordPress tiene WooCommerce, Magento es un CMS dedicado nativamente al comercio.",
        unidad: 1, orden: 35, subtema: "1.3.5 CMS", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // ---------------------------------------------------------
    // 1.4 Arquitecturas de aplicaciones web
    // ---------------------------------------------------------
    
    // 1.4.1 Modelo de dos capas
    {
        pregunta: "¿Cuáles son las dos capas en el modelo Cliente-Servidor tradicional (2-Tier)?",
        opciones: { A: "Capa 1 y Capa 2.", B: "Cliente (Interfaz + Lógica) y Servidor de Base de Datos.", C: "Frontend y Backend.", D: "HTML y CSS." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. En este modelo antiguo (Fat Client), la lógica de negocio solía residir en el cliente o en procedimientos almacenados de la BD.",
        unidad: 1, orden: 36, subtema: "1.4.1 Modelo de dos capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Cuál es una desventaja principal del modelo de dos capas?",
        opciones: { A: "Es muy rápido.", B: "Escalabilidad limitada y dificultad de mantenimiento, ya que actualizar la lógica requiere actualizar cada cliente.", C: "Es muy barato.", D: "No usa red." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Provoca acoplamiento fuerte entre la interfaz y los datos.",
        unidad: 1, orden: 37, subtema: "1.4.1 Modelo de dos capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Dónde se procesa la lógica de presentación en el modelo de dos capas?",
        opciones: { A: "En el cliente.", B: "En el servidor.", C: "En la nube.", D: "En el router." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. El cliente hace el trabajo pesado de visualización.",
        unidad: 1, orden: 38, subtema: "1.4.1 Modelo de dos capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué protocolo suele usarse para la comunicación directa en 2 capas?",
        opciones: { A: "HTTP.", B: "Sockets o protocolos nativos de base de datos (ej. SQL*Net, ODBC).", C: "FTP.", D: "SMTP." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. La conexión suele ser persistente y directa a los datos.",
        unidad: 1, orden: 39, subtema: "1.4.1 Modelo de dos capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Es común usar arquitectura de 2 capas en aplicaciones web modernas públicas?",
        opciones: { A: "Sí, es lo estándar.", B: "No, es inseguro exponer la base de datos directamente al cliente; se usa más en aplicaciones intranet antiguas.", C: "Solo en móviles.", D: "Siempre." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Exponer el puerto de la BD a internet es un riesgo crítico.",
        unidad: 1, orden: 40, subtema: "1.4.1 Modelo de dos capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // 1.4.2 Modelo de tres Capas
    {
        pregunta: "¿Cuáles son las tres capas estándar en este modelo (3-Tier)?",
        opciones: { A: "Presentación, Lógica de Negocio y Datos.", B: "Inicio, Nudo, Desenlace.", C: "Windows, Linux, Mac.", D: "HTML, JS, CSS." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Separa la interfaz (Cliente), el procesamiento (Servidor Web/App) y el almacenamiento (BD).",
        unidad: 1, orden: 41, subtema: "1.4.2 Modelo de tres Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué ventaja aporta separar la 'Lógica de Negocio' en una capa intermedia?",
        opciones: { A: "Ninguna.", B: "Desacoplamiento: se puede cambiar la base de datos o la interfaz sin reescribir toda la lógica, y mejora la seguridad.", C: "Hace el sistema más lento.", D: "Es más difícil." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Facilita el mantenimiento y la escalabilidad.",
        unidad: 1, orden: 42, subtema: "1.4.2 Modelo de tres Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿En qué capa se ejecuta un servidor web con PHP, Java o Node.js?",
        opciones: { A: "Capa de Presentación (Cliente).", B: "Capa de Lógica de Negocio (Aplicación).", C: "Capa de Datos.", D: "Capa de Red." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El servidor web/aplicación procesa las reglas antes de consultar la BD.",
        unidad: 1, orden: 43, subtema: "1.4.2 Modelo de tres Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué capa ve el usuario final?",
        opciones: { A: "Capa de Datos.", B: "Capa de Presentación (Navegador).", C: "Capa de Negocio.", D: "Capa de Servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El usuario interactúa con la interfaz gráfica renderizada.",
        unidad: 1, orden: 44, subtema: "1.4.2 Modelo de tres Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Por qué es más seguro el modelo de 3 capas que el de 2?",
        opciones: { A: "Porque usa antivirus.", B: "Porque el cliente nunca accede directamente a la base de datos; la capa intermedia actúa como filtro y escudo.", C: "Porque es más caro.", D: "Porque usa contraseñas largas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Reduce drásticamente el riesgo de inyecciones y accesos no autorizados a los datos crudos.",
        unidad: 1, orden: 45, subtema: "1.4.2 Modelo de tres Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // 1.4.3 Modelo de N Capas
    {
        pregunta: "¿Qué implica una arquitectura de N-Capas (Multicapa)?",
        opciones: { A: "Tener N servidores.", B: "Distribuir la aplicación en múltiples capas lógicas y físicas más allá de tres (ej. capas de servicios, microservicios, caché, integración).", C: "Usar N navegadores.", D: "Tener muchas pantallas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite sistemas empresariales complejos y altamente distribuidos.",
        unidad: 1, orden: 46, subtema: "1.4.3 Modelo de N Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué es la 'Escalabilidad Horizontal' facilitada por el modelo N-Capas?",
        opciones: { A: "Comprar monitores más anchos.", B: "Agregar más servidores (nodos) para distribuir la carga de una capa específica (ej. cluster de servidores web).", C: "Mejorar el CPU de un solo servidor.", D: "Poner los servidores acostados." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Se agregan más máquinas en lugar de hacer una máquina más potente.",
        unidad: 1, orden: 47, subtema: "1.4.3 Modelo de N Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué rol juegan los Microservicios en una arquitectura N-Capas moderna?",
        opciones: { A: "Son servicios pequeños y baratos.", B: "Descomponen la aplicación en servicios pequeños, independientes y autónomos que se comunican vía API.", C: "Son virus.", D: "Son bases de datos pequeñas." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Llevan la modularidad al extremo, permitiendo desplegar y escalar funciones individualmente.",
        unidad: 1, orden: 48, subtema: "1.4.3 Modelo de N Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué desventaja puede tener el modelo de N-Capas?",
        opciones: { A: "Es muy simple.", B: "Aumenta la complejidad de gestión, latencia de red y dificultad de depuración (debugging).", C: "Es inseguro.", D: "No soporta muchos usuarios." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Más capas significan más saltos de red y más piezas que pueden fallar.",
        unidad: 1, orden: 49, subtema: "1.4.3 Modelo de N Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },
    {
        pregunta: "¿Qué capa suele añadirse en arquitecturas N-Capas para mejorar el rendimiento de lectura?",
        opciones: { A: "Capa de Impresión.", B: "Capa de Caché (ej. Redis, Memcached).", C: "Capa de Teclado.", D: "Capa de Sonido." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Almacena datos frecuentes en memoria para no consultar la BD siempre.",
        unidad: 1, orden: 50, subtema: "1.4.3 Modelo de N Capas", tituloUnidad: "Fundamentos de aplicaciones web"
    },

    // =========================================================
    // UNIDAD 2: Servidores web y Ambiente de desarrollo
    // =========================================================

    // ---------------------------------------------------------
    // 2.1.1 Introducción a los Servidores Web y de aplicaciones
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es la función principal de un Servidor Web (HTTP Server)?",
        opciones: { A: "Crear páginas web.", B: "Escuchar peticiones HTTP de clientes y servir contenido estático (HTML, imágenes) o delegar peticiones dinámicas.", C: "Guardar contraseñas.", D: "Navegar en internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Apache y Nginx son ejemplos clásicos.",
        unidad: 2, orden: 51, subtema: "2.1.1 Introducción a los Servidores Web", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Cuál es la diferencia técnica entre un Servidor Web y un Servidor de Aplicaciones?",
        opciones: { A: "El precio.", B: "El Servidor Web maneja HTTP y contenido estático; el Servidor de Aplicaciones ejecuta lógica de negocio compleja, transacciones y conecta con BD (ej. Tomcat, JBoss).", C: "Son sinónimos.", D: "El de aplicaciones es para móviles." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Aunque hoy día las líneas son borrosas, esa es la distinción clásica.",
        unidad: 2, orden: 52, subtema: "2.1.1 Introducción a los Servidores Web", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué código de estado HTTP devuelve un servidor cuando todo ha ido bien?",
        opciones: { A: "404", B: "500", C: "200 OK", D: "301" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 200 significa éxito en la petición.",
        unidad: 2, orden: 53, subtema: "2.1.1 Introducción a los Servidores Web", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué puerto TCP utilizan por defecto los servidores web para tráfico HTTP no seguro?",
        opciones: { A: "21", B: "80", C: "443", D: "8080" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El puerto 80 es el estándar para web.",
        unidad: 2, orden: 54, subtema: "2.1.1 Introducción a los Servidores Web", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es un 'Virtual Host' en un servidor web?",
        opciones: { A: "Un fantasma.", B: "Una configuración que permite alojar múltiples sitios web (dominios) en una sola dirección IP/Servidor.", C: "Un usuario virtual.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite maximizar el uso del hardware.",
        unidad: 2, orden: 55, subtema: "2.1.1 Introducción a los Servidores Web", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },

    // ---------------------------------------------------------
    // 2.1.2 Instalación y configuración de servidores Web
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué archivo se modifica comúnmente para configurar un servidor Apache?",
        opciones: { A: "index.html", B: "httpd.conf o apache2.conf", C: "style.css", D: "config.exe" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ahí se definen puertos, módulos y rutas.",
        unidad: 2, orden: 56, subtema: "2.1.2 Instalación y configuración", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es LAMP, una pila popular para instalar servidores web?",
        opciones: { A: "Una lámpara.", B: "Linux, Apache, MySQL, PHP.", C: "Linux, Apple, Microsoft, Python.", D: "Local Area Map Protocol." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el stack open source más famoso de la historia web.",
        unidad: 2, orden: 57, subtema: "2.1.2 Instalación y configuración", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué se debe configurar para que el servidor web soporte HTTPS?",
        opciones: { A: "Un firewall.", B: "Instalar un Certificado SSL/TLS y configurar el puerto 443.", C: "Aumentar la RAM.", D: "Cambiar el dominio." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es necesario para cifrar la comunicación.",
        unidad: 2, orden: 58, subtema: "2.1.2 Instalación y configuración", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es el 'Document Root' en la configuración?",
        opciones: { A: "La contraseña del root.", B: "El directorio físico en el disco duro donde el servidor busca los archivos del sitio web para servirlos.", C: "Un documento legal.", D: "La papelera de reciclaje." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ej: /var/www/html en Linux.",
        unidad: 2, orden: 59, subtema: "2.1.2 Instalación y configuración", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué herramienta se suele usar en Linux para reiniciar el servicio web tras un cambio de configuración?",
        opciones: { A: "systemctl restart apache2 (o nginx)", B: "reboot computer", C: "format c:", D: "close window" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Systemd gestiona los servicios en distros modernas.",
        unidad: 2, orden: 60, subtema: "2.1.2 Instalación y configuración", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },

    // ---------------------------------------------------------
    // 2.1.3 Servidor IIS (Internet Information Services)
    // ---------------------------------------------------------
    {
        pregunta: "¿Quién desarrolla el servidor IIS?",
        opciones: { A: "Google.", B: "Apache Foundation.", C: "Microsoft.", D: "Apple." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el servidor web nativo de Windows Server.",
        unidad: 2, orden: 61, subtema: "2.1.3 Servidor Internet Information Services", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Con qué tecnología de backend se integra nativa y óptimamente IIS?",
        opciones: { A: "PHP.", B: "ASP.NET / .NET Core.", C: "Java.", D: "Ruby." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. IIS está diseñado para ejecutar aplicaciones .NET.",
        unidad: 2, orden: 62, subtema: "2.1.3 Servidor Internet Information Services", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué herramienta gráfica se usa para administrar IIS en Windows?",
        opciones: { A: "Panel de Control.", B: "IIS Manager (Administrador de Internet Information Services).", C: "Command Prompt.", D: "Visual Studio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una consola visual para gestionar sitios y pools.",
        unidad: 2, orden: 63, subtema: "2.1.3 Servidor Internet Information Services", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es un 'Application Pool' en IIS?",
        opciones: { A: "Una alberca.", B: "Un mecanismo para aislar procesos de aplicaciones web; si una app falla, no tumba a las demás en otros pools.", C: "Un grupo de usuarios.", D: "Una base de datos." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Provee aislamiento y estabilidad crítica.",
        unidad: 2, orden: 64, subtema: "2.1.3 Servidor Internet Information Services", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué archivo XML se usa para configurar reglas específicas de una aplicación en IIS (similar al .htaccess)?",
        opciones: { A: "web.config", B: "iis.conf", C: "settings.xml", D: "app.json" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Controla redirecciones, seguridad y configuraciones de .NET.",
        unidad: 2, orden: 65, subtema: "2.1.3 Servidor Internet Information Services", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },

    // ---------------------------------------------------------
    // 2.1.4 Otros servidores web (Tomcat)
    // ---------------------------------------------------------
    {
        pregunta: "¿Para qué lenguaje está diseñado específicamente Apache Tomcat?",
        opciones: { A: "PHP.", B: "Java (Servlets y JSP).", C: "Python.", D: "C#." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el contenedor de servlets más popular del mundo Java.",
        unidad: 2, orden: 66, subtema: "2.1.4 Otros servidores web (Tomcat)", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es Nginx y por qué es popular?",
        opciones: { A: "Un navegador.", B: "Un servidor web de alto rendimiento conocido por su arquitectura orientada a eventos, ideal como Proxy Inverso y balanceador de carga.", C: "Un virus.", D: "Un editor de texto." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Gestiona muchas conexiones concurrentes mejor que Apache.",
        unidad: 2, orden: 67, subtema: "2.1.4 Otros servidores web (Tomcat)", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué servidor web se utiliza comúnmente de forma embebida en aplicaciones Node.js?",
        opciones: { A: "IIS.", B: "El módulo 'http' nativo o frameworks como Express.", C: "Apache.", D: "Tomcat." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Node.js suele ejecutar su propio servidor.",
        unidad: 2, orden: 68, subtema: "2.1.4 Otros servidores web (Tomcat)", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "En el contexto de Tomcat, ¿qué es un archivo .WAR?",
        opciones: { A: "Un archivo de guerra.", B: "Web Application Archive; un paquete comprimido que contiene toda la aplicación Java lista para desplegar.", C: "Un error.", D: "Un video." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Es el estándar de distribución de apps Java Web.",
        unidad: 2, orden: 69, subtema: "2.1.4 Otros servidores web (Tomcat)", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es Caddy Server?",
        opciones: { A: "Un carrito de golf.", B: "Un servidor web moderno escrito en Go que destaca por habilitar HTTPS automáticamente por defecto.", C: "Un servidor viejo.", D: "Una base de datos." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Su facilidad de uso y HTTPS automático lo hacen muy popular recientemente.",
        unidad: 2, orden: 70, subtema: "2.1.4 Otros servidores web (Tomcat)", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },

    // ---------------------------------------------------------
    // 2.2. Servidor FTP
    // ---------------------------------------------------------
    {
        pregunta: "¿Para qué se utiliza un servidor FTP en desarrollo web?",
        opciones: { A: "Para chatear.", B: "Para subir (upload) los archivos de la aplicación web desde la máquina local del desarrollador al servidor remoto.", C: "Para enviar correos.", D: "Para diseñar imágenes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. File Transfer Protocol es el método clásico de despliegue.",
        unidad: 2, orden: 71, subtema: "2.2. Servidor FTP", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Cuál es la versión segura de FTP que se recomienda usar?",
        opciones: { A: "FTP simple.", B: "SFTP (SSH File Transfer Protocol) o FTPS.", C: "HTTP.", D: "Telnet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Cifra tanto los comandos como los datos transferidos.",
        unidad: 2, orden: 72, subtema: "2.2. Servidor FTP", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué software cliente es popular para conectarse a servidores FTP?",
        opciones: { A: "FileZilla.", B: "Paint.", C: "Word.", D: "Calculator." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. FileZilla es el cliente FTP más usado.",
        unidad: 2, orden: 73, subtema: "2.2. Servidor FTP", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué puertos utiliza típicamente FTP (modo activo)?",
        opciones: { A: "80 y 443.", B: "20 (Datos) y 21 (Control).", C: "22 y 23.", D: "3306." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Usa dos canales separados.",
        unidad: 2, orden: 74, subtema: "2.2. Servidor FTP", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es un usuario 'anónimo' en FTP?",
        opciones: { A: "Un hacker.", B: "Un método de acceso que permite entrar sin contraseña específica (usualmente solo lectura/público).", C: "Un administrador.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Debe deshabilitarse en entornos de producción seguros.",
        unidad: 2, orden: 75, subtema: "2.2. Servidor FTP", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },

    // ---------------------------------------------------------
    // 2.3 Ambiente de desarrollo
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un 'Entorno Local' de desarrollo (Localhost)?",
        opciones: { A: "Un cibercafé.", B: "Configurar el servidor web y la base de datos en la propia computadora del programador para desarrollar y probar sin internet.", C: "Un servidor en China.", D: "Una nube." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se accede vía 127.0.0.1 o localhost.",
        unidad: 2, orden: 76, subtema: "2.3 Ambiente de desarrollo", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué herramienta facilita tener un entorno de desarrollo LAMP/WAMP todo en uno?",
        opciones: { A: "XAMPP, WampServer o MAMP.", B: "Photoshop.", C: "Excel.", D: "Skype." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Instalan Apache, MySQL y PHP con un solo instalador.",
        unidad: 2, orden: 77, subtema: "2.3 Ambiente de desarrollo", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué ventaja tiene usar Docker para el ambiente de desarrollo?",
        opciones: { A: "Es un juego de barcos.", B: "Permite replicar el entorno exacto de producción usando contenedores, evitando el problema de 'en mi máquina funciona'.", C: "Hace la PC más rápida.", D: "No usa disco duro." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Estandariza las dependencias y versiones.",
        unidad: 2, orden: 78, subtema: "2.3 Ambiente de desarrollo", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué archivo es fundamental para gestionar dependencias en un entorno Node.js?",
        opciones: { A: "package.json", B: "index.html", C: "style.css", D: "readme.txt" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Define qué librerías necesita el proyecto.",
        unidad: 2, orden: 79, subtema: "2.3 Ambiente de desarrollo", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },
    {
        pregunta: "¿Qué es el 'Hot Reload' en un entorno de desarrollo moderno?",
        opciones: { A: "Calentar la computadora.", B: "Una función que actualiza automáticamente el navegador cuando guardas cambios en el código, sin tener que recargar manualmente.", C: "Un error de servidor.", D: "Reiniciar Windows." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Acelera drásticamente el flujo de trabajo del programador.",
        unidad: 2, orden: 80, subtema: "2.3 Ambiente de desarrollo", tituloUnidad: "Servidores web y Ambiente de desarrollo"
    },

    // =========================================================
    // UNIDAD 3: Programación del lado del cliente (Front-End)
    // =========================================================

    // ---------------------------------------------------------
    // 3.1 HTML5 (Etiquetas y Formularios)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué nueva etiqueta semántica introdujo HTML5 para definir la cabecera de un documento o sección?",
        opciones: { A: "<top>", B: "<head>", C: "<header>", D: "<div id='header'>" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. <header> da significado semántico, a diferencia de un <div> genérico.",
        unidad: 3, orden: 81, subtema: "3.1 HTML5", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué atributo de HTML5 en inputs de formulario permite mostrar un texto de ayuda que desaparece al escribir?",
        opciones: { A: "value", B: "placeholder", C: "alt", D: "title" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'placeholder' da una pista al usuario de qué escribir.",
        unidad: 3, orden: 82, subtema: "3.1 HTML5", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué etiqueta HTML5 se usa para reproducir video nativamente sin plugins como Flash?",
        opciones: { A: "<media>", B: "<video>", C: "<movie>", D: "<flash>" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. <video> transformó la multimedia en la web.",
        unidad: 3, orden: 83, subtema: "3.1 HTML5", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué atributo se usa en un formulario para hacer que un campo sea obligatorio?",
        opciones: { A: "validate", B: "mandatory", C: "required", D: "important" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El navegador impide el envío si el campo 'required' está vacío.",
        unidad: 3, orden: 84, subtema: "3.1 HTML5", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué tipo de input HTML5 muestra un selector de fecha nativo?",
        opciones: { A: "type='calendar'", B: "type='date'", C: "type='day'", D: "type='time'" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Despliega el calendario del sistema operativo.",
        unidad: 3, orden: 85, subtema: "3.1 HTML5", tituloUnidad: "Programación del lado del cliente"
    },

    // ---------------------------------------------------------
    // 3.2 Hojas de Estilo CSS
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué significa CSS?",
        opciones: { A: "Computer Style Sheets.", B: "Cascading Style Sheets (Hojas de Estilo en Cascada).", C: "Creative Style System.", D: "Colorful Site Sheets." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Controla la presentación visual del HTML.",
        unidad: 3, orden: 86, subtema: "3.2 Hojas de Estilo CSS", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué es el 'Box Model' (Modelo de Caja) en CSS?",
        opciones: { A: "Una caja de cartón.", B: "El concepto de que cada elemento HTML es una caja rectangular compuesta por: Contenido, Padding, Borde y Margen.", C: "Un layout grid.", D: "Un botón." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Entender esto es fundamental para el diseño web.",
        unidad: 3, orden: 87, subtema: "3.2 Hojas de Estilo CSS", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué propiedad CSS se usa para cambiar el color de fondo de un elemento?",
        opciones: { A: "color", B: "background-color", C: "bgcolor", D: "back-color" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'color' cambia el texto, 'background-color' el fondo.",
        unidad: 3, orden: 88, subtema: "3.2 Hojas de Estilo CSS", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué sistema de diseño moderno en CSS permite crear diseños bidimensionales (filas y columnas) complejos fácilmente?",
        opciones: { A: "Floats.", B: "CSS Grid Layout.", C: "Tables.", D: "Position absolute." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. CSS Grid es más potente que Flexbox para layouts completos.",
        unidad: 3, orden: 89, subtema: "3.2 Hojas de Estilo CSS", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué es una 'Media Query' (@media) en CSS?",
        opciones: { A: "Una pregunta a la prensa.", B: "Una regla que permite aplicar estilos diferentes según el tamaño de pantalla o dispositivo (base del Diseño Responsivo).", C: "Un video.", D: "Un error de estilo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite que la web se vea bien en móviles y escritorio.",
        unidad: 3, orden: 90, subtema: "3.2 Hojas de Estilo CSS", tituloUnidad: "Programación del lado del cliente"
    },

    // ---------------------------------------------------------
    // 3.3 JavaScript (Clases, Formularios, Eventos)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es el DOM (Document Object Model)?",
        opciones: { A: "Un señor.", B: "Una representación en árbol de la estructura del documento HTML que JavaScript puede manipular para cambiar contenido y estilos.", C: "Un tipo de variable.", D: "Un navegador." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es la interfaz entre JS y el HTML.",
        unidad: 3, orden: 91, subtema: "3.3 JavaScript", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "En JavaScript moderno (ES6+), ¿cómo se define una variable que no puede ser reasignada?",
        opciones: { A: "var", B: "let", C: "const", D: "static" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'const' define constantes.",
        unidad: 3, orden: 92, subtema: "3.3 JavaScript", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué evento de JavaScript se dispara cuando un usuario envía un formulario?",
        opciones: { A: "onclick", B: "onchange", C: "submit", D: "hover" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El evento 'submit' permite interceptar el envío para validar.",
        unidad: 3, orden: 93, subtema: "3.3 JavaScript", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué método se usa para prevenir que un formulario recargue la página al enviarse?",
        opciones: { A: "event.stop()", B: "event.preventDefault()", C: "event.halt()", D: "return false" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Esencial para validaciones asíncronas o SPAs.",
        unidad: 3, orden: 94, subtema: "3.3 JavaScript", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué es una 'Clase' en JavaScript (ES6)?",
        opciones: { A: "Un aula.", B: "Una plantilla (azúcar sintáctico sobre prototipos) para crear objetos que encapsulan datos y métodos.", C: "Un estilo CSS.", D: "Una función vieja." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Facilita la programación orientada a objetos en JS.",
        unidad: 3, orden: 95, subtema: "3.3 JavaScript", tituloUnidad: "Programación del lado del cliente"
    },

    // ---------------------------------------------------------
    // 3.4 jQuery
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es jQuery?",
        opciones: { A: "Un lenguaje nuevo.", B: "Una biblioteca de JavaScript rápida y pequeña diseñada para simplificar la manipulación del DOM y el manejo de eventos.", C: "Una base de datos.", D: "Un servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Su lema es 'Write less, do more'.",
        unidad: 3, orden: 96, subtema: "3.4 jQuery", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Cuál es el selector principal de jQuery?",
        opciones: { A: "?", B: "$()", C: "#", D: "@" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El signo de dólar accede a la librería.",
        unidad: 3, orden: 97, subtema: "3.4 jQuery", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Por qué ha disminuido el uso de jQuery en años recientes?",
        opciones: { A: "Es muy caro.", B: "Porque JavaScript nativo (Vanilla JS) ha evolucionado incorporando muchas de sus funciones y los frameworks modernos (React, Vue) usan Virtual DOM.", C: "Ya no funciona en Chrome.", D: "Es ilegal." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ya no es tan esencial como antes para compatibilidad entre navegadores.",
        unidad: 3, orden: 98, subtema: "3.4 jQuery", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Cómo se oculta un elemento con jQuery?",
        opciones: { A: "$(elemento).hide()", B: "$(elemento).invisible()", C: "$(elemento).gone()", D: "hide(elemento)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Método sencillo para display: none.",
        unidad: 3, orden: 99, subtema: "3.4 jQuery", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué facilita jQuery respecto a AJAX?",
        opciones: { A: "Nada.", B: "Provee métodos sencillos como $.ajax(), $.get() o $.post() para hacer peticiones asíncronas compatibles con todos los navegadores.", C: "Lo hace más lento.", D: "Lo bloquea." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Simplificaba enormemente el objeto XMLHttpRequest antiguo.",
        unidad: 3, orden: 100, subtema: "3.4 jQuery", tituloUnidad: "Programación del lado del cliente"
    },

    // ---------------------------------------------------------
    // 3.5 Ajax
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué permite la tecnología AJAX?",
        opciones: { A: "Limpiar la casa.", B: "Actualizar partes de una página web web intercambiando datos con el servidor en segundo plano, sin recargar la página completa.", C: "Usar Java.", D: "Ver videos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la base de la web dinámica moderna.",
        unidad: 3, orden: 101, subtema: "3.5 Ajax", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué formato de datos ha reemplazado mayormente a XML en el uso moderno de AJAX?",
        opciones: { A: "HTML.", B: "JSON (JavaScript Object Notation).", C: "TXT.", D: "CSV." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. JSON es más ligero y nativo para JS.",
        unidad: 3, orden: 102, subtema: "3.5 Ajax", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué API moderna de JavaScript reemplaza a XMLHttpRequest para hacer peticiones AJAX más limpias?",
        opciones: { A: "Fetch API.", B: "Get API.", C: "Request API.", D: "Pull API." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Fetch usa Promesas y es más legible.",
        unidad: 3, orden: 103, subtema: "3.5 Ajax", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué significa que una petición AJAX sea 'Asíncrona'?",
        opciones: { A: "Que es rápida.", B: "Que el navegador no se congela esperando la respuesta; el código sigue ejecutándose y maneja la respuesta cuando llega.", C: "Que ocurre al mismo tiempo.", D: "Que falla mucho." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Evita bloquear la interfaz de usuario.",
        unidad: 3, orden: 104, subtema: "3.5 Ajax", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué código de estado HTTP indica que una petición AJAX falló porque no encontró el recurso?",
        opciones: { A: "200", B: "404", C: "500", D: "302" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Not Found.",
        unidad: 3, orden: 105, subtema: "3.5 Ajax", tituloUnidad: "Programación del lado del cliente"
    },

    // ---------------------------------------------------------
    // 3.6 Seguridad en el cliente
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un ataque XSS (Cross-Site Scripting)?",
        opciones: { A: "Un cruce de cables.", B: "Inyectar scripts maliciosos (JS) en páginas web vistas por otros usuarios para robar cookies o sesiones.", C: "Adivinar contraseñas.", D: "Tirar el servidor." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ocurre cuando la web no sanea lo que el usuario escribe.",
        unidad: 3, orden: 106, subtema: "3.6 Seguridad en el cliente", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Por qué NUNCA se debe confiar en la validación del lado del cliente (JavaScript)?",
        opciones: { A: "Porque JS es lento.", B: "Porque el usuario puede desactivar JS o modificar el código en el navegador; siempre se debe validar también en el servidor.", C: "Porque es difícil.", D: "Es un mito, sí se confía." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La validación cliente es por UX, la del servidor es por seguridad.",
        unidad: 3, orden: 107, subtema: "3.6 Seguridad en el cliente", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué medida ayuda a prevenir ataques XSS?",
        opciones: { A: "Usar HTTPS.", B: "Escapar (Sanitize) todos los datos de entrada del usuario antes de mostrarlos en el HTML.", C: "Usar contraseñas largas.", D: "Reiniciar el navegador." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Convertir caracteres especiales en entidades HTML evita que se ejecuten como código.",
        unidad: 3, orden: 108, subtema: "3.6 Seguridad en el cliente", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Qué es CSRF (Cross-Site Request Forgery)?",
        opciones: { A: "Falsificación de firmas.", B: "Un ataque que obliga a un usuario autenticado a ejecutar acciones no deseadas en una aplicación web en la que está logueado.", C: "Robar WiFi.", D: "Un virus." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Se previene usando tokens anti-CSRF.",
        unidad: 3, orden: 109, subtema: "3.6 Seguridad en el cliente", tituloUnidad: "Programación del lado del cliente"
    },
    {
        pregunta: "¿Dónde NO se deben almacenar datos sensibles como contraseñas o claves API en el cliente?",
        opciones: { A: "En una libreta.", B: "En LocalStorage, SessionStorage o Cookies sin flag HttpOnly, ya que son accesibles vía JavaScript (XSS).", C: "En el servidor.", D: "En la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Cualquier cosa en el navegador es visible para el usuario o atacante.",
        unidad: 3, orden: 110, subtema: "3.6 Seguridad en el cliente", tituloUnidad: "Programación del lado del cliente"
    },
    // =========================================================
    // UNIDAD 4: Framework para desarrollo de Front-End
    // =========================================================

    // ---------------------------------------------------------
    // 4.1.1 Grid (Bootstrap)
    // ---------------------------------------------------------
    {
        pregunta: "¿En cuántas columnas se divide el sistema de rejilla (Grid System) de Bootstrap por defecto?",
        opciones: { A: "10 columnas.", B: "12 columnas.", C: "6 columnas.", D: "8 columnas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El sistema de 12 columnas permite una gran flexibilidad para dividir el ancho de la pantalla (ej. 6+6, 4+4+4, 3+9).",
        unidad: 4, orden: 111, subtema: "4.1.1 Grid", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué clase de Bootstrap se debe usar como contenedor padre inmediato de las columnas (.col-*)?",
        opciones: { A: ".container", B: ".row", C: ".grid", D: ".section" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La clase .row crea un grupo horizontal de columnas y gestiona los márgenes negativos.",
        unidad: 4, orden: 112, subtema: "4.1.1 Grid", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué significa la clase 'col-md-6' en el sistema Grid?",
        opciones: { A: "Ocupar 6 columnas en pantallas medianas (medium) o superiores.", B: "Ocupar 6 pixeles.", C: "Ocupar 6 columnas solo en móviles.", D: "Médico nivel 6." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. 'md' es el breakpoint para pantallas medianas (≥768px).",
        unidad: 4, orden: 113, subtema: "4.1.1 Grid", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Cuál es la función de los 'Breakpoints' (sm, md, lg, xl, xxl) en el Grid de Bootstrap?",
        opciones: { A: "Romper la página.", B: "Definir los puntos de ruptura donde el diseño cambia (Responsive Design) según el ancho de la pantalla.", C: "Cambiar el color.", D: "Hacer un descanso." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permiten que la web se adapte a celulares, tablets y monitores.",
        unidad: 4, orden: 114, subtema: "4.1.1 Grid", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "Si quieres que una columna ocupe todo el ancho en móvil pero la mitad en escritorio, ¿qué clases usarías?",
        opciones: { A: "col-12 col-lg-6", B: "col-6", C: "col-mobile-full", D: "width: 100%" },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. 'col-12' aplica desde el tamaño más pequeño hacia arriba, y 'col-lg-6' sobrescribe a partir de pantallas grandes.",
        unidad: 4, orden: 115, subtema: "4.1.1 Grid", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // ---------------------------------------------------------
    // 4.1.2 Elementos Bootstrap (Tipografía, Utilidades)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué hace la clase de utilidad '.text-center' en Bootstrap?",
        opciones: { A: "Centra un div verticalmente.", B: "Alinea el texto al centro (text-align: center).", C: "Pone el texto en negrita.", D: "Borra el texto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una utilidad rápida para alineación.",
        unidad: 4, orden: 116, subtema: "4.1.2 Elementos Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué clase se utiliza para que una imagen sea responsiva (se ajuste al ancho de su contenedor)?",
        opciones: { A: ".img-responsive", B: ".img-fluid", C: ".img-auto", D: ".img-resize" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. En Bootstrap 4 y 5, la clase es .img-fluid (antes era .img-responsive).",
        unidad: 4, orden: 117, subtema: "4.1.2 Elementos Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Cómo se definen los colores semánticos en Bootstrap (ej. para un botón de éxito)?",
        opciones: { A: "btn-green", B: "btn-success", C: "btn-ok", D: "btn-good" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Usa nombres semánticos: primary, secondary, success, danger, warning, info.",
        unidad: 4, orden: 118, subtema: "4.1.2 Elementos Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué utilidad de espaciado representa la clase 'mt-3'?",
        opciones: { A: "Margin Top nivel 3.", B: "Menu Top 3.", C: "Move Text 3.", D: "Make Table 3." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. 'm' es margin, 't' es top, y '3' es la escala de espaciado (rem).",
        unidad: 4, orden: 119, subtema: "4.1.2 Elementos Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué clase convierte un elemento <table> estándar en una tabla con estilo Bootstrap?",
        opciones: { A: ".bootstrap-table", B: ".table", C: ".grid-table", D: ".style-table" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La clase base .table aplica padding y bordes horizontales.",
        unidad: 4, orden: 120, subtema: "4.1.2 Elementos Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // ---------------------------------------------------------
    // 4.1.3 Componentes Bootstrap
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué componente de Bootstrap se utiliza para mostrar una barra de navegación responsiva que colapsa en un menú 'hamburguesa' en móviles?",
        opciones: { A: "Sidebar.", B: "Navbar.", C: "Header.", D: "Menu-bar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El componente Navbar es fundamental para la navegación del sitio.",
        unidad: 4, orden: 121, subtema: "4.1.3 Componentes Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué es un 'Modal' en Bootstrap?",
        opciones: { A: "Un modo de color.", B: "Una ventana emergente (pop-up) que se superpone al contenido actual y requiere interacción del usuario.", C: "Un botón grande.", D: "Un pie de página." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Se usa para avisos, formularios rápidos o confirmaciones.",
        unidad: 4, orden: 122, subtema: "4.1.3 Componentes Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué componente flexible sirve para mostrar contenido en un contenedor con borde, imagen opcional, título y texto (muy usado en blogs o tiendas)?",
        opciones: { A: "Box.", B: "Card (Tarjeta).", C: "Panel.", D: "Jumbotron." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las Cards reemplazaron a los paneles y thumbnails de versiones antiguas.",
        unidad: 4, orden: 123, subtema: "4.1.3 Componentes Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Cómo se llama el componente que muestra una serie de imágenes o diapositivas rotativas?",
        opciones: { A: "Spinner.", B: "Carousel.", C: "Rotator.", D: "Slider." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El Carousel es un slideshow interactivo.",
        unidad: 4, orden: 124, subtema: "4.1.3 Componentes Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué componente se usa para mostrar mensajes de retroalimentación contextual (éxito, error, aviso) al usuario?",
        opciones: { A: "Popup.", B: "Alert.", C: "Warning-box.", D: "Notification." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las alertas usan colores semánticos (alert-success, alert-danger).",
        unidad: 4, orden: 125, subtema: "4.1.3 Componentes Bootstrap", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // ---------------------------------------------------------
    // 4.1.4 Formularios (Bootstrap)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué clase se aplica a los elementos <input>, <textarea> y <select> para que adopten el estilo de Bootstrap y ocupen el 100% del ancho?",
        opciones: { A: ".input-style", B: ".form-control", C: ".bootstrap-input", D: ".field" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. .form-control es la clase clave para estilizar inputs.",
        unidad: 4, orden: 126, subtema: "4.1.4 Formularios", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué clase se usa para agrupar una etiqueta (label) y su control de formulario para asegurar un espaciado correcto?",
        opciones: { A: ".form-group (o margin utilities en v5).", B: ".input-group.", C: ".form-row.", D: ".label-box." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. En Bootstrap 4 era .form-group; en v5 se usan utilidades de margen (mb-3), pero el concepto de agrupación persiste.",
        unidad: 4, orden: 127, subtema: "4.1.4 Formularios", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué es un 'Input Group' en Bootstrap?",
        opciones: { A: "Varios formularios.", B: "Un componente que permite añadir texto, botones o iconos justo al lado (pegado) de un input.", C: "Un grupo de usuarios.", D: "Una validación." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Útil para poner el símbolo de '$' o '@' pegado al campo de texto.",
        unidad: 4, orden: 128, subtema: "4.1.4 Formularios", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Cómo se valida visualmente un formulario en Bootstrap?",
        opciones: { A: "No se puede.", B: "Aplicando las clases .is-valid o .is-invalid al input, lo que añade bordes verdes o rojos e iconos.", C: "Usando JavaScript puro.", D: "Borrando el formulario." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Bootstrap provee estilos predefinidos para la validación del lado del cliente.",
        unidad: 4, orden: 129, subtema: "4.1.4 Formularios", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué clase se usa para crear un botón de envío de formulario con el estilo primario?",
        opciones: { A: "button-blue", B: "btn btn-primary", C: "submit-style", D: "btn-main" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Requiere la clase base 'btn' y la modificadora 'btn-primary'.",
        unidad: 4, orden: 130, subtema: "4.1.4 Formularios", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // ---------------------------------------------------------
    // 4.1.5. Template
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un 'Starter Template' de Bootstrap?",
        opciones: { A: "Una plantilla para cartas.", B: "Un archivo HTML básico que incluye la estructura doctype correcta y los enlaces CDN a CSS y JS de Bootstrap necesarios para empezar.", C: "Un dibujo.", D: "Un servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el punto de partida estándar para evitar errores de configuración inicial.",
        unidad: 4, orden: 131, subtema: "4.1.5. Template", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué etiqueta <meta> es esencial incluir en el <head> del template para asegurar que el diseño responsivo funcione en móviles?",
        opciones: { A: "<meta name='viewport' content='width=device-width, initial-scale=1'>", B: "<meta charset='utf-8'>", C: "<meta name='author'>", D: "<meta name='keywords'>" },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. Sin el viewport, los móviles renderizan la web como si fuera escritorio (zoom out).",
        unidad: 4, orden: 132, subtema: "4.1.5. Template", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué es un CDN (Content Delivery Network) en el contexto de usar un template de Bootstrap?",
        opciones: { A: "Un canal de noticias.", B: "Una red de servidores que entregan los archivos de Bootstrap (CSS/JS) rápidamente al usuario sin tener que descargarlos en tu propio servidor.", C: "Un tipo de monitor.", D: "Un lenguaje." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Acelera la carga y aprovecha el caché del navegador.",
        unidad: 4, orden: 133, subtema: "4.1.5. Template", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Dónde se recomienda colocar el enlace al script JS de Bootstrap en el template?",
        opciones: { A: "En el <head>.", B: "Justo antes de cerrar la etiqueta </body> para no bloquear la carga visual del HTML.", C: "En el CSS.", D: "Fuera del HTML." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es una buena práctica de rendimiento web.",
        unidad: 4, orden: 134, subtema: "4.1.5. Template", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué ventaja tiene comprar o descargar un Template Premium de Bootstrap?",
        opciones: { A: "Ninguna.", B: "Ahorra tiempo de diseño al proveer componentes pre-construidos, layouts de dashboard y estilos personalizados listos para usar.", C: "Es gratis.", D: "Es más lento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los templates admin (dashboards) son muy comunes en desarrollo profesional.",
        unidad: 4, orden: 135, subtema: "4.1.5. Template", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // ---------------------------------------------------------
    // 4.2.1 Componentes (React)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un Componente en React?",
        opciones: { A: "Un cable.", B: "Una pieza de código reutilizable y aislada que retorna elementos HTML (JSX) y controla su propia lógica.", C: "Una base de datos.", D: "Un servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el bloque de construcción fundamental de React.",
        unidad: 4, orden: 136, subtema: "4.2.1 Componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué es JSX?",
        opciones: { A: "JavaScript XML, una extensión de sintaxis que permite escribir código tipo HTML dentro de JavaScript.", B: "Java Super X.", C: "Un archivo de imagen.", D: "Un error." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Hace que escribir estructuras de componentes sea intuitivo.",
        unidad: 4, orden: 137, subtema: "4.2.1 Componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Cuál es la diferencia entre un Componente Funcional y uno de Clase en versiones modernas de React?",
        opciones: { A: "Los de clase son mejores.", B: "Los funcionales son más simples y ahora pueden usar 'Hooks' para manejar estado, volviéndose el estándar moderno.", C: "Los funcionales no pueden renderizar HTML.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Antes los funcionales eran 'stateless', pero los Hooks cambiaron eso.",
        unidad: 4, orden: 138, subtema: "4.2.1 Componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué regla estricta tiene React sobre el retorno de un componente?",
        opciones: { A: "Debe retornar un solo elemento padre (root element) o un Fragmento.", B: "Puede retornar múltiples elementos sueltos.", C: "No debe retornar nada.", D: "Debe retornar un string." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. JSX debe tener un único nodo raíz.",
        unidad: 4, orden: 139, subtema: "4.2.1 Componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Cómo se inserta una variable de JavaScript dentro del JSX?",
        opciones: { A: "Usando comillas.", B: "Usando llaves { variable }.", C: "Usando paréntesis (variable).", D: "Usando corchetes [variable]." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las llaves indican al transpilador que lo de adentro es código JS.",
        unidad: 4, orden: 140, subtema: "4.2.1 Componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // ---------------------------------------------------------
    // 4.2.2 Manejo de componentes (Props, State)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué son los 'Props' (Propiedades) en React?",
        opciones: { A: "Propaganda.", B: "Mecanismo para pasar datos de un componente padre a un componente hijo (son de solo lectura).", C: "Propinas.", D: "Variables globales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permiten la comunicación unidireccional hacia abajo.",
        unidad: 4, orden: 141, subtema: "4.2.2 Manejo de componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué es el 'State' (Estado) de un componente?",
        opciones: { A: "El país donde está.", B: "Un objeto interno que almacena datos dinámicos que pueden cambiar con el tiempo y provocar un re-renderizado del componente.", C: "Un archivo estático.", D: "El diseño CSS." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El estado es la memoria del componente.",
        unidad: 4, orden: 142, subtema: "4.2.2 Manejo de componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué Hook se utiliza en componentes funcionales para manejar el estado?",
        opciones: { A: "useEffect", B: "useState", C: "useHistory", D: "useStateful" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ejemplo: const [count, setCount] = useState(0);",
        unidad: 4, orden: 143, subtema: "4.2.2 Manejo de componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué sucede automáticamente cuando cambia el estado (state) o los props de un componente?",
        opciones: { A: "Se apaga la computadora.", B: "React actualiza (re-renderiza) la interfaz de usuario para reflejar los cambios.", C: "Se borra el código.", D: "Nada." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es el núcleo de la reactividad de React.",
        unidad: 4, orden: 144, subtema: "4.2.2 Manejo de componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Para qué sirve el Hook 'useEffect'?",
        opciones: { A: "Para estilos CSS.", B: "Para manejar efectos secundarios (side effects) como llamadas a APIs, suscripciones o manipulación manual del DOM.", C: "Para crear botones.", D: "Para sumar números." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Reemplaza a los métodos de ciclo de vida antiguos (componentDidMount, etc.).",
        unidad: 4, orden: 145, subtema: "4.2.2 Manejo de componentes", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // ---------------------------------------------------------
    // 4.3 Otros Frameworks
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es Vue.js?",
        opciones: { A: "Un virus.", B: "Un framework progresivo de JavaScript para construir interfaces, conocido por su curva de aprendizaje suave y flexibilidad.", C: "Un lenguaje de servidor.", D: "Una base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una alternativa popular a React y Angular.",
        unidad: 4, orden: 146, subtema: "4.3 Otros Framework", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué diferencia principal tiene Angular (de Google) respecto a React?",
        opciones: { A: "Angular es solo una librería, React es un framework completo.", B: "Angular es un framework completo y robusto (MVC) que incluye todo (routing, http) 'out of the box', mientras que React es una librería enfocada solo en la vista.", C: "Angular usa Python.", D: "React es más difícil." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Angular es una solución 'todo incluido' más opinada.",
        unidad: 4, orden: 147, subtema: "4.3 Otros Framework", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué es Svelte?",
        opciones: { A: "Un compilador.", B: "Un framework que, a diferencia de React/Vue, compila el código en el paso de construcción (build time) a JavaScript puro optimizado, sin usar Virtual DOM.", C: "Un editor de texto.", D: "Un navegador." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Esto resulta en aplicaciones muy rápidas y ligeras.",
        unidad: 4, orden: 148, subtema: "4.3 Otros Framework", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Qué lenguaje utiliza Angular obligatoriamente para el desarrollo?",
        opciones: { A: "JavaScript puro.", B: "TypeScript.", C: "CoffeeScript.", D: "Java." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. TypeScript añade tipado estático, lo que mejora la robustez en proyectos grandes.",
        unidad: 4, orden: 149, subtema: "4.3 Otros Framework", tituloUnidad: "Framework para desarrollo de Front-End"
    },
    {
        pregunta: "¿Cuál es el propósito común de todos estos frameworks (React, Vue, Angular)?",
        opciones: { A: "Hacer el código más largo.", B: "Facilitar la creación de interfaces de usuario interactivas, mantenibles y basadas en componentes (SPAs).", C: "Hackear servidores.", D: "Diseñar bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Todos resuelven el problema de la complejidad en el frontend moderno.",
        unidad: 4, orden: 150, subtema: "4.3 Otros Framework", tituloUnidad: "Framework para desarrollo de Front-End"
    },

    // =========================================================
    // UNIDAD 5: Programación del lado del servidor (Back-End)
    // =========================================================

    // ---------------------------------------------------------
    // 5.1 Procesamiento del lado del servidor
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué ocurre en el procesamiento del lado del servidor?",
        opciones: { A: "Se renderizan las imágenes.", B: "El servidor recibe una petición, ejecuta lógica (acceso a BD, cálculos), genera una respuesta (HTML/JSON) y la envía al cliente.", C: "El usuario hace clic.", D: "El navegador ejecuta JS." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es la 'cocina' donde se prepara la información antes de servirla.",
        unidad: 5, orden: 151, subtema: "5.1 Procesamiento del lado del servidor.", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Por qué ciertas validaciones de seguridad DEBEN hacerse en el lado del servidor?",
        opciones: { A: "Porque es más rápido.", B: "Porque el cliente (navegador) es un entorno no confiable y manipulable por el usuario.", C: "Porque HTML no sabe sumar.", D: "Es opcional." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Never trust the client' es la regla de oro.",
        unidad: 5, orden: 152, subtema: "5.1 Procesamiento del lado del servidor.", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es el SSR (Server Side Rendering)?",
        opciones: { A: "Super Server Run.", B: "Generar el HTML completo con contenido en el servidor y enviarlo listo al navegador, mejorando el SEO y la carga inicial.", C: "Renderizar en la tarjeta gráfica.", D: "Usar solo JavaScript en el cliente." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Contrario a las SPAs puras que renderizan en el cliente.",
        unidad: 5, orden: 153, subtema: "5.1 Procesamiento del lado del servidor.", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué significa que un lenguaje de servidor sea 'Stateless' (sin estado) por defecto en HTTP?",
        opciones: { A: "Que no tiene gobierno.", B: "Que no recuerda peticiones anteriores; cada petición es independiente, por lo que se usan Sesiones o Cookies para recordar al usuario.", C: "Que es lento.", D: "Que no usa memoria." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. HTTP no guarda memoria de la interacción previa.",
        unidad: 5, orden: 154, subtema: "5.1 Procesamiento del lado del servidor.", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es una API RESTful en el backend?",
        opciones: { A: "Un programa para descansar.", B: "Una interfaz que expone datos y funcionalidades del servidor usando verbos HTTP estándar y formatos como JSON, sin entregar HTML visual.", C: "Una página web.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite que el backend sirva tanto a webs como a apps móviles.",
        unidad: 5, orden: 155, subtema: "5.1 Procesamiento del lado del servidor.", tituloUnidad: "Programación del lado del servidor"
    },

    // ---------------------------------------------------------
    // 5.2.1 React (En el contexto Backend/SSR)
    // ---------------------------------------------------------
    {
        pregunta: "Aunque React es de frontend, ¿qué framework permite usar React para renderizado en el servidor (Backend/SSR)?",
        opciones: { A: "jQuery.", B: "Next.js.", C: "Django.", D: "Laravel." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Next.js es el estándar para React en el servidor.",
        unidad: 5, orden: 156, subtema: "5.2.1 React", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué ventaja tiene usar React en el servidor (Next.js) para SEO?",
        opciones: { A: "Ninguna.", B: "Los buscadores (Google) reciben el contenido HTML ya listo, lo que facilita la indexación comparado con una SPA vacía.", C: "Es más barato.", D: "Usa menos código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es crucial para sitios públicos que necesitan posicionamiento.",
        unidad: 5, orden: 157, subtema: "5.2.1 React", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es la 'Hidratación' (Hydration) en React SSR?",
        opciones: { A: "Tomar agua.", B: "El proceso donde el JavaScript del lado del cliente se 'adhiere' al HTML estático renderizado por el servidor para hacerlo interactivo.", C: "Limpiar el código.", D: "Un error de memoria." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Convierte la página estática en una aplicación React viva.",
        unidad: 5, orden: 158, subtema: "5.2.1 React", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué entorno de ejecución permite correr JavaScript (y por ende React) fuera del navegador, en el servidor?",
        opciones: { A: "JVM.", B: "Node.js.", C: ".NET CLR.", D: "Python VM." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Node.js es el runtime que hace posible el JS en el backend.",
        unidad: 5, orden: 159, subtema: "5.2.1 React", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué función de Next.js se usa para obtener datos en el servidor antes de renderizar la página?",
        opciones: { A: "getServerSideProps()", B: "useEffect()", C: "onclick()", D: "fetchData()" },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. Ejecuta código de backend antes de enviar el HTML.",
        unidad: 5, orden: 160, subtema: "5.2.1 React", tituloUnidad: "Programación del lado del servidor"
    },

    // ---------------------------------------------------------
    // 5.2.2 Angular (En el contexto Backend/SSR)
    // ---------------------------------------------------------
    {
        pregunta: "¿Cómo se llama la tecnología para renderizar aplicaciones Angular en el servidor?",
        opciones: { A: "Angular Backend.", B: "Angular Universal.", C: "Angular Server.", D: "Node-Angular." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite SSR con Angular.",
        unidad: 5, orden: 161, subtema: "5.2.2 Angular", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "Al usar Angular Universal, ¿dónde se ejecuta la primera carga de la aplicación?",
        opciones: { A: "En el navegador.", B: "En el servidor web (Node.js).", C: "En la base de datos.", D: "En el router." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El servidor pre-renderiza la vista inicial.",
        unidad: 5, orden: 162, subtema: "5.2.2 Angular", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Por qué usarías Angular en el backend (SSR) en lugar de solo en el cliente?",
        opciones: { A: "Para mejorar el tiempo de primera pintura (FCP) y el SEO.", B: "Porque es obligatorio.", C: "Para gastar más RAM.", D: "Para ocultar el código." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Mejora la percepción de velocidad del usuario.",
        unidad: 5, orden: 163, subtema: "5.2.2 Angular", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué restricción tienes al escribir código para Angular Universal (Backend)?",
        opciones: { A: "Ninguna.", B: "No puedes acceder a objetos específicos del navegador como 'window', 'document' o 'localStorage' directamente porque no existen en el servidor.", C: "No puedes usar variables.", D: "No puedes usar funciones." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. El servidor no tiene ventana ni DOM visual.",
        unidad: 5, orden: 164, subtema: "5.2.2 Angular", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué patrón de diseño utiliza Angular fuertemente, tanto en cliente como en su integración de servidor?",
        opciones: { A: "Inyección de Dependencias.", B: "Spaghetti Code.", C: "Global Variables.", D: "No usa patrones." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es el núcleo de la arquitectura de Angular.",
        unidad: 5, orden: 165, subtema: "5.2.2 Angular", tituloUnidad: "Programación del lado del servidor"
    },

    // ---------------------------------------------------------
    // 5.2.3 Otros ambientes (Java, C#, Django, php, laravel)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué lenguaje de backend se asocia con el framework Django?",
        opciones: { A: "Java.", B: "Python.", C: "Ruby.", D: "PHP." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Django es un framework de alto nivel para Python.",
        unidad: 5, orden: 166, subtema: "5.2.3 Otros ambientes", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es Laravel?",
        opciones: { A: "Un lenguaje.", B: "Un framework popular y elegante para PHP.", C: "Una base de datos.", D: "Un servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Modernizó el desarrollo en PHP con sintaxis expresiva.",
        unidad: 5, orden: 167, subtema: "5.2.3 Otros ambientes", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué tecnología de Microsoft utiliza C# para desarrollo web?",
        opciones: { A: "Spring Boot.", B: "ASP.NET Core.", C: "Flask.", D: "JSP." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el framework web robusto de .NET.",
        unidad: 5, orden: 168, subtema: "5.2.3 Otros ambientes", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué framework de Java es el estándar de facto para microservicios y aplicaciones empresariales modernas?",
        opciones: { A: "Struts.", B: "Spring Boot.", C: "Swing.", D: "Laravel." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Facilita la creación de aplicaciones Spring stand-alone.",
        unidad: 5, orden: 169, subtema: "5.2.3 Otros ambientes", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Cuál es una ventaja de usar PHP en el backend?",
        opciones: { A: "Es el más nuevo.", B: "Es fácil de desplegar, tiene un coste de hosting muy bajo y una comunidad inmensa (WordPress corre sobre él).", C: "Es el más seguro.", D: "Compila a binario." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Sigue siendo dominante en la web por su facilidad de uso.",
        unidad: 5, orden: 170, subtema: "5.2.3 Otros ambientes", tituloUnidad: "Programación del lado del servidor"
    },

    // ---------------------------------------------------------
    // 5.3 Conceptos básicos (Subtemas 5.3.1 a 5.3.5)
    // ---------------------------------------------------------

    // 5.3.1 Operadores
    {
        pregunta: "En la mayoría de lenguajes backend (C#, Java, JS), ¿qué operador se usa para 'Y lógico'?",
        opciones: { A: "OR", B: "&&", C: "||", D: "!" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. && devuelve true solo si ambos operandos son true.",
        unidad: 5, orden: 171, subtema: "5.3.1 Operadores", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué diferencia hay entre '==' y '===' en lenguajes como JavaScript/PHP?",
        opciones: { A: "Ninguna.", B: "'==' compara solo valor (con conversión de tipo implícita), '===' compara valor y tipo estricto.", C: "'===' es asignación.", D: "'==' es para texto." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Siempre se recomienda usar la comparación estricta para evitar errores.",
        unidad: 5, orden: 172, subtema: "5.3.1 Operadores", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué hace el operador módulo (%)?",
        opciones: { A: "Divide.", B: "Devuelve el residuo de una división entera.", C: "Calcula porcentaje.", D: "Multiplica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Útil para determinar si un número es par o impar.",
        unidad: 5, orden: 173, subtema: "5.3.1 Operadores", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es un operador ternario?",
        opciones: { A: "Una operación de tres pasos.", B: "Una forma abreviada de 'if-else' en una línea (condición ? valor_si_true : valor_si_false).", C: "Una suma de tres números.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Mejora la legibilidad en asignaciones simples.",
        unidad: 5, orden: 174, subtema: "5.3.1 Operadores", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué operador se usa para concatenar strings en PHP (diferente a JS/Java)?",
        opciones: { A: "+", B: ".", C: "&", D: "," },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. En PHP se usa el punto ( . ), mientras que en JS/Java se usa el más ( + ).",
        unidad: 5, orden: 175, subtema: "5.3.1 Operadores", tituloUnidad: "Programación del lado del servidor"
    },

    // 5.3.2 Sentencias
    {
        pregunta: "¿Qué estructura de control se usa para iterar un bloque de código un número conocido de veces?",
        opciones: { A: "if", B: "for loop", C: "while", D: "switch" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El bucle 'for' es ideal cuando sabes el límite.",
        unidad: 5, orden: 176, subtema: "5.3.2 Sentencias", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué hace la sentencia 'break' dentro de un bucle?",
        opciones: { A: "Rompe la computadora.", B: "Termina inmediatamente la ejecución del bucle y sale de él.", C: "Pausa el bucle.", D: "Reinicia el bucle." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Útil para salir antes de tiempo si se cumple una condición.",
        unidad: 5, orden: 177, subtema: "5.3.2 Sentencias", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Cuándo es preferible usar un 'Switch' en lugar de múltiples 'If-Else'?",
        opciones: { A: "Nunca.", B: "Cuando se evalúa una misma variable contra múltiples valores posibles fijos, mejorando la legibilidad.", C: "Cuando hay rangos numéricos.", D: "En bucles." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Switch es más limpio para menús o estados discretos.",
        unidad: 5, orden: 178, subtema: "5.3.2 Sentencias", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué diferencia hay entre 'While' y 'Do-While'?",
        opciones: { A: "Ninguna.", B: "While evalúa la condición al principio (puede no ejecutarse nunca), Do-While evalúa al final (se ejecuta al menos una vez).", C: "While es más rápido.", D: "Do-While es obsoleto." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Do-While garantiza una ejecución.",
        unidad: 5, orden: 179, subtema: "5.3.2 Sentencias", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué sentencia se usa para manejar excepciones (errores) en el backend?",
        opciones: { A: "if-error", B: "try-catch-finally", C: "on-error", D: "stop" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite capturar errores sin detener el servidor.",
        unidad: 5, orden: 180, subtema: "5.3.2 Sentencias", tituloUnidad: "Programación del lado del servidor"
    },

    // 5.3.3 Arreglos
    {
        pregunta: "¿Qué es un Arreglo (Array)?",
        opciones: { A: "Un error corregido.", B: "Una estructura de datos que almacena una colección de elementos (valores), accesibles por un índice.", C: "Una función.", D: "Una variable sola." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es fundamental para listas de datos.",
        unidad: 5, orden: 181, subtema: "5.3.3 Arreglos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Cuál es el índice del primer elemento en un arreglo estándar?",
        opciones: { A: "1", B: "0", C: "-1", D: "A" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los arreglos son 'zero-indexed'.",
        unidad: 5, orden: 182, subtema: "5.3.3 Arreglos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es un Arreglo Asociativo (o Diccionario/Map)?",
        opciones: { A: "Un arreglo desordenado.", B: "Un arreglo donde los índices no son números secuenciales, sino claves (strings) asociadas a valores (Key-Value pairs).", C: "Una lista de compras.", D: "Un arreglo vacío." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Común en PHP y Python.",
        unidad: 5, orden: 183, subtema: "5.3.3 Arreglos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué función común se usa para recorrer cada elemento de un arreglo y ejecutar código por cada uno?",
        opciones: { A: "forEach (o map).", B: "split.", C: "join.", D: "concat." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. 'foreach' es esencial para procesar listas.",
        unidad: 5, orden: 184, subtema: "5.3.3 Arreglos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es un Arreglo Multidimensional?",
        opciones: { A: "Un arreglo en 3D.", B: "Un arreglo que contiene otros arreglos como elementos (ej. una matriz o tabla).", C: "Un arreglo muy grande.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Se usa para representar grillas o datos complejos.",
        unidad: 5, orden: 185, subtema: "5.3.3 Arreglos", tituloUnidad: "Programación del lado del servidor"
    },

    // 5.3.4 Funciones y bibliotecas
    {
        pregunta: "¿Qué es una función en programación?",
        opciones: { A: "Un botón.", B: "Un bloque de código reutilizable diseñado para realizar una tarea específica, que puede recibir parámetros y devolver un valor.", C: "Una variable.", D: "Un comentario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Promueve la modularidad y evita repetir código.",
        unidad: 5, orden: 186, subtema: "5.3.4 Funciones y bibliotecas", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué son los parámetros de una función?",
        opciones: { A: "El nombre de la función.", B: "Valores de entrada que la función espera recibir para trabajar con ellos.", C: "El resultado.", D: "Errores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son las variables que se pasan dentro de los paréntesis.",
        unidad: 5, orden: 187, subtema: "5.3.4 Funciones y bibliotecas", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es una Biblioteca (Library) en el backend?",
        opciones: { A: "Un edificio.", B: "Conjunto de funciones y clases preescritas que los desarrolladores pueden importar para añadir funcionalidades (ej. procesar PDFs, fechas).", C: "Una base de datos.", D: "Un servidor." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ahorra tiempo al usar código de terceros.",
        unidad: 5, orden: 188, subtema: "5.3.4 Funciones y bibliotecas", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué palabra clave se usa para devolver un valor desde una función?",
        opciones: { A: "give", B: "return", C: "send", D: "back" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'return' finaliza la función y entrega el dato.",
        unidad: 5, orden: 189, subtema: "5.3.4 Funciones y bibliotecas", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es una función anónima (o Lambda)?",
        opciones: { A: "Una función sin nombre, a menudo usada como callback o argumento.", B: "Una función secreta.", C: "Una función que no hace nada.", D: "Un virus." },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. Muy comunes en programación funcional y JS moderno (arrow functions).",
        unidad: 5, orden: 190, subtema: "5.3.4 Funciones y bibliotecas", tituloUnidad: "Programación del lado del servidor"
    },

    // 5.3.5 Validaciones de formularios (Lado Servidor)
    {
        pregunta: "¿Por qué es indispensable validar formularios en el servidor aunque ya se validen en el cliente?",
        opciones: { A: "Por diversión.", B: "Seguridad. Un atacante puede saltarse la validación del navegador enviando peticiones HTTP directas (ej. con Postman/cURL).", C: "Para hacerlo más lento.", D: "No es indispensable." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La validación del servidor es la que realmente protege la base de datos.",
        unidad: 5, orden: 191, subtema: "5.3.5 Validaciones de formularios", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es la 'Sanitización' (Sanitization) de datos de entrada?",
        opciones: { A: "Limpiar la pantalla.", B: "Limpiar o filtrar los datos recibidos para eliminar caracteres peligrosos o no deseados (ej. tags HTML) antes de procesarlos.", C: "Borrar los datos.", D: "Validar el email." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Previene XSS y otros ataques de inyección.",
        unidad: 5, orden: 192, subtema: "5.3.5 Validaciones de formularios", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué tipo de validación verifica que un email tenga el formato correcto (ej. texto@dominio.com)?",
        opciones: { A: "Validación de formato (Regex).", B: "Validación de existencia.", C: "Validación de longitud.", D: "Validación numérica." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Las expresiones regulares son comunes para esto.",
        unidad: 5, orden: 193, subtema: "5.3.5 Validaciones de formularios", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué debería hacer el servidor si la validación de un formulario falla?",
        opciones: { A: "Guardar los datos incorrectos.", B: "Devolver una respuesta de error (ej. 400 Bad Request) con mensajes descriptivos para que el usuario corrija.", C: "Apagarse.", D: "Ignorar el error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Debe informar qué salió mal.",
        unidad: 5, orden: 194, subtema: "5.3.5 Validaciones de formularios", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué riesgo se mitiga al validar que un campo numérico (ej. edad) realmente reciba un número y no código SQL?",
        opciones: { A: "Inyección SQL.", B: "Phishing.", C: "DDoS.", D: "Spam." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Validar tipos de datos es la primera defensa.",
        unidad: 5, orden: 195, subtema: "5.3.5 Validaciones de formularios", tituloUnidad: "Programación del lado del servidor"
    },

    // ---------------------------------------------------------
    // 5.4.1 Envió y Recepción de datos (JSON, Headers)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué formato es el estándar moderno para enviar y recibir datos entre cliente y servidor?",
        opciones: { A: "JSON (JavaScript Object Notation).", B: "XML.", C: "CSV.", D: "Binario." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es ligero y nativo para la web.",
        unidad: 5, orden: 196, subtema: "5.4.1 Envió y Recepción de datos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué cabecera (Header) HTTP indica que el cuerpo de la petición está en formato JSON?",
        opciones: { A: "Content-Type: application/json", B: "Accept: text/html", C: "Authorization: Bearer", D: "User-Agent: Mozilla" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Avisa al servidor cómo interpretar el 'body'.",
        unidad: 5, orden: 197, subtema: "5.4.1 Envió y Recepción de datos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué función se usa comúnmente en el backend para convertir un objeto del lenguaje (ej. array PHP o dict Python) a texto JSON para enviarlo?",
        opciones: { A: "json_encode() / JSON.stringify()", B: "print()", C: "echo", D: "serialize()" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Serializa el objeto para la transmisión por la red.",
        unidad: 5, orden: 198, subtema: "5.4.1 Envió y Recepción de datos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Dónde viajan los datos en una petición POST, a diferencia de GET?",
        opciones: { A: "En la URL.", B: "En el Cuerpo (Body) de la petición, ocultos de la barra de dirección.", C: "En las cookies.", D: "En el título." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Por eso POST es adecuado para formularios y datos sensibles.",
        unidad: 5, orden: 199, subtema: "5.4.1 Envió y Recepción de datos", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es el 'Parsing' de datos recibidos?",
        opciones: { A: "Borrar datos.", B: "El proceso de analizar la cadena de texto recibida (ej. JSON string) y convertirla a variables u objetos utilizables por el código.", C: "Enviar datos.", D: "Encriptar." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El servidor debe 'parsear' el input para leerlo.",
        unidad: 5, orden: 200, subtema: "5.4.1 Envió y Recepción de datos", tituloUnidad: "Programación del lado del servidor"
    },

    // ---------------------------------------------------------
    // 5.4.1 Tipos de peticiones http (GET, POST, PUT, DELETE)
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el propósito del método HTTP GET?",
        opciones: { A: "Borrar datos.", B: "Solicitar/Obtener una representación de un recurso específico (solo lectura).", C: "Enviar datos para crear algo.", D: "Actualizar datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. GET no debe modificar el servidor (es idempotente y seguro).",
        unidad: 5, orden: 201, subtema: "5.4.1 Tipos de peticiones http", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Para qué se utiliza el método HTTP POST?",
        opciones: { A: "Para obtener una página.", B: "Para enviar una entidad al recurso especificado, causando a menudo un cambio de estado o creación de un registro.", C: "Para borrar.", D: "Para nada." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el método estándar para 'Crear' en CRUD.",
        unidad: 5, orden: 202, subtema: "5.4.1 Tipos de peticiones http", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué diferencia principal hay entre PUT y POST?",
        opciones: { A: "PUT es más rápido.", B: "PUT es idempotente (se usa para Actualizar/Reemplazar un recurso conocido), POST no es idempotente (se usa para Crear nuevo).", C: "POST es solo para correo.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Si haces PUT 10 veces, el resultado es el mismo. Si haces POST 10 veces, creas 10 registros.",
        unidad: 5, orden: 203, subtema: "5.4.1 Tipos de peticiones http", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Para qué sirve el método HTTP DELETE?",
        opciones: { A: "Para guardar.", B: "Para borrar un recurso específico.", C: "Para buscar.", D: "Para actualizar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mapea a la operación 'Delete' del CRUD.",
        unidad: 5, orden: 204, subtema: "5.4.1 Tipos de peticiones http", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué método HTTP se utiliza para actualizaciones parciales de un recurso (modificar solo un campo)?",
        opciones: { A: "GET", B: "PATCH", C: "PUT", D: "HEAD" },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. PUT reemplaza todo el objeto, PATCH solo cambia lo que le envíes.",
        unidad: 5, orden: 205, subtema: "5.4.1 Tipos de peticiones http", tituloUnidad: "Programación del lado del servidor"
    },

    // ---------------------------------------------------------
    // 5.5 Aspectos de seguridad del lado del servidor
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es la Inyección SQL (SQL Injection)?",
        opciones: { A: "Instalar SQL.", B: "Una vulnerabilidad donde un atacante interfiere con las consultas que una aplicación hace a su base de datos, insertando código malicioso.", C: "Una vacuna.", D: "Un tipo de base de datos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Puede permitir al atacante ver, borrar o modificar datos de la BD.",
        unidad: 5, orden: 206, subtema: "5.5 Aspectos de seguridad del lado del servidor", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Cómo se previene la Inyección SQL eficazmente?",
        opciones: { A: "Usando antivirus.", B: "Usando Consultas Preparadas (Prepared Statements) o ORMs, y nunca concatenando strings directamente en la consulta.", C: "Reiniciando el servidor.", D: "Ocultando la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Las sentencias preparadas separan el código de los datos.",
        unidad: 5, orden: 207, subtema: "5.5 Aspectos de seguridad del lado del servidor", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Cómo se deben almacenar las contraseñas de los usuarios en la base de datos?",
        opciones: { A: "En texto plano para poder recordarlas.", B: "Hasheadas (con algoritmos como bcrypt o Argon2) y con Salt.", C: "En un archivo de texto.", D: "Encriptadas reversiblemente." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El Hashing es unidireccional; ni el administrador debe poder leer la contraseña original.",
        unidad: 5, orden: 208, subtema: "5.5 Aspectos de seguridad del lado del servidor", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es HTTPS y por qué es vital para la seguridad?",
        opciones: { A: "Es HTTP más rápido.", B: "HTTP sobre SSL/TLS. Cifra el canal de comunicación entre cliente y servidor, evitando que terceros lean los datos (Man-in-the-Middle).", C: "Es para ver videos.", D: "Es una marca." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sin HTTPS, toda la web es insegura.",
        unidad: 5, orden: 209, subtema: "5.5 Aspectos de seguridad del lado del servidor", tituloUnidad: "Programación del lado del servidor"
    },
    {
        pregunta: "¿Qué es el principio de 'Mínimo Privilegio' en el servidor?",
        opciones: { A: "Trabajar poco.", B: "Que cada proceso, usuario o programa tenga solo los permisos estrictamente necesarios para hacer su trabajo, y ni uno más.", C: "Dar permisos de root a todos.", D: "No tener contraseñas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Limita el daño si una cuenta o proceso es comprometido.",
        unidad: 5, orden: 210, subtema: "5.5 Aspectos de seguridad del lado del servidor", tituloUnidad: "Programación del lado del servidor"
    }
];