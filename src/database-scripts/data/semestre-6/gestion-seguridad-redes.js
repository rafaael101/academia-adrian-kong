// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_GESTION_SEGURIDAD_REDES = "gestion-seguridad-redes";

// --- 🤖 PREGUNTAS DE GESTIÓN Y SEGURIDAD EN REDES ---
export const preguntasGestionSeguridadRedes = [
    // --- UNIDAD 1: Principios generales de seguridad y administración en redes de cómputo ---
    
    // ---------------------------------------------------------
    // 1.1.1 Integridad, disponibilidad y confiabilidad
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál de los siguientes conceptos de la tríada CIA se refiere a garantizar que la información no sea alterada por personas no autorizadas?",
        opciones: { A: "Disponibilidad", B: "Integridad", C: "Confiabilidad", D: "Autenticación" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La integridad asegura que los datos mantengan su exactitud y consistencia, evitando modificaciones no autorizadas.",
        unidad: 1, orden: 1, subtema: "1.1.1 Integridad, disponibilidad y confiabilidad", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Qué pilar de la seguridad se ve comprometido si un ataque DDoS (Denegación de Servicio Distribuida) tumba el servidor web de la empresa?",
        opciones: { A: "Confidencialidad", B: "No repudio", C: "Disponibilidad", D: "Integridad" },
        respuesta_correcta: "C",
        dificultad: "Intermedio",
        explicacion: "Correcto. La disponibilidad garantiza que los sistemas y datos estén accesibles cuando los usuarios autorizados los necesiten.",
        unidad: 1, orden: 2, subtema: "1.1.1 Integridad, disponibilidad y confiabilidad", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "En el contexto de seguridad de redes, ¿qué significa 'Confiabilidad' (o Confidencialidad)?",
        opciones: { A: "Que los datos siempre estén respaldados.", B: "Que la red sea rápida.", C: "Que la información solo sea accesible por entidades autorizadas.", D: "Que los usuarios confíen en el administrador." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La confidencialidad previene la divulgación de información a personas o sistemas no autorizados.",
        unidad: 1, orden: 3, subtema: "1.1.1 Integridad, disponibilidad y confiabilidad", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Cuál es una técnica común para verificar la integridad de un archivo descargado de la red?",
        opciones: { A: "Uso de funciones Hash (como SHA-256).", B: "Cifrado simétrico.", C: "Compresión ZIP.", D: "Uso de una VPN." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Al comparar el hash del archivo original con el descargado, se puede verificar si el archivo fue modificado (pérdida de integridad).",
        unidad: 1, orden: 4, subtema: "1.1.1 Integridad, disponibilidad y confiabilidad", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "Si un empleado envía un correo electrónico con datos sensibles de clientes a su cuenta personal por error, ¿qué principio se ha violado principalmente?",
        opciones: { A: "Disponibilidad", B: "Integridad", C: "Escalabilidad", D: "Confidencialidad" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La confidencialidad se rompe cuando los datos sensibles salen del control de la organización hacia entornos no seguros.",
        unidad: 1, orden: 5, subtema: "1.1.1 Integridad, disponibilidad y confiabilidad", tituloUnidad: "Principios generales de seguridad y administración"
    },

    // ---------------------------------------------------------
    // 1.1.2 Políticas de seguridad para redes de cómputo
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el objetivo principal de una Política de Seguridad Informática en una organización?",
        opciones: { A: "Instalar el antivirus más caro.", B: "Definir las reglas, directrices y prácticas para proteger los activos de información.", C: "Impedir que los empleados usen internet.", D: "Aumentar la velocidad de la red local." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las políticas establecen el marco de trabajo y las reglas de juego para gestionar la seguridad de la organización.",
        unidad: 1, orden: 6, subtema: "1.1.2 Políticas de seguridad para redes de cómputo", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Qué es una AUP (Acceptable Use Policy) o Política de Uso Aceptable?",
        opciones: { A: "Un contrato con el proveedor de internet.", B: "Un documento que estipula cómo deben y no deben usarse los recursos informáticos de la empresa.", C: "Una configuración de firewall.", D: "Una ley gubernamental sobre redes." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La AUP define las responsabilidades del usuario final respecto al uso adecuado de los equipos y la red.",
        unidad: 1, orden: 7, subtema: "1.1.2 Políticas de seguridad para redes de cómputo", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "Una buena política de seguridad debe ser:",
        opciones: { A: "Estática y nunca cambiar.", B: "Conocida solo por el departamento de TI.", C: "Extremadamente técnica e imposible de entender por usuarios comunes.", D: "Clara, aplicable y revisada periódicamente." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Para ser efectiva, una política debe ser comprensible para todos los empleados y actualizarse ante nuevos riesgos.",
        unidad: 1, orden: 8, subtema: "1.1.2 Políticas de seguridad para redes de cómputo", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Qué consecuencia suele definirse dentro de las políticas de seguridad?",
        opciones: { A: "El costo del hardware.", B: "Las sanciones o acciones disciplinarias en caso de incumplimiento.", C: "La lista de IPs de los servidores.", D: "El diagrama de topología de la red." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Una política sin consecuencias definidas carece de fuerza para asegurar su cumplimiento (enforcement).",
        unidad: 1, orden: 9, subtema: "1.1.2 Políticas de seguridad para redes de cómputo", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿A quiénes deben aplicar las políticas de seguridad de una red corporativa?",
        opciones: { A: "A todos los empleados, contratistas y terceros con acceso a la red.", B: "Solo a los ingenieros de red.", C: "Solo a los directivos.", D: "Únicamente a los pasantes." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La seguridad es responsabilidad de todos; una brecha puede provenir de cualquier usuario con acceso.",
        unidad: 1, orden: 10, subtema: "1.1.2 Políticas de seguridad para redes de cómputo", tituloUnidad: "Principios generales de seguridad y administración"
    },

    // ---------------------------------------------------------
    // 1.1.3 Autenticación, Autorización, Accounting (AAA)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué significa el acrónimo AAA en el contexto de seguridad de redes?",
        opciones: { A: "Authentication, Administration, Area.", B: "Access, Audit, Accounting.", C: "Authentication, Authorization, Accounting.", D: "Authorization, Administration, Access." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. AAA es el marco de trabajo para controlar el acceso a recursos: Autenticación, Autorización y Contabilización.",
        unidad: 1, orden: 11, subtema: "1.1.3 Autenticación, Autorización, Accounting (AAA)", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "Cuando un usuario introduce su usuario y contraseña, ¿qué fase del modelo AAA se está llevando a cabo?",
        opciones: { A: "Accounting", B: "Authorization", C: "Audit", D: "Authentication" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La autenticación es el proceso de verificar la identidad de quien dice ser (¿Quién eres?).",
        unidad: 1, orden: 12, subtema: "1.1.3 Autenticación, Autorización, Accounting (AAA)", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿A qué se refiere la fase de 'Autorización' en el modelo AAA?",
        opciones: { A: "Determinar qué recursos y privilegios tiene permitidos el usuario.", B: "Verificar la identidad mediante biometría.", C: "Registrar la hora de entrada y salida.", D: "Cifrar la conexión." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Una vez identificado (autenticado), la autorización define qué puede hacer ese usuario (¿Qué se te permite hacer?).",
        unidad: 1, orden: 13, subtema: "1.1.3 Autenticación, Autorización, Accounting (AAA)", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Qué función cumple el 'Accounting' (Contabilización/Auditoría) en AAA?",
        opciones: { A: "Pagar las facturas del proveedor de internet.", B: "Rastrear y registrar las acciones realizadas por el usuario.", C: "Validar la contraseña.", D: "Asignar una dirección IP." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El Accounting lleva un registro de qué hizo el usuario, cuándo empezó, cuándo terminó y qué recursos consumió (¿Qué hiciste?).",
        unidad: 1, orden: 14, subtema: "1.1.3 Autenticación, Autorización, Accounting (AAA)", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Cuál de los siguientes es un protocolo estándar utilizado comúnmente para implementar servicios AAA?",
        opciones: { A: "HTTP", B: "RADIUS", C: "DHCP", D: "SMTP" },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. RADIUS (Remote Authentication Dial-In User Service) y TACACS+ son los protocolos más comunes para gestionar AAA.",
        unidad: 1, orden: 15, subtema: "1.1.3 Autenticación, Autorización, Accounting (AAA)", tituloUnidad: "Principios generales de seguridad y administración"
    },

    // ---------------------------------------------------------
    // 1.2 Principios básicos de administración
    // ---------------------------------------------------------
    {
        pregunta: "En la administración de redes, ¿qué modelo de gestión define las áreas de Falla, Configuración, Contabilidad, Rendimiento y Seguridad?",
        opciones: { A: "Modelo OSI", B: "Modelo TCP/IP", C: "Modelo FCAPS", D: "Modelo ITIL" },
        respuesta_correcta: "C",
        dificultad: "Avanzado",
        explicacion: "Correcto. FCAPS es el modelo estándar de la ISO para la gestión de redes (Fault, Configuration, Accounting, Performance, Security).",
        unidad: 1, orden: 16, subtema: "1.2 Principios básicos de administración", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Cuál es una diferencia clave entre la administración de red 'reactiva' y 'proactiva'?",
        opciones: { A: "La reactiva es más barata a largo plazo.", B: "La proactiva intenta prevenir problemas antes de que ocurran mediante monitoreo.", C: "La reactiva utiliza inteligencia artificial.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La gestión proactiva busca identificar tendencias y alertas tempranas para evitar caídas del servicio, mientras que la reactiva actúa cuando ya falló.",
        unidad: 1, orden: 17, subtema: "1.2 Principios básicos de administración", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Por qué es vital mantener un inventario actualizado de los dispositivos de red?",
        opciones: { A: "Para saber qué equipos necesitan parches, actualizaciones o reemplazo.", B: "Para impresionar al jefe.", C: "Para ocupar espacio en el servidor de archivos.", D: "Para aumentar el ancho de banda." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. No se puede administrar ni asegurar lo que no se sabe que se tiene. El inventario es base para la gestión de configuración y seguridad.",
        unidad: 1, orden: 18, subtema: "1.2 Principios básicos de administración", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "¿Qué implica la 'Gestión de Configuración' en una red?",
        opciones: { A: "Solo conectar los cables.", B: "Controlar versiones, respaldar configuraciones de routers/switches y documentar cambios.", C: "Instalar Windows en las PCs.", D: "Limpiar el polvo de los servidores." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Implica mantener un control de los archivos de configuración para poder restaurar el servicio rápidamente en caso de fallo o error humano.",
        unidad: 1, orden: 19, subtema: "1.2 Principios básicos de administración", tituloUnidad: "Principios generales de seguridad y administración"
    },
    {
        pregunta: "La documentación de la red (mapas de topología, direccionamiento IP) es útil principalmente para:",
        opciones: { A: "Decorar la oficina.", B: "Facilitar la resolución de problemas (troubleshooting) y la planificación de capacidad.", C: "Reducir el consumo eléctrico.", D: "Aumentar la latencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sin documentación precisa, diagnosticar problemas o planear expansiones es mucho más lento y propenso a errores.",
        unidad: 1, orden: 20, subtema: "1.2 Principios básicos de administración", tituloUnidad: "Principios generales de seguridad y administración"
    },
    // --- UNIDAD 2: Sistemas operativos de red ---

    // ---------------------------------------------------------
    // 2.1.1 Windows
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el servicio de directorio propietario de Microsoft incluido en las ediciones de Windows Server para gestionar dominios?",
        opciones: { A: "OpenLDAP", B: "Active Directory (AD)", C: "Kerberos", D: "Samba" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Active Directory es el servicio central en redes Windows para gestionar usuarios, computadoras y políticas de seguridad.",
        unidad: 2, orden: 21, subtema: "2.1.1 Windows", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "En un entorno Windows Server, ¿qué es un 'Controlador de Dominio' (DC)?",
        opciones: { A: "Un servidor que responde a solicitudes de autenticación de seguridad y verifica usuarios.", B: "Un software antivirus.", C: "El router principal de la red.", D: "Una herramienta para limpiar el disco duro." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Un DC es un servidor que ejecuta Active Directory Domain Services y autentica a los usuarios en la red.",
        unidad: 2, orden: 22, subtema: "2.1.1 Windows", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Qué herramienta de línea de comandos y scripting es fundamental para la administración automatizada moderna en Windows Server?",
        opciones: { A: "Bash", B: "Terminal", C: "PowerShell", D: "Command Prompt (cmd)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. PowerShell permite a los administradores automatizar tareas complejas y gestionar configuraciones mediante cmdlets.",
        unidad: 2, orden: 23, subtema: "2.1.1 Windows", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Cuál sistema de archivos es necesario en Windows para poder establecer permisos de seguridad (ACLs) a nivel de archivo y carpeta?",
        opciones: { A: "FAT32", B: "exFAT", C: "NTFS", D: "EXT4" },
        respuesta_correcta: "C",
        dificultad: "Intermedio",
        explicacion: "Correcto. NTFS (New Technology File System) permite definir permisos de lectura, escritura y ejecución por usuario, a diferencia de FAT32.",
        unidad: 2, orden: 24, subtema: "2.1.1 Windows", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Cómo se le llama a la opción de instalación de Windows Server que no incluye interfaz gráfica (GUI) para ahorrar recursos y mejorar la seguridad?",
        opciones: { A: "Windows Home", B: "Server Core", C: "Desktop Experience", D: "Windows Nano" },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Server Core es una opción de instalación mínima que reduce la superficie de ataque y el mantenimiento al no tener entorno gráfico.",
        unidad: 2, orden: 25, subtema: "2.1.1 Windows", tituloUnidad: "Sistemas operativos de red"
    },

    // ---------------------------------------------------------
    // 2.1.2 Linux
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el nombre del usuario con privilegios administrativos absolutos en sistemas basados en Linux?",
        opciones: { A: "Administrator", B: "Admin", C: "Root", D: "SuperUser" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. En sistemas Unix/Linux, 'root' es la cuenta de superusuario que tiene control total sobre el sistema.",
        unidad: 2, orden: 26, subtema: "2.1.2 Linux", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Qué ventaja principal ofrece Linux como sistema operativo de red frente a opciones propietarias?",
        opciones: { A: "Es de código abierto (Open Source), altamente personalizable y generalmente gratuito.", B: "Tiene una interfaz gráfica más bonita por defecto.", C: "Solo funciona en computadoras marca Apple.", D: "No permite el uso de comandos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La naturaleza Open Source permite auditar el código, personalizar el kernel y evitar costos de licencias.",
        unidad: 2, orden: 27, subtema: "2.1.2 Linux", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "Si deseas cambiar los permisos de un archivo en Linux para que sea ejecutable, ¿qué comando utilizarías?",
        opciones: { A: "chown", B: "grep", C: "chmod", D: "ls -l" },
        respuesta_correcta: "C",
        dificultad: "Intermedio",
        explicacion: "Correcto. 'chmod' (change mode) se utiliza para modificar los permisos de lectura, escritura y ejecución de archivos y directorios.",
        unidad: 2, orden: 28, subtema: "2.1.2 Linux", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Qué protocolo se utiliza estándarmente en Linux para la administración remota segura a través de línea de comandos?",
        opciones: { A: "Telnet", B: "RDP", C: "SSH (Secure Shell)", D: "FTP" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. SSH cifra la conexión, permitiendo administrar el servidor remotamente sin que las contraseñas viajen en texto plano.",
        unidad: 2, orden: 29, subtema: "2.1.2 Linux", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Qué son 'Debian', 'Red Hat Enterprise Linux' y 'Ubuntu Server' en este contexto?",
        opciones: { A: "Navegadores web.", B: "Distribuciones (Distros) de Linux.", C: "Tipos de virus.", D: "Marcas de procesadores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son diferentes distribuciones del sistema operativo Linux, cada una empaquetada con diferentes herramientas y gestores de paquetes.",
        unidad: 2, orden: 30, subtema: "2.1.2 Linux", tituloUnidad: "Sistemas operativos de red"
    },

    // ---------------------------------------------------------
    // 2.1.3 Otros (Sistemas Operativos de Red)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué familia de sistemas operativos, conocida por su robustez y seguridad, incluye variantes como FreeBSD y OpenBSD?",
        opciones: { A: "BSD (Berkeley Software Distribution)", B: "Solaris", C: "Android", D: "DOS" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Los sistemas BSD son derivados de Unix y son muy utilizados en servidores de alto rendimiento y firewalls (como pfSense).",
        unidad: 2, orden: 31, subtema: "2.1.3 Otros", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Cuál es la principal diferencia entre un Sistema Operativo de Red 'Peer-to-Peer' y uno 'Cliente-Servidor'?",
        opciones: { A: "El precio.", B: "En Peer-to-Peer todos los equipos tienen el mismo estatus y comparten recursos sin un servidor central dedicado.", C: "Cliente-Servidor es más lento.", D: "Peer-to-Peer solo usa WiFi." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. En modelos P2P (como grupos de trabajo) no hay administración centralizada; en Cliente-Servidor (como Dominios) la gestión es centralizada.",
        unidad: 2, orden: 32, subtema: "2.1.3 Otros", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "Cisco IOS (Internetwork Operating System) es un ejemplo de sistema operativo diseñado específicamente para:",
        opciones: { A: "Dispositivos de red como routers y switches.", B: "Servidores web.", C: "Computadoras portátiles de escritorio.", D: "Teléfonos inteligentes." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. IOS es el software propietario que controla el hardware de enrutamiento y conmutación de Cisco.",
        unidad: 2, orden: 33, subtema: "2.1.3 Otros", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Qué tipo de software es VMware ESXi en el contexto de servidores?",
        opciones: { A: "Una aplicación de hoja de cálculo.", B: "Un hipervisor tipo 1 (Bare-metal) que actúa como sistema base para virtualizar otros SO.", C: "Un sistema operativo de escritorio.", D: "Un navegador web." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Aunque es un hipervisor, funciona como un sistema operativo mínimo que se instala directamente en el hardware para gestionar máquinas virtuales.",
        unidad: 2, orden: 34, subtema: "2.1.3 Otros", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "Históricamente, ¿cuál fue un sistema operativo de red dominante en los años 80 y 90 antes del auge de Windows NT/Server?",
        opciones: { A: "Android", B: "Novell NetWare", C: "ChromeOS", D: "iOS" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Novell NetWare fue el estándar para servidores de archivos e impresión en redes LAN corporativas durante mucho tiempo.",
        unidad: 2, orden: 35, subtema: "2.1.3 Otros", tituloUnidad: "Sistemas operativos de red"
    },

    // ---------------------------------------------------------
    // 2.2 Listas de verificación de funciones de s.o. de red
    // ---------------------------------------------------------
    {
        pregunta: "En una lista de verificación de seguridad (hardening) para un servidor nuevo, ¿qué acción es crítica respecto a las cuentas predeterminadas?",
        opciones: { A: "Dejarlas como están para no olvidar la clave.", B: "Cambiar las contraseñas por defecto y deshabilitar cuentas innecesarias (como 'Guest').", C: "Escribirlas en un post-it en el monitor.", D: "Compartirlas con todos los empleados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las credenciales por defecto son de conocimiento público y son el primer vector de ataque.",
        unidad: 2, orden: 36, subtema: "2.2 Listas de verificación de funciones de s.o. de red", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Qué principio de seguridad se aplica al deshabilitar servicios y puertos que el servidor no está utilizando?",
        opciones: { A: "Seguridad por oscuridad.", B: "Reducción de la superficie de ataque.", C: "Principio de redundancia.", D: "Balanceo de carga." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Al apagar lo que no se usa, se eliminan posibles vulnerabilidades asociadas a esos servicios, reduciendo los puntos de entrada para un atacante.",
        unidad: 2, orden: 37, subtema: "2.2 Listas de verificación de funciones de s.o. de red", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Por qué es fundamental incluir la 'aplicación de parches y actualizaciones' en la lista de verificación mensual de un servidor?",
        opciones: { A: "Para tener nuevas funciones estéticas.", B: "Para corregir vulnerabilidades de seguridad conocidas y errores del sistema.", C: "Para que el servidor use más memoria RAM.", D: "Para reiniciar el servidor obligatoriamente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los parches de seguridad cierran brechas que los hackers ya conocen y podrían explotar.",
        unidad: 2, orden: 38, subtema: "2.2 Listas de verificación de funciones de s.o. de red", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "Al configurar un Sistema Operativo de Red, ¿qué se debe verificar respecto al registro de eventos (Logs)?",
        opciones: { A: "Que estén desactivados para ahorrar espacio.", B: "Que se estén generando, almacenando y monitoreando adecuadamente para auditoría.", C: "Que sean accesibles para todo el mundo en internet.", D: "Que se borren automáticamente cada 5 minutos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Los logs son esenciales para detectar intrusiones, diagnosticar fallos y realizar análisis forense.",
        unidad: 2, orden: 39, subtema: "2.2 Listas de verificación de funciones de s.o. de red", tituloUnidad: "Sistemas operativos de red"
    },
    {
        pregunta: "¿Qué herramienta básica de seguridad debe verificarse que esté activa y configurada correctamente a nivel de host en el sistema operativo?",
        opciones: { A: "El protector de pantalla.", B: "El Firewall local (ej. iptables, Windows Firewall).", C: "El reproductor de música.", D: "El navegador web." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El firewall basado en host es la última línea de defensa para filtrar el tráfico entrante y saliente del servidor.",
        unidad: 2, orden: 40, subtema: "2.2 Listas de verificación de funciones de s.o. de red", tituloUnidad: "Sistemas operativos de red"
    },
    // --- UNIDAD 3: Seguridad en redes de datos ---

    // ---------------------------------------------------------
    // 3.1 Vulnerabilidades en redes de datos
    // ---------------------------------------------------------
    {
        pregunta: "En el contexto de seguridad informática, ¿cuál es la diferencia entre una 'vulnerabilidad' y una 'amenaza'?",
        opciones: { A: "Son sinónimos.", B: "La vulnerabilidad es una debilidad en el sistema, mientras que la amenaza es el peligro potencial que podría explotar esa debilidad.", C: "La amenaza es un error de software y la vulnerabilidad es un hacker.", D: "La vulnerabilidad es externa y la amenaza es interna." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Una vulnerabilidad es un fallo (como una puerta abierta) y la amenaza es el agente (como un ladrón) que podría usarla.",
        unidad: 3, orden: 41, subtema: "3.1 Vulnerabilidades en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué es un ataque de 'Día Cero' (Zero-Day)?",
        opciones: { A: "Un ataque que dura cero días.", B: "Un ataque que ocurre el primer día del año.", C: "Un ataque que explota una vulnerabilidad desconocida para el fabricante y para la cual aún no existe parche.", D: "Un virus que borra todo en cero segundos." },
        respuesta_correcta: "C",
        dificultad: "Avanzado",
        explicacion: "Correcto. Son peligrosos porque no hay defensa específica (parche) disponible en el momento en que se descubre el ataque.",
        unidad: 3, orden: 42, subtema: "3.1 Vulnerabilidades en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Cuál es considerada a menudo la vulnerabilidad más grande en cualquier sistema de seguridad informático?",
        opciones: { A: "El firewall.", B: "El factor humano (Ingeniería Social).", C: "La velocidad de internet.", D: "El sistema operativo Linux." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los usuarios pueden ser manipulados para entregar contraseñas o ejecutar malware, eludiendo las defensas técnicas.",
        unidad: 3, orden: 43, subtema: "3.1 Vulnerabilidades en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué herramienta se utiliza comúnmente para detectar vulnerabilidades conocidas y puertos abiertos en una red?",
        opciones: { A: "Photoshop", B: "Nmap / Nessus", C: "Word", D: "Outlook" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Nmap es un escáner de red y Nessus es un escáner de vulnerabilidades que reporta fallos de seguridad conocidos.",
        unidad: 3, orden: 44, subtema: "3.1 Vulnerabilidades en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "Si un servidor web no valida correctamente los datos que introduce un usuario en un formulario, ¿a qué tipo de vulnerabilidad es propenso?",
        opciones: { A: "Inyección SQL o XSS (Cross-Site Scripting).", B: "Sobrecalentamiento del CPU.", C: "Fallo de tarjeta de red.", D: "Interferencias electromagnéticas." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. La falta de 'sanitización' de entradas permite a los atacantes enviar comandos maliciosos a la base de datos o al navegador.",
        unidad: 3, orden: 45, subtema: "3.1 Vulnerabilidades en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },

    // ---------------------------------------------------------
    // 3.2 Mecanismos de seguridad (STP, DoS, IP spoofing)
    // ---------------------------------------------------------
    {
        pregunta: "¿En qué consiste un ataque de IP Spoofing?",
        opciones: { A: "En robar el cable de red.", B: "En falsificar la dirección IP de origen en los paquetes para ocultar la identidad del atacante o hacerse pasar por un equipo confiable.", C: "En enviar spam por correo.", D: "En desconectar el router." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El atacante manipula la cabecera del paquete IP para que parezca que proviene de otra dirección.",
        unidad: 3, orden: 46, subtema: "3.2 Mecanismos de seguridad en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de un ataque DoS (Denegación de Servicio)?",
        opciones: { A: "Robar contraseñas.", B: "Saturar los recursos del sistema o red para que sea inaccesible a los usuarios legítimos.", C: "Encriptar los archivos para pedir rescate.", D: "Espirar la webcam." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. DoS busca interrumpir la disponibilidad del servicio, inundándolo de tráfico o provocando fallos.",
        unidad: 3, orden: 47, subtema: "3.2 Mecanismos de seguridad en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué protocolo de capa 2 se utiliza para prevenir bucles (loops) en la red, pero puede ser explotado si no se protege adecuadamente?",
        opciones: { A: "HTTP", B: "STP (Spanning Tree Protocol)", C: "FTP", D: "DNS" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. STP evita bucles lógicos. Un atacante podría inyectar BPDUs falsos para alterar la topología de la red si no se usa 'BPDU Guard'.",
        unidad: 3, orden: 48, subtema: "3.2 Mecanismos de seguridad en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué diferencia un ataque DDoS (Distribuido) de un DoS simple?",
        opciones: { A: "El DDoS utiliza múltiples computadoras (botnet) atacando simultáneamente al objetivo.", B: "El DDoS es más lento.", C: "El DoS se hace desde un celular y el DDoS desde una PC.", D: "No hay diferencia." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Al ser distribuido desde miles de puntos, el DDoS es mucho más difícil de detener mediante bloqueo de IP simple.",
        unidad: 3, orden: 49, subtema: "3.2 Mecanismos de seguridad en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué técnica de mitigación ayuda a prevenir el IP Spoofing filtrando paquetes que vienen de interfaces inesperadas?",
        opciones: { A: "Overclocking.", B: "Ingress Filtering (Filtrado de ingreso) / uRPF.", C: "Reiniciar el módem.", D: "Usar cables Cat6." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Verifica si el paquete entrante proviene de una ruta válida; si la IP origen no concuerda con la interfaz de entrada lógica, se descarta.",
        unidad: 3, orden: 50, subtema: "3.2 Mecanismos de seguridad en redes de datos", tituloUnidad: "Seguridad en redes de datos"
    },

    // ---------------------------------------------------------
    // 3.4 Criptografía en la seguridad en redes (SSL, VPN)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué protocolo se utiliza para asegurar las comunicaciones web (HTTPS) mediante el uso de certificados digitales?",
        opciones: { A: "Telnet", B: "SSL/TLS (Secure Sockets Layer / Transport Layer Security)", C: "SNMP", D: "ICMP" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. TLS (el sucesor moderno de SSL) encripta la comunicación entre el navegador y el servidor web.",
        unidad: 3, orden: 51, subtema: "3.4 Criptografía en la seguridad en redes", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué función principal cumple una VPN (Virtual Private Network)?",
        opciones: { A: "Acelerar la velocidad de descarga de juegos.", B: "Crear un túnel seguro y cifrado sobre una red pública (como internet) para conectar redes o usuarios remotos.", C: "Evitar que se vaya la luz.", D: "Publicar una página web." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite enviar datos de forma segura como si estuvieras conectado físicamente a la red privada de la organización.",
        unidad: 3, orden: 52, subtema: "3.4 Criptografía en la seguridad en redes", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "En criptografía asimétrica (clave pública), ¿para qué sirve la 'Clave Privada'?",
        opciones: { A: "Para cifrar mensajes que cualquiera puede leer.", B: "Para compartirse con todos en internet.", C: "Para descifrar mensajes que fueron cifrados con la clave pública correspondiente y para firmar digitalmente.", D: "No sirve para nada." },
        respuesta_correcta: "C",
        dificultad: "Avanzado",
        explicacion: "Correcto. La clave privada es secreta y personal; es la única capaz de descifrar lo que la clave pública cerró.",
        unidad: 3, orden: 53, subtema: "3.4 Criptografía en la seguridad en redes", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué garantiza un Certificado SSL válido en un sitio web?",
        opciones: { A: "Que el sitio web nunca será hackeado.", B: "La identidad del propietario del sitio (autenticación) y el cifrado de los datos transmitidos.", C: "Que los productos son baratos.", D: "Que el sitio carga rápido." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El certificado, emitido por una CA (Autoridad Certificadora), asegura que te estás conectando al servidor real y no a un impostor.",
        unidad: 3, orden: 54, subtema: "3.4 Criptografía en la seguridad en redes", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Cuál es un protocolo de seguridad comúnmente utilizado para implementar VPNs a nivel de capa de red (Capa 3)?",
        opciones: { A: "IPsec (Internet Protocol Security)", B: "HTML", C: "ARP", D: "POP3" },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. IPsec es un conjunto de protocolos que autentica y cifra los paquetes de datos a nivel IP, ideal para túneles VPN.",
        unidad: 3, orden: 55, subtema: "3.4 Criptografía en la seguridad en redes", tituloUnidad: "Seguridad en redes de datos"
    },

    // ---------------------------------------------------------
    // 3.5 Firewalls
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un Firewall (Cortafuegos) en una red de computadoras?",
        opciones: { A: "Un sistema de extinción de incendios para el centro de datos.", B: "Un dispositivo o software que controla el tráfico de red entrante y saliente basado en reglas de seguridad.", C: "Un antivirus.", D: "Un tipo de cable de fibra óptica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Su función es establecer una barrera entre una red interna segura y una red externa no confiable (Internet).",
        unidad: 3, orden: 56, subtema: "3.5 Firewalls", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "En el contexto de Linux, ¿qué es 'Netfilter'?",
        opciones: { A: "Un filtro para limpiar la pantalla.", B: "El framework dentro del kernel de Linux que permite la intercepción y manipulación de paquetes de red (usado por iptables/nftables).", C: "Un navegador web.", D: "Una marca de router." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Netfilter es el subsistema del núcleo que hace posible que Linux funcione como un firewall potente.",
        unidad: 3, orden: 57, subtema: "3.5 Firewalls", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué significa que un firewall sea de 'Inspección de Estado' (Stateful Packet Inspection)?",
        opciones: { A: "Que solo revisa el primer paquete.", B: "Que rastrea el estado de las conexiones activas y toma decisiones basadas en el contexto de la conexión, no solo en paquetes individuales.", C: "Que es propiedad del estado.", D: "Que es muy lento." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Un firewall 'stateful' sabe si un paquete entrante es respuesta a una petición que salió desde dentro de la red, permitiéndolo automáticamente.",
        unidad: 3, orden: 58, subtema: "3.5 Firewalls", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "¿Qué es una DMZ (Zona Desmilitarizada) en una arquitectura de firewall?",
        opciones: { A: "Una zona de guerra.", B: "Una subred física o lógica que expone los servicios externos (web, correo) a internet, separándolos de la red interna (LAN) protegida.", C: "El área donde se sientan los administradores.", D: "Una carpeta oculta en Windows." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Si un servidor en la DMZ es comprometido, la red interna sigue protegida por otro firewall o reglas estrictas.",
        unidad: 3, orden: 59, subtema: "3.5 Firewalls", tituloUnidad: "Seguridad en redes de datos"
    },
    {
        pregunta: "Al configurar reglas de firewall, ¿cuál es la 'postura de seguridad por defecto' más recomendada?",
        opciones: { A: "Permitir todo (Allow All).", B: "Denegar todo lo que no esté explícitamente permitido (Deny All / Default Drop).", C: "Preguntar al usuario cada vez.", D: "Solo bloquear virus." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La estrategia más segura es bloquear todo el tráfico por defecto y solo abrir los puertos/servicios estrictamente necesarios.",
        unidad: 3, orden: 60, subtema: "3.5 Firewalls", tituloUnidad: "Seguridad en redes de datos"
    },
    // --- UNIDAD 4: Tareas de administración de una red ---

    // ---------------------------------------------------------
    // 4.1.1 Bitácoras de evento
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué herramienta de Windows permite visualizar los registros de aplicaciones, seguridad y sistema?",
        opciones: { A: "Task Manager", B: "Event Viewer (Visor de Eventos)", C: "Device Manager", D: "Registry Editor" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Visor de Eventos es la consola centralizada para revisar logs de errores, advertencias y auditorías en Windows.",
        unidad: 4, orden: 61, subtema: "4.1.1 Bitácoras de evento", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "En un sistema Linux, ¿dónde se almacenan tradicionalmente los archivos de bitácora (logs)?",
        opciones: { A: "/etc/logs", B: "/var/log", C: "/home/admin", D: "/bin/logs" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El directorio /var/log es el estándar para almacenar registros del sistema, autenticación (auth.log) y aplicaciones.",
        unidad: 4, orden: 62, subtema: "4.1.1 Bitácoras de evento", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Por qué es importante la 'correlación de eventos' en el análisis de bitácoras?",
        opciones: { A: "Para borrar logs antiguos.", B: "Para relacionar registros de diferentes fuentes y detectar patrones de ataque complejos.", C: "Para traducir los logs a otro idioma.", D: "Para comprimir los archivos." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Un solo evento puede parecer inocente, pero correlacionado con otros (ej. login fallido + tráfico alto) puede indicar una intrusión.",
        unidad: 4, orden: 63, subtema: "4.1.1 Bitácoras de evento", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué severidad de log indica una condición que debe ser corregida inmediatamente?",
        opciones: { A: "Debug", B: "Info", C: "Warning", D: "Critical / Alert" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Los niveles como Critical, Alert o Emergency indican fallos graves que afectan la operación del sistema.",
        unidad: 4, orden: 64, subtema: "4.1.1 Bitácoras de evento", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué es la 'Rotación de Logs'?",
        opciones: { A: "Mover los logs de un servidor a otro manualmente.", B: "El proceso automatizado de archivar logs antiguos y crear nuevos archivos para evitar que se llene el disco.", C: "Leer los logs al revés.", D: "Borrar los logs cada vez que se reinicia la PC." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Herramientas como 'logrotate' gestionan esto para asegurar que siempre haya espacio disponible y se mantenga un histórico ordenado.",
        unidad: 4, orden: 65, subtema: "4.1.1 Bitácoras de evento", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.1.2 SNMP (Simple Network Management Protocol)
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuáles son los tres componentes principales de una arquitectura SNMP?",
        opciones: { A: "Cliente, Servidor y Base de datos.", B: "Gestor (Manager), Agente y MIB (Management Information Base).", C: "Router, Switch y Firewall.", D: "HTTP, FTP y DNS." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El Gestor monitorea, el Agente se ejecuta en el dispositivo y la MIB define qué datos se pueden consultar.",
        unidad: 4, orden: 66, subtema: "4.1.2 SNMP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué es un 'Trap' en SNMP?",
        opciones: { A: "Una trampa para hackers.", B: "Un mensaje no solicitado enviado por el Agente al Gestor para notificar un evento importante (ej. sobrecalentamiento).", C: "Un error de configuración.", D: "Una solicitud de lectura." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. A diferencia del 'Polling' donde el Gestor pregunta, el Trap es una alerta proactiva enviada por el dispositivo.",
        unidad: 4, orden: 67, subtema: "4.1.2 SNMP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Cuál es la principal vulnerabilidad de las versiones SNMPv1 y SNMPv2c?",
        opciones: { A: "Son muy lentas.", B: "Las 'comunidades' (contraseñas) se transmiten en texto plano por la red.", C: "No soportan routers Cisco.", D: "Solo funcionan en Windows." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Cualquiera con un sniffer puede capturar la cadena de comunidad y ganar acceso de lectura o escritura al dispositivo.",
        unidad: 4, orden: 68, subtema: "4.1.2 SNMP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué mejora introduce SNMPv3 respecto a sus predecesores?",
        opciones: { A: "Mejores gráficos.", B: "Autenticación robusta y encriptación de los mensajes.", C: "Uso de menos ancho de banda.", D: "Compatibilidad con IPv6 solamente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. SNMPv3 añade seguridad criptográfica (autenticación y privacidad) para proteger la gestión de la red.",
        unidad: 4, orden: 69, subtema: "4.1.2 SNMP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "En SNMP, ¿qué estructura jerárquica define las variables que se pueden monitorear (ej. uso de CPU, temperatura)?",
        opciones: { A: "OID (Object Identifier) dentro de la MIB.", B: "La tabla de enrutamiento.", C: "El archivo hosts.", D: "La dirección MAC." },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. Los OIDs son identificadores numéricos únicos que apuntan a variables específicas en la base de información (MIB).",
        unidad: 4, orden: 70, subtema: "4.1.2 SNMP", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.2.1 Conmutadores (Switches)
    // ---------------------------------------------------------
    {
        pregunta: "Al configurar un switch gestionable por primera vez, ¿qué es recomendable configurar para permitir su administración remota?",
        opciones: { A: "Una dirección IP en la VLAN de administración (SVI).", B: "El protocolo BGP.", C: "Un servidor web.", D: "Nada, ya funciona solo." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Sin una IP asignada a una interfaz virtual (VLAN), no se puede acceder al switch vía Telnet/SSH.",
        unidad: 4, orden: 71, subtema: "4.2.1 Conmutadores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué función de seguridad en un switch permite limitar qué direcciones MAC pueden conectarse a un puerto específico?",
        opciones: { A: "Port Security.", B: "VLAN Tagging.", C: "Spanning Tree.", D: "Port Mirroring." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Port Security permite definir una lista blanca de MACs o un número máximo de dispositivos permitidos por puerto.",
        unidad: 4, orden: 72, subtema: "4.2.1 Conmutadores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Para qué sirve configurar VLANs (Virtual LANs) en un conmutador?",
        opciones: { A: "Para aumentar la velocidad de internet.", B: "Para segmentar la red lógicamente, reduciendo el dominio de broadcast y mejorando la seguridad.", C: "Para conectar el switch a internet.", D: "Para ahorrar energía." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las VLANs separan el tráfico de diferentes departamentos (ej. Ventas, TI) aunque compartan el mismo switch físico.",
        unidad: 4, orden: 73, subtema: "4.2.1 Conmutadores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué ocurre si hay una discrepancia de 'Duplex' (uno Half, otro Full) entre el switch y el dispositivo conectado?",
        opciones: { A: "La conexión no funciona en absoluto.", B: "Se produce lentitud, colisiones y errores de CRC.", C: "El switch se apaga.", D: "Se quema el puerto." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El 'Duplex Mismatch' causa una degradación severa del rendimiento, aunque la conexión parezca estar activa.",
        unidad: 4, orden: 74, subtema: "4.2.1 Conmutadores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué comando o función se utiliza para desactivar un puerto de switch que no está en uso?",
        opciones: { A: "delete port", B: "shutdown", C: "block", D: "erase" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Administrativamente apagar (shutdown) los puertos no utilizados es una práctica básica de seguridad física.",
        unidad: 4, orden: 75, subtema: "4.2.1 Conmutadores", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.2.2 Servidores
    // ---------------------------------------------------------
    {
        pregunta: "¿Por qué se recomienda configurar una dirección IP Estática en los servidores en lugar de usar DHCP dinámico?",
        opciones: { A: "Porque es más rápido.", B: "Para garantizar que los clientes y servicios siempre encuentren el servidor en la misma dirección.", C: "Porque DHCP no funciona en servidores.", D: "Para ahorrar direcciones IP." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si la IP del servidor cambia, las configuraciones de DNS, firewalls y aplicaciones cliente dejarían de funcionar.",
        unidad: 4, orden: 76, subtema: "4.2.2 Servidores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué tecnología de discos se utiliza comúnmente en servidores para proveer redundancia y tolerancia a fallos?",
        opciones: { A: "USB", B: "RAID (Redundant Array of Independent Disks).", C: "Floppy disk.", D: "CD-ROM." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Niveles de RAID como 1, 5 o 10 permiten que el servidor siga operando incluso si uno o más discos duros fallan.",
        unidad: 4, orden: 77, subtema: "4.2.2 Servidores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "En la configuración de un servidor, ¿qué es un 'Demonio' (Daemon) o 'Servicio'?",
        opciones: { A: "Un virus malicioso.", B: "Un programa que se ejecuta en segundo plano esperando solicitudes (ej. httpd, mysqld).", C: "Un usuario administrador.", D: "Un tipo de pantalla." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Son los procesos que mantienen funcionales los servicios de red sin intervención directa del usuario.",
        unidad: 4, orden: 78, subtema: "4.2.2 Servidores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué dispositivo externo es crítico conectar a un servidor para protegerlo de cortes de energía eléctrica?",
        opciones: { A: "Un regulador de voltaje simple.", B: "Un UPS (Sistema de Alimentación Ininterrumpida).", C: "Un generador solar.", D: "Un segundo mouse." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El UPS permite un apagado ordenado del servidor (graceful shutdown) evitando corrupción de datos en bases de datos y discos.",
        unidad: 4, orden: 79, subtema: "4.2.2 Servidores", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué práctica de 'Hardening' implica desinstalar software innecesario del servidor?",
        opciones: { A: "Minimización.", B: "Optimización de gráficos.", C: "Overclocking.", D: "Desfragmentación." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Mantener solo lo esencial reduce las vulnerabilidades y la carga de mantenimiento (Menos es más en seguridad).",
        unidad: 4, orden: 80, subtema: "4.2.2 Servidores", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.2.3 Workstations (Estaciones de trabajo)
    // ---------------------------------------------------------
    {
        pregunta: "Para facilitar la administración de cientos de workstations en una empresa, ¿qué es recomendable hacer?",
        opciones: { A: "Configurarlas una por una manualmente.", B: "Unirlas a un dominio (ej. Active Directory) para aplicar políticas centralizadas.", C: "Dejarlas sin contraseña.", D: "Dar permisos de administrador a todos los usuarios." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El dominio permite gestionar actualizaciones, seguridad y accesos desde un punto central.",
        unidad: 4, orden: 81, subtema: "4.2.3 Workstations", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Cuál es la configuración de red recomendada para las workstations de usuarios finales?",
        opciones: { A: "IP Estática manual.", B: "DHCP (Dinámica).", C: "Sin dirección IP.", D: "IP Pública directa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. DHCP simplifica la gestión, evitando conflictos de IP y automatizando la asignación de DNS y Gateway.",
        unidad: 4, orden: 82, subtema: "4.2.3 Workstations", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Por qué se debe restringir el uso de cuentas con privilegios de 'Administrador local' en las workstations?",
        opciones: { A: "Para que los usuarios no trabajen rápido.", B: "Para evitar que instalen software no autorizado o que el malware infecte todo el sistema.", C: "Para ahorrar espacio en disco.", D: "Es un mito, todos deben ser admin." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El principio de 'mínimo privilegio' evita que un error del usuario comprometa la seguridad del equipo.",
        unidad: 4, orden: 83, subtema: "4.2.3 Workstations", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué software es imprescindible mantener actualizado en todas las workstations?",
        opciones: { A: "Reproductores de música.", B: "Antivirus/EDR y parches del sistema operativo.", C: "Juegos.", D: "Fondos de pantalla." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las estaciones de trabajo son el punto de entrada más común para infecciones, por lo que la protección endpoint es vital.",
        unidad: 4, orden: 84, subtema: "4.2.3 Workstations", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué es el 'Shadow IT' en el contexto de workstations?",
        opciones: { A: "Trabajar a oscuras.", B: "El uso de dispositivos, software o servicios por parte de los empleados sin la aprobación del departamento de TI.", C: "Un protector de pantalla oscuro.", D: "Un modo de ahorro de energía." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Representa un riesgo de seguridad ya que TI no puede asegurar ni gestionar herramientas que desconoce.",
        unidad: 4, orden: 85, subtema: "4.2.3 Workstations", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.3.1 Servidor HTTP (Web)
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuáles son los puertos estándar para el servicio HTTP y HTTPS respectivamente?",
        opciones: { A: "21 y 22", B: "80 y 443", C: "25 y 110", D: "8080 y 8000" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El puerto 80 es para tráfico web no cifrado y el 443 para tráfico seguro (SSL/TLS).",
        unidad: 4, orden: 86, subtema: "4.3.1 Servidor HTTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué software de servidor web es de código abierto y ampliamente utilizado en entornos Linux?",
        opciones: { A: "IIS (Internet Information Services)", B: "Apache HTTP Server", C: "Oracle WebLogic", D: "SharePoint" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Apache (y Nginx) dominan el mercado de servidores web en entornos Linux.",
        unidad: 4, orden: 87, subtema: "4.3.1 Servidor HTTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué permite la función de 'Virtual Hosts' en un servidor web?",
        opciones: { A: "Tener servidores fantasmas.", B: "Alojar múltiples sitios web con diferentes nombres de dominio en una sola dirección IP/Servidor.", C: "Virtualizar la memoria RAM.", D: "Crear páginas web en 3D." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite maximizar recursos, sirviendo ejemplo.com y prueba.com desde la misma máquina.",
        unidad: 4, orden: 88, subtema: "4.3.1 Servidor HTTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "Para asegurar un servidor web, ¿qué cabeceras (Headers) de seguridad se recomiendan implementar?",
        opciones: { A: "HSTS, X-Frame-Options, CSP.", B: "Header 1, Header 2.", C: "Title, Body, Footer.", D: "Solo usar HTML5." },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. Estas cabeceras instruyen al navegador para prevenir ataques como Clickjacking o XSS.",
        unidad: 4, orden: 89, subtema: "4.3.1 Servidor HTTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué archivo se utiliza comúnmente en servidores Apache para configuraciones específicas por directorio (como redirecciones o permisos)?",
        opciones: { A: "web.config", B: ".htaccess", C: "index.html", D: "config.php" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El archivo .htaccess permite descentralizar la configuración, aunque se recomienda usar el archivo de config principal por rendimiento.",
        unidad: 4, orden: 90, subtema: "4.3.1 Servidor HTTP", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.3.2 Servidor FTP (Transferencia de Archivos)
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el principal riesgo de seguridad al usar FTP estándar (puerto 21)?",
        opciones: { A: "Es muy lento.", B: "Las credenciales (usuario/password) y los datos viajan en texto plano sin cifrar.", C: "No soporta archivos grandes.", D: "Solo funciona en Windows." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. FTP es inseguro por naturaleza; cualquier atacante en la red puede interceptar las contraseñas.",
        unidad: 4, orden: 91, subtema: "4.3.2 Servidor FTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué alternativa segura se recomienda utilizar en lugar de FTP?",
        opciones: { A: "TFTP", B: "SFTP (SSH File Transfer Protocol) o FTPS.", C: "Telnet", D: "HTTP sin cifrar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. SFTP utiliza el canal seguro de SSH, mientras que FTPS agrega una capa SSL/TLS al protocolo FTP.",
        unidad: 4, orden: 92, subtema: "4.3.2 Servidor FTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "En el modo 'Pasivo' de FTP, ¿quién inicia la conexión de datos?",
        opciones: { A: "El Servidor.", B: "El Cliente.", C: "El Router.", D: "Nadie." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. El modo pasivo es más amigable con los firewalls porque el cliente inicia ambas conexiones (control y datos).",
        unidad: 4, orden: 93, subtema: "4.3.2 Servidor FTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué es el 'FTP Anónimo'?",
        opciones: { A: "Un hacker desconocido.", B: "Una configuración que permite a usuarios acceder al servidor sin una cuenta de usuario específica (usando 'anonymous').", C: "Un virus.", D: "Un error de conexión." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Generalmente debe deshabilitarse en entornos corporativos a menos que sea para distribución de software público.",
        unidad: 4, orden: 94, subtema: "4.3.2 Servidor FTP", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué software es popular para montar servidores FTP en Linux y se enfoca en la seguridad?",
        opciones: { A: "vsftpd (Very Secure FTP Daemon)", B: "Notepad++", C: "Chrome", D: "Word" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. vsftpd es el servidor FTP por defecto en muchas distribuciones debido a su robustez y enfoque en seguridad.",
        unidad: 4, orden: 95, subtema: "4.3.2 Servidor FTP", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.3.3 Servidor de bases de datos
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué puerto utiliza por defecto el gestor de base de datos MySQL / MariaDB?",
        opciones: { A: "80", B: "3306", C: "1433", D: "5432" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. 3306 es el estándar para MySQL; 1433 es SQL Server y 5432 es PostgreSQL.",
        unidad: 4, orden: 96, subtema: "4.3.3 Servidor de bases de datos", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "Por seguridad, ¿desde dónde debería ser accesible el puerto de la base de datos?",
        opciones: { A: "Desde todo Internet (0.0.0.0).", B: "Solo desde 'localhost' o desde los servidores de aplicaciones específicos (Web Servers).", C: "Desde la red de invitados.", D: "Desde cualquier IP pública." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Exponer la base de datos directamente a internet es un riesgo crítico; debe estar restringida por firewall.",
        unidad: 4, orden: 97, subtema: "4.3.3 Servidor de bases de datos", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué lenguaje estándar se utiliza para gestionar y consultar servidores de bases de datos relacionales?",
        opciones: { A: "HTML", B: "SQL (Structured Query Language)", C: "Java", D: "Python" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. SQL es el lenguaje universal para interactuar con RDBMS (Sistemas de Gestión de Bases de Datos Relacionales).",
        unidad: 4, orden: 98, subtema: "4.3.3 Servidor de bases de datos", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué tarea de mantenimiento es crítica para evitar la pérdida de datos en un servidor de BD?",
        opciones: { A: "Reiniciarlo cada hora.", B: "Realizar Backups (copias de seguridad) periódicos y verificar que se pueden restaurar.", C: "Borrar las tablas.", D: "Cambiar el nombre de la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los backups son la única garantía contra corrupción de datos, borrados accidentales o ataques de ransomware.",
        unidad: 4, orden: 99, subtema: "4.3.3 Servidor de bases de datos", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "En la administración de usuarios de BD, ¿qué significa 'GRANT SELECT ON base.* TO user'?",
        opciones: { A: "Dar permiso total al usuario.", B: "Dar permiso de solo lectura (consultar) sobre todas las tablas de esa base de datos.", C: "Borrar al usuario.", D: "Cambiar la contraseña." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El comando GRANT asigna privilegios específicos. SELECT permite leer datos pero no modificarlos.",
        unidad: 4, orden: 100, subtema: "4.3.3 Servidor de bases de datos", tituloUnidad: "Tareas de administración de una red"
    },

    // ---------------------------------------------------------
    // 4.3.3 Servidor de bitácoras (Centralizado)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué protocolo estándar permite enviar logs de dispositivos de red y servidores a un servidor centralizado?",
        opciones: { A: "Syslog", B: "Pop3", C: "IMAP", D: "ICMP" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Syslog (puerto 514) es el estándar para el envío de mensajes de registro a través de una red IP.",
        unidad: 4, orden: 101, subtema: "4.3.3 Servidor de bitácoras", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Cuál es una ventaja clave de tener un 'Servidor de Bitácoras' centralizado?",
        opciones: { A: "Ocupa menos espacio.", B: "Si un atacante compromete un equipo y borra los logs locales, la evidencia persiste en el servidor central.", C: "Es más barato.", D: "Acelera la red." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. La integridad forense es mayor porque los registros se almacenan fuera del alcance inmediato del atacante local.",
        unidad: 4, orden: 102, subtema: "4.3.3 Servidor de bitácoras", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué herramienta de pila ELK se utiliza comúnmente para visualizar y analizar logs centralizados?",
        opciones: { A: "Kibana", B: "Excel", C: "Paint", D: "WordPad" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. ELK (Elasticsearch, Logstash, Kibana) es una suite popular; Kibana es la interfaz gráfica para dashboards.",
        unidad: 4, orden: 103, subtema: "4.3.3 Servidor de bitácoras", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "En un servidor de bitácoras, ¿por qué es importante configurar políticas de retención?",
        opciones: { A: "Para que los logs se vean bonitos.", B: "Para cumplir con regulaciones legales y gestionar el espacio en disco, definiendo cuánto tiempo se guardan los datos.", C: "Para borrar todo inmediatamente.", D: "Para enviar los logs a Facebook." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Las normativas (como PCI-DSS o GDPR) exigen tiempos mínimos de retención, y el disco físico exige tiempos máximos.",
        unidad: 4, orden: 104, subtema: "4.3.3 Servidor de bitácoras", tituloUnidad: "Tareas de administración de una red"
    },
    {
        pregunta: "¿Qué puerto UDP utiliza comúnmente el servicio Syslog?",
        opciones: { A: "80", B: "443", C: "514", D: "25" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El puerto 514 UDP es el estándar histórico, aunque implementaciones modernas también usan TCP y TLS para fiabilidad.",
        unidad: 4, orden: 105, subtema: "4.3.3 Servidor de bitácoras", tituloUnidad: "Tareas de administración de una red"
    }
];