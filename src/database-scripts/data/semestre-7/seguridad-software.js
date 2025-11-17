// ID del curso
export const ID_SEGURIDAD_SOFTWARE = "seguridad-software";

// Array de preguntas
export const preguntasSeguridadSoftware = [
    // --- UNIDAD 1: Fundamentos de seguridad ---

    // 1.1. Conceptos de aseguramiento de la información
    {
        pregunta: "¿Qué es el Aseguramiento de la Información (Information Assurance - IA)?",
        opciones: { A: "Es solo probar (testing) el software para encontrar bugs.", B: "Es solo encriptar (encryption) los datos.", C: "Es la práctica (proceso) de gestionar riesgos (riesgos) para proteger (asegurar) la información.", D: "Es solo instalar un antivirus." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Testing (QC). (B) es Cifrado (una herramienta). (D) es Protección (una herramienta).",
        unidad: 1, orden: 1, subtema: "1.1 Conceptos de aseguramiento de la información", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "¿Cuáles son los 3 pilares (la Tríada) del Aseguramiento de la Información?",
        opciones: { A: "Análisis, Diseño, Pruebas.", B: "Confidencialidad, Integridad, Disponibilidad (CIA).", C: "Hardware, Software, Red.", D: "Amenaza, Vulnerabilidad, Riesgo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es SDLC. (C) es Infraestructura. (D) es Riesgo.",
        unidad: 1, orden: 2, subtema: "1.1 Conceptos de aseguramiento de la información", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "¿Qué es la Confidencialidad (Confidentiality) (el pilar C de CIA)?",
        opciones: { A: "Es asegurar que la información *solo* sea accesible por personas autorizadas (Privacidad).", B: "Es asegurar que la información sea correcta (exacta) (Integridad).", C: "Es asegurar que la información esté allí (disponible) cuando se necesita (Disponibilidad).", D: "Es asegurar que alguien *no pueda negar* (Non-Repudiation) que hizo algo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Integridad. (C) es Disponibilidad. (D) es No Repudio.",
        unidad: 1, orden: 3, subtema: "1.1 Conceptos de aseguramiento de la información", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "¿Qué es la Integridad (Integrity) (el pilar I de CIA)?",
        opciones: { A: "Es asegurar que la información *solo* sea accesible por personas autorizadas (Confidencialidad).", B: "Es asegurar que la información sea correcta, exacta y no haya sido alterada (modificada).", C: "Es asegurar que la información esté disponible (Disponibilidad).", D: "Es asegurar quién (Autenticación) eres." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Confidencialidad. (C) es Disponibilidad. (D) es Autenticación.",
        unidad: 1, orden: 4, subtema: "1.1 Conceptos de aseguramiento de la información", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "¿Qué es la Disponibilidad (Availability) (el pilar A de CIA)?",
        opciones: { A: "Es asegurar que la información *solo* sea accesible por personas autorizadas (Confidencialidad).", B: "Es asegurar que la información sea correcta (Integridad).", C: "Es asegurar que la información y los servicios estén operativos (disponibles) cuando se necesitan.", D: "Es asegurar qué (Autorización) puedes hacer." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Confidencialidad. (B) es Integridad. (D) es Autorización.",
        unidad: 1, orden: 5, subtema: "1.1 Conceptos de aseguramiento de la información", tituloUnidad: "Fundamentos de seguridad"
    },

    // 1.2. Naturaleza de las amenazas
    {
        pregunta: "¿Qué es una Amenaza (Threat)?",
        opciones: { A: "Es cualquier evento (potencial) que puede comprometer la seguridad (CIA) de un activo.", B: "Es una debilidad (bug) en el software (Vulnerabilidad).", C: "Es la probabilidad de que ocurra un ataque (Riesgo).", D: "Es el impacto (daño) del ataque." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Vulnerabilidad. (C) es Riesgo. (D) es Impacto.",
        unidad: 1, orden: 6, subtema: "1.2 Naturaleza de las amenazas", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "¿Cuál es la diferencia entre Amenaza (Threat) y Vulnerabilidad (Vulnerability)?",
        opciones: { A: "Son lo mismo.", B: "Amenaza (Hacker) explota (attacks) una Vulnerabilidad (Bug).", C: "Vulnerabilidad (Hacker) explota (attacks) una Amenaza (Bug).", D: "Amenaza es Riesgo; Vulnerabilidad es Impacto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso.",
        unidad: 1, orden: 7, subtema: "1.2 Naturaleza de las amenazas", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "¿Qué es un Riesgo (Risk) (en seguridad)?",
        opciones: { A: "Es la Amenaza (el Hacker).", B: "Es la Vulnerabilidad (el Bug).", C: "Es la probabilidad (likelihood) de que una Amenaza explote una Vulnerabilidad (y el Impacto (daño) que causaría).", D: "Es el control (Firewall)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Riesgo = Probabilidad * Impacto). (A) es Amenaza. (B) es Vulnerabilidad. (D) es Control.",
        unidad: 1, orden: 8, subtema: "1.2 Naturaleza de las amenazas", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "Un empleado descontento (insider) que filtra (leaks) datos, es una Amenaza...",
        opciones: { A: "Interna (Internal).", B: "Externa (External).", C: "Ambiental (Environmental).", D: "No es una Amenaza." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Hacker. (C) es Terremoto. (D) es falso.",
        unidad: 1, orden: 9, subtema: "1.2 Naturaleza de las amenazas", tituloUnidad: "Fundamentos de seguridad"
    },
    {
        pregunta: "Un Virus, Gusano (Worm) o Ransomware es una Amenaza...",
        opciones: { A: "Interna (Insider).", B: "Externa (ej. Malware).", C: "Ambiental (Environmental).", D: "No es una Amenaza." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Empleado. (C) es Terremoto. (D) es falso.",
        unidad: 1, orden: 10, subtema: "1.2 Naturaleza de las amenazas", tituloUnidad: "Fundamentos de seguridad"
    },
    // --- UNIDAD 2: Cifrado ---

    // 2.1. Cifrado
    {
        pregunta: "¿Qué es el Cifrado (Encryption)?",
        opciones: { A: "Es el proceso de convertir texto plano (plaintext) en texto cifrado (ciphertext) ilegible usando una clave (key).", B: "Es el proceso de convertir texto cifrado (ciphertext) en texto plano (plaintext) (Descifrado).", C: "Es el proceso de verificar la identidad (Autenticación).", D: "Es el proceso de crear un resumen (Hash)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Descifrado. (C) es Autenticación. (D) es Hash.",
        unidad: 2, orden: 11, subtema: "2.1 Cifrado", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Qué es el Cifrado Simétrico (Symmetric Encryption)?",
        opciones: { A: "Usa dos claves (Pública y Privada).", B: "Usa una sola clave (secreta) tanto para cifrar como para descifrar.", C: "Es solo de ida (Hash).", D: "Es inseguro." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. AES, DES, 3DES). (A) es Asimétrico. (C) es Hash. (D) es falso (AES es muy seguro).",
        unidad: 2, orden: 12, subtema: "2.1 Cifrado", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Qué es el Cifrado Asimétrico (Asymmetric Encryption)?",
        opciones: { A: "Usa dos claves (una Clave Pública para cifrar, una Clave Privada para descifrar).", B: "Usa una sola clave (secreta).", C: "Es solo de ida (Hash).", D: "Es más rápido que el Simétrico." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. RSA). (B) es Simétrico. (C) es Hash. (D) es falso (es más lento).",
        unidad: 2, orden: 13, subtema: "2.1 Cifrado", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Cuál es la *desventaja* del Cifrado Simétrico (ej. AES)?",
        opciones: { A: "Es muy lento.", B: "Es inseguro.", C: "El problema de la distribución de claves (¿cómo compartir la clave secreta de forma segura?).", D: "Usa dos claves." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (es rápido). (B) es falso. (D) es Asimétrico.",
        unidad: 2, orden: 14, subtema: "2.1 Cifrado", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Cuál es la *desventaja* del Cifrado Asimétrico (ej. RSA)?",
        opciones: { A: "Es muy rápido.", B: "Es computacionalmente costoso (muy lento) para cifrar grandes cantidades de datos.", C: "Es inseguro.", D: "Usa una sola clave." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es lento). (C) es falso. (D) es Simétrico.",
        unidad: 2, orden: 15, subtema: "2.1 Cifrado", tituloUnidad: "Cifrado"
    },

    // 2.2. Firmas digitales
    {
        pregunta: "¿Qué es una Firma Digital (Digital Signature)?",
        opciones: { A: "Es escanear tu firma (imagen) y pegarla en un documento.", B: "Es cifrar un documento con la clave pública del receptor (Confidencialidad).", C: "Es un mecanismo criptográfico (Asimétrico) para probar Autenticidad, Integridad y No Repudio.", D: "Es un hash (MD5, SHA-256)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es falso. (B) es Cifrado (Confidencialidad). (D) es Hash (parte de la firma).",
        unidad: 2, orden: 16, subtema: "2.2 Firmas digitales", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Cómo crea (firma) Alice una Firma Digital?",
        opciones: { A: "Cifra el documento (o su hash) con la Clave Pública de Bob.", B: "Cifra el documento (o su hash) con la Clave Privada de Alice.", C: "Cifra el documento con una Clave Simétrica (AES).", D: "Crea un hash (SHA-256) (solamente)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Confidencialidad. (C) es Simétrico. (D) es incompleto.",
        unidad: 2, orden: 17, subtema: "2.2 Firmas digitales", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Cómo verifica (valida) Bob una Firma Digital de Alice?",
        opciones: { A: "Descifra la firma (hash) con la Clave Pública de Alice (y compara el hash).", B: "Descifra la firma (hash) con la Clave Privada de Bob.", C: "Descifra la firma con una Clave Simétrica (AES).", D: "Crea un hash (SHA-256) (solamente)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es imposible. (C) es Simétrico. (D) es incompleto.",
        unidad: 2, orden: 18, subtema: "2.2 Firmas digitales", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Qué garantiza (propiedad) la Firma Digital si Bob verifica (con la Pública de Alice) que coincide?",
        opciones: { A: "Confidencialidad (nadie más lo leyó).", B: "Autenticidad (solo Alice (dueña de la Privada) pudo firmarlo) e Integridad (el hash coincide).", C: "Disponibilidad (el documento existe).", D: "Velocidad (es rápido)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es Cifrado (con la Pública de Bob). (C) es Disponibilidad. (D) es Rendimiento.",
        unidad: 2, orden: 19, subtema: "2.2 Firmas digitales", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Qué garantiza (propiedad) la Firma Digital (además de Autenticidad e Integridad)?",
        opciones: { A: "No Repudio (Non-Repudiation) (Alice *no puede negar* (repudiar) que firmó el documento).", B: "Confidencialidad (Privacy).", C: "Disponibilidad (Availability).", D: "Anonimato (Anonymity)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Cifrado. (C) es Disponibilidad. (D) es lo opuesto.",
        unidad: 2, orden: 20, subtema: "2.2 Firmas digitales", tituloUnidad: "Cifrado"
    },

    // 2.3. Funciones hash
    {
        pregunta: "¿Qué es una Función Hash (Hash Function) (criptográfica)?",
        opciones: { A: "Es reversible (se puede descifrar) (Cifrado).", B: "Es irreversible (unidireccional) (no se puede descifrar).", C: "Es lenta (Cifrado Asimétrico).", D: "Es insegura." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Cifrado. (C) es Asimétrico. (D) es falso (MD5 es inseguro, SHA-256 es seguro).",
        unidad: 2, orden: 21, subtema: "2.3 Funciones hash", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Qué produce una Función Hash (ej. SHA-256)?",
        opciones: { A: "Produce un resumen (hash) de tamaño variable (depende de la entrada).", B: "Produce un resumen (hash) de tamaño fijo (ej. 256 bits) (independiente de la entrada).", C: "Produce la Clave Privada.", D: "Produce la Clave Pública." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es fijo). (C) y (D) son Asimétrico.",
        unidad: 2, orden: 22, subtema: "2.3 Funciones hash", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Cuál es la propiedad *clave* de una Función Hash (criptográfica)?",
        opciones: { A: "Un pequeño cambio en la entrada (ej. hola) produce un pequeño cambio en la salida (hash).", B: "Un pequeño cambio en la entrada (ej. hola vs HOLA) produce una salida (hash) completamente diferente (Efecto Avalancha).", C: "Dos entradas diferentes (ej. hola y adiós) producen la misma salida (Colisión).", D: "La salida es reversible." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es Colisión (lo que se evita). (D) es Cifrado.",
        unidad: 2, orden: 23, subtema: "2.3 Funciones hash", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Qué es una Colisión (Collision) en un Hash?",
        opciones: { A: "Es cuando dos entradas diferentes (A y B) producen (accidentalmente) el mismo hash.", B: "Es cuando dos entradas iguales (A y A) producen el mismo hash (esperado).", C: "Es cuando dos entradas diferentes producen hashes diferentes (esperado).", D: "Es cuando el hash falla." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es esperado. (C) es esperado. (D) es falso.",
        unidad: 2, orden: 24, subtema: "2.3 Funciones hash", tituloUnidad: "Cifrado"
    },
    {
        pregunta: "¿Para qué se usa *principalmente* una Función Hash (ej. SHA-256)?",
        opciones: { A: "Para cifrar (ocultar) datos (Confidencialidad).", B: "Para verificar la Integridad (Integrity) de los datos (ver si cambiaron).", C: "Para autenticar (AuthN).", D: "Para autorizar (AuthZ)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Cifrado. (C) es Autenticación (las contraseñas se hashean, pero (B) es la propiedad). (D) es Autorización.",
        unidad: 2, orden: 25, subtema: "2.3 Funciones hash", tituloUnidad: "Cifrado"
    },
    // --- UNIDAD 3: Criptografía ---

    // 3.1. Protocolos comunes
    {
        pregunta: "¿Qué protocolo (basado en Cifrado Asimétrico/Simétrico) es el estándar para asegurar las conexiones web (HTTP -> HTTPS)?",
        opciones: { A: "SSL (Secure Sockets Layer) / TLS (Transport Layer Security).", B: "IPsec (Internet Protocol Security).", C: "SSH (Secure Shell).", D: "FTP (File Transfer Protocol)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Capa 3 (Redes/VPN). (C) es consola remota. (D) es transferencia de archivos (inseguro).",
        unidad: 3, orden: 26, subtema: "3.1 Protocolos comunes", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Qué protocolo se usa para administrar (acceder a la consola) servidores (Linux/Mac) de forma segura (reemplazando a Telnet)?",
        opciones: { A: "HTTP (Web).", B: "FTP (Archivos).", C: "SMTP (Correo).", D: "SSH (Secure Shell)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son otros protocolos de aplicación.",
        unidad: 3, orden: 27, subtema: "3.1 Protocolos comunes", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Qué protocolo (suite) se usa para asegurar la comunicación a nivel de Red (Capa 3) (comúnmente usado en VPNs)?",
        opciones: { A: "SSL / TLS (Capa 4/5).", B: "IPsec (Internet Protocol Security).", C: "PGP (Correo).", D: "WPA2 (WiFi)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Capa 4/5. (C) es Aplicación (Correo). (D) es Capa 2 (WiFi).",
        unidad: 3, orden: 28, subtema: "3.1 Protocolos comunes", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Qué protocolo (estándar) se usa comúnmente para cifrar correos electrónicos (Email) (End-to-End)?",
        opciones: { A: "PGP (Pretty Good Privacy) / GPG.", B: "SSL / TLS.", C: "SSH (Secure Shell).", D: "WPA2 (WiFi)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) asegura la conexión (SMTP/IMAP), pero *no* el mensaje (End-to-End). (C) es consola. (D) es WiFi.",
        unidad: 3, orden: 29, subtema: "3.1 Protocolos comunes", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Qué protocolo se usa para asegurar las redes inalámbricas (WiFi)?",
        opciones: { A: "WEP (Obsoleto/Inseguro).", B: "WPA2 / WPA3.", C: "IPsec (VPN).", D: "SSL / TLS (Web)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es obsoleto. (C) es VPN. (D) es Web.",
        unidad: 3, orden: 30, subtema: "3.1 Protocolos comunes", tituloUnidad: "Criptografía"
    },

    // 3.2. Aplicaciones
    {
        pregunta: "¿Qué aplicación (propiedad) de la criptografía garantiza la Confidencialidad (privacidad)?",
        opciones: { A: "El Cifrado (Encryption) (Simétrico/Asimétrico).", B: "La Función Hash (Hashing).", C: "La Firma Digital (Digital Signature).", D: "El Análisis de Causa Raíz (RCA)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) garantiza Integridad. (C) garantiza Autenticidad/No Repudio. (D) es Calidad.",
        unidad: 3, orden: 31, subtema: "3.2 Aplicaciones", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Qué aplicación (propiedad) de la criptografía garantiza la Integridad (que los datos *no* fueron alterados)?",
        opciones: { A: "El Cifrado (Encryption).", B: "La Función Hash (Hashing) (y HMAC).", C: "La Autenticación (Authentication).", D: "La Autorización (Authorization)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) garantiza Confidencialidad. (C) es Quién eres. (D) es Qué puedes hacer.",
        unidad: 3, orden: 32, subtema: "3.2 Aplicaciones", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Qué aplicación (propiedad) de la criptografía garantiza la Autenticidad (quién lo envió) y el No Repudio (no negarlo)?",
        opciones: { A: "El Cifrado Simétrico (AES).", B: "El Cifrado Asimétrico (RSA) (Confidencialidad).", C: "La Firma Digital (Digital Signature).", D: "La Función Hash (Hashing)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Confidencialidad. (B) es Confidencialidad. (D) es Integridad.",
        unidad: 3, orden: 33, subtema: "3.2 Aplicaciones", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "La aplicación *correcta* para almacenar (persistir) contraseñas (passwords) es:",
        opciones: { A: "Cifrarlas (Encryption) (reversible).", B: "Hashearlas (con Sal) (Hashing) (irreversible).", C: "Guardarlas en Texto Plano (plaintext).", D: "Firmarlas (Digital Signature)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es inseguro (si se roba la clave). (C) es negligencia. (D) es incorrecto.",
        unidad: 3, orden: 34, subtema: "3.2 Aplicaciones", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "La aplicación SSL/TLS (HTTPS) usa Cifrado Asimétrico (RSA) para intercambiar (negociar) la Clave Simétrica (AES).",
        opciones: { A: "Verdadero (usa ambos).", B: "Falso (usa solo Asimétrico).", C: "Falso (usa solo Simétrico).", D: "Falso (usa solo Hash)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso (es muy lento). (C) es falso (necesita intercambiar la clave). (D) es falso.",
        unidad: 3, orden: 35, subtema: "3.2 Aplicaciones", tituloUnidad: "Criptografía"
    },

    // 3.3. Fortalezas y debilidades
    {
        pregunta: "¿Cuál es la fortaleza del Cifrado Simétrico (AES)?",
        opciones: { A: "Es muy rápido (eficiente).", B: "Es muy lento.", C: "La gestión de claves es fácil (Distribución).", D: "Usa clave pública/privada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Asimétrico. (C) es su debilidad. (D) es Asimétrico.",
        unidad: 3, orden: 36, subtema: "3.3 Fortalezas y debilidades", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Cuál es la debilidad del Cifrado Simétrico (AES)?",
        opciones: { A: "Es muy lento.", B: "Es inseguro.", C: "La Gestión/Distribución de Claves (Key Distribution) (¿cómo comparto la clave secreta?).", D: "Usa clave pública/privada." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (es rápido). (B) es falso. (D) es Asimétrico.",
        unidad: 3, orden: 37, subtema: "3.3 Fortalezas y debilidades", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Cuál es la fortaleza del Cifrado Asimétrico (RSA)?",
        opciones: { A: "Es muy rápido.", B: "Resuelve el problema de la Gestión/Distribución de Claves (usando clave pública).", C: "Es muy simple.", D: "Usa una sola clave." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es lento). (C) es falso. (D) es Simétrico.",
        unidad: 3, orden: 38, subtema: "3.3 Fortalezas y debilidades", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "¿Cuál es la debilidad del Cifrado Asimétrico (RSA)?",
        opciones: { A: "Es computacionalmente costoso (muy lento).", B: "Es inseguro.", C: "La gestión de claves es fácil.", D: "Usa una sola clave." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es su fortaleza. (D) es Simétrico.",
        unidad: 3, orden: 39, subtema: "3.3 Fortalezas y debilidades", tituloUnidad: "Criptografía"
    },
    {
        pregunta: "La debilidad *principal* de todas las claves (simétricas o asimétricas) es:",
        opciones: { A: "Una longitud de clave (key length) corta (ej. 128 bits vs 2048 bits).", B: "La Gestión de Claves (Key Management) (ej. perder la clave, no rotarla).", C: "El algoritmo (AES, RSA).", D: "A y B son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es fuerza bruta. (B) es gestión. (C) es falso (los algoritmos son fuertes).",
        unidad: 3, orden: 40, subtema: "3.3 Fortalezas y debilidades", tituloUnidad: "Criptografía"
    },
    // --- UNIDAD 4: Seguridad informática y de red ---

    // 4.1. Amenazas y ataques a la seguridad en red
    {
        pregunta: "¿Qué es una Amenaza a la Seguridad en Red?",
        opciones: { A: "Un bug (defecto) en el código (Vulnerabilidad de Software).", B: "Un evento (potencial) que aprovecha vulnerabilidades en la infraestructura de red (protocolos, hardware).", C: "Un Plan de Contingencia.", D: "Un Firewall." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Vulnerabilidad. (C) es Respuesta. (D) es Control.",
        unidad: 4, orden: 41, subtema: "4.1 Amenazas y ataques a la seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "¿Qué pilar de la Tríada CIA viola un ataque Denial of Service (DoS / DDoS)?",
        opciones: { A: "Confidencialidad (Confidentiality).", B: "Integridad (Integrity).", C: "Disponibilidad (Availability).", D: "No Repudio (Non-Repudiation)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Sniffing. (B) es Man-in-the-Middle. (D) es Firma Digital.",
        unidad: 4, orden: 42, subtema: "4.1 Amenazas y ataques a la seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "¿Qué pilar de la Tríada CIA viola un ataque Sniffing (Eavesdropping / Escucha)?",
        opciones: { A: "Confidencialidad (Confidentiality).", B: "Integridad (Integrity).", C: "Disponibilidad (Availability).", D: "Autenticación (Authentication)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Data Tampering. (C) es DoS. (D) es Spoofing.",
        unidad: 4, orden: 43, subtema: "4.1 Amenazas y ataques a la seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "¿Qué es un Ataque Man-in-the-Middle (MITM)?",
        opciones: { A: "Un ataque que inunda (floods) el servidor (DoS).", B: "Un ataque donde el atacante se posiciona (intercepta) entre dos partes (ej. Cliente y Servidor) para leer o modificar el tráfico.", C: "Un ataque que adivina la contraseña (Brute Force).", D: "Un ataque que niega (repudia) una firma." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Viola Confidencialidad e Integridad). (A) es DoS. (C) es Brute Force. (D) es falso.",
        unidad: 4, orden: 44, subtema: "4.1 Amenazas y ataques a la seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "¿Qué es IP Spoofing (Suplantación de IP)?",
        opciones: { A: "Es inundar (flood) con IPs (DoS).", B: "Es crear paquetes IP con una dirección IP de origen falsa (suplantada).", C: "Es escuchar (sniff) IPs.", D: "Es bloquear (block) IPs (Firewall)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Viola Autenticación). (A) es DoS. (C) es Sniffing. (D) es Firewall.",
        unidad: 4, orden: 45, subtema: "4.1 Amenazas y ataques a la seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },

    // 4.2. Criptografía para seguridad en red
    {
        pregunta: "¿Cuál es el rol *principal* de la Criptografía en la Seguridad en Red?",
        opciones: { A: "Es proteger los datos (asegurar CIA) mientras están en tránsito (en la red).", B: "Es proteger los datos en reposo (en disco) (Persistencia).", C: "Es acelerar (performance) la red.", D: "Es detectar (IDS) ataques." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Cifrado en Reposo. (C) es Performance. (D) es IDS.",
        unidad: 4, orden: 46, subtema: "4.2 Criptografía para seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "El protocolo HTTPS (HTTP Seguro) usa SSL/TLS para cifrar el tráfico web (Capa 7).",
        opciones: { A: "Verdadero.", B: "Falso, usa IPsec.", C: "Falso, usa SSH.", D: "Falso, usa WPA2." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Capa 3. (C) es Consola. (D) es Capa 2 (WiFi).",
        unidad: 4, orden: 47, subtema: "4.2 Criptografía para seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "El protocolo SSH (Secure Shell) cifra el tráfico de consola remota (reemplazando a Telnet).",
        opciones: { A: "Verdadero.", B: "Falso, usa IPsec.", C: "Falso, usa SSL/TLS.", D: "Falso, usa WPA2." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Capa 3. (C) es Web. (D) es Capa 2.",
        unidad: 4, orden: 48, subtema: "4.2 Criptografía para seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "El protocolo WPA2/WPA3 cifra el tráfico en redes...",
        opciones: { A: "Web (HTTPS).", B: "VPN (IPsec).", C: "WiFi (IEEE 802.11).", D: "Email (PGP)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Web. (B) es VPN. (D) es Email.",
        unidad: 4, orden: 49, subtema: "4.2 Criptografía para seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "Un protocolo criptográfico (ej. SSL/TLS) combina Cifrado Simétrico (rápido) y Asimétrico (lento).",
        opciones: { A: "Verdadero (usa Asimétrico para negociar la Clave Simétrica).", B: "Falso (usa solo Simétrico).", C: "Falso (usa solo Asimétrico).", D: "Falso (usa solo Hash)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (¿cómo comparte la clave?). (C) es falso (muy lento). (D) es falso.",
        unidad: 4, orden: 50, subtema: "4.2 Criptografía para seguridad en red", tituloUnidad: "Seguridad informática y de red"
    },

    // 4.3. Mecanismos y herramientas de protección y defensa
    {
        pregunta: "¿Qué es un Firewall (Cortafuegos)?",
        opciones: { A: "Es una herramienta (hardware o software) que filtra el tráfico de red (entrante/saliente) basado en reglas (Rules).", B: "Es una herramienta que detecta (IDS) ataques.", C: "Es una herramienta que bloquea (IPS) ataques.", D: "Es una herramienta que cifra (VPN) tráfico." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es IDS. (C) es IPS. (D) es VPN.",
        unidad: 4, orden: 51, subtema: "4.3 Mecanismos y herramientas", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "¿Qué es una VPN (Virtual Private Network)?",
        opciones: { A: "Es un Firewall (filtra).", B: "Es un Antivirus (escanea).", C: "Es una tecnología que crea un túnel cifrado (seguro) a través de una red pública (Internet).", D: "Es un Protocolo Web (HTTP)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Firewall. (B) es Antivirus. (D) es HTTP.",
        unidad: 4, orden: 52, subtema: "4.3 Mecanismos y herramientas", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "¿Qué es un IDS (Intrusion Detection System)?",
        opciones: { A: "Es Pasivo (Detecta) (ej. alerta sobre un ataque).", B: "Es Activo (Previene) (ej. bloquea un ataque).", C: "Es Firewall (Filtra).", D: "Es Antivirus (Escanea)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es IPS. (C) es Firewall. (D) es Antivirus.",
        unidad: 4, orden: 53, subtema: "4.3 Mecanismos y herramientas", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "¿Qué es un IPS (Intrusion Prevention System)?",
        opciones: { A: "Es Pasivo (Detecta) (ej. alerta) (IDS).", B: "Es Activo (Previene) (ej. bloquea el ataque).", C: "Es Firewall (Filtra).", D: "Es Antivirus (Escanea)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es IDS. (C) es Firewall. (D) es Antivirus.",
        unidad: 4, orden: 54, subtema: "4.3 Mecanismos y herramientas", tituloUnidad: "Seguridad informática y de red"
    },
    {
        pregunta: "Un Firewall de Aplicación Web (Web Application Firewall - WAF) es...",
        opciones: { A: "Un Firewall (L3/L4) (que filtra IPs y Puertos).", B: "Un Firewall (L7) (que filtra ataques web específicos (ej. SQL Injection, XSS)).", C: "Un Antivirus.", D: "Un IDS." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es Firewall de Red. (C) es Antivirus. (D) es IDS.",
        unidad: 4, orden: 55, subtema: "4.3 Mecanismos y herramientas", tituloUnidad: "Seguridad informática y de red"
    },
    // --- UNIDAD 5: Patrones para la seguridad ---

    // 5.1. Patrones para la seguridad en los sistemas operativos
    {
        pregunta: "¿Qué es un Patrón de Seguridad (Security Pattern) en un SO?",
        opciones: { A: "Es una solución reutilizable (diseño) a un problema común de seguridad (ej. cómo controlar el acceso).", B: "Es un bug (vulnerabilidad) en el SO.", C: "Es un virus (Malware).", D: "Es un antivirus (Herramienta)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Vulnerabilidad. (C) es Amenaza. (D) es Herramienta.",
        unidad: 5, orden: 56, subtema: "5.1 Patrones (Sistemas Operativos)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (principio) de SO asegura que el código crítico (SO) opere en un nivel privilegiado, separado del código de usuario (Apps)?",
        opciones: { A: "Modo Kernel (Kernel Mode) / Modo Usuario (User Mode).", B: "Firewall.", C: "Sistema de Archivos (Filesystem).", D: "Multitarea (Multitasking)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Red. (C) es Almacenamiento. (D) es Funcionalidad.",
        unidad: 5, orden: 57, subtema: "5.1 Patrones (Sistemas Operativos)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (mecanismo) de SO define quién (Subject) puede hacer qué (Action) sobre qué (Object)?",
        opciones: { A: "El Kernel (Núcleo).", B: "El Control de Acceso (Access Control) (ej. ACLs, RBAC).", C: "El Planificador (Scheduler).", D: "El Gestor de Memoria (Memory Manager)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Privilegio. (C) es CPU. (D) es Memoria.",
        unidad: 5, orden: 58, subtema: "5.1 Patrones (Sistemas Operativos)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (mecanismo) de SO aísla (isola) un proceso (ej. un navegador) para que no pueda acceder (leer/escribir) fuera de su área designada?",
        opciones: { A: "El Sandbox (Caja de Arena).", B: "El Kernel.", C: "El Firewall.", D: "El Bootloader (Arranque)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Núcleo. (C) es Red. (D) es Arranque.",
        unidad: 5, orden: 59, subtema: "5.1 Patrones (Sistemas Operativos)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (principio) de SO minimiza la superficie de ataque (attack surface) dando a los procesos *solo* los permisos mínimos necesarios?",
        opciones: { A: "Principio de Privilegio Mínimo (Least Privilege).", B: "Principio de Defensa en Profundidad (Defense in Depth).", C: "Principio de Seguridad por Oscuridad (Security by Obscurity).", D: "Principio de Confianza Cero (Zero Trust)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Capas. (C) es mala práctica. (D) es Red.",
        unidad: 5, orden: 60, subtema: "5.1 Patrones (Sistemas Operativos)", tituloUnidad: "Patrones para la seguridad"
    },

    // 5.2. Patrones para la seguridad en red
    {
        pregunta: "¿Qué patrón de seguridad en red actúa como punto de control (choke point) filtrando (permitiendo/bloqueando) el tráfico basado en reglas (IPs, Puertos)?",
        opciones: { A: "Firewall (Cortafuegos).", B: "VPN (Red Privada Virtual).", C: "IDS (Sistema de Detección de Intrusos).", D: "DMZ (Zona Desmilitarizada)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Túnel Cifrado. (C) es Detector. (D) es Subred.",
        unidad: 5, orden: 61, subtema: "5.2 Patrones (Red)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón crea una subred (red pantalla) aislada que expone servicios públicos (ej. Servidor Web) a Internet, protegiendo la red interna (LAN)?",
        opciones: { A: "Firewall.", B: "VPN.", C: "IDS.", D: "DMZ (Zona Desmilitarizada)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es Filtro. (B) es Túnel. (C) es Detector.",
        unidad: 5, orden: 62, subtema: "5.2 Patrones (Red)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón cifra (encripta) la comunicación (creando un túnel) a través de una red insegura (Internet)?",
        opciones: { A: "Firewall.", B: "VPN (Virtual Private Network).", C: "IDS.", D: "DMZ." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Filtro. (C) es Detector. (D) es Subred.",
        unidad: 5, orden: 63, subtema: "5.2 Patrones (Red)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón monitorea (pasivamente) el tráfico en busca de firmas (patrones) de ataque y genera alertas?",
        opciones: { A: "Firewall.", B: "VPN.", C: "IDS (Sistema de Detección de Intrusos).", D: "IPS (Sistema de Prevención de Intrusos)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Filtro. (B) es Túnel. (D) es Activo (bloquea).",
        unidad: 5, orden: 64, subtema: "5.2 Patrones (Red)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (similar al IDS) actúa en línea (inline) y bloquea (activamente) el tráfico malicioso?",
        opciones: { A: "Firewall.", B: "VPN.", C: "IDS.", D: "IPS (Sistema de Prevención de Intrusos)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es Filtro (L3/L4). (B) es Túnel. (C) es Pasivo (alerta).",
        unidad: 5, orden: 65, subtema: "5.2 Patrones (Red)", tituloUnidad: "Patrones para la seguridad"
    },

    // 5.3. Patrones para la seguridad en los servicios Web
    {
        pregunta: "¿Qué patrón centraliza la autenticación (AuthN) y autorización (AuthZ) antes de permitir el acceso a los servicios web (APIs)?",
        opciones: { A: "Gateway de API (API Gateway) / Proxy Inverso (Reverse Proxy).", B: "Firewall (L3/L4).", C: "Balanceador de Carga (Load Balancer).", D: "Servidor de Base de Datos (Database Server)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Red. (C) es Distribución. (D) es Datos.",
        unidad: 5, orden: 66, subtema: "5.3 Patrones (Servicios Web)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "El patrón de Validación de Entradas (Input Validation) previene ataques como:",
        opciones: { A: "DDoS (Denial of Service).", B: "SQL Injection (Inyección SQL) y XSS (Cross-Site Scripting).", C: "Man-in-the-Middle (MITM).", D: "Sniffing (Escucha)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Rate Limiting. (C) y (D) son SSL/TLS (Cifrado).",
        unidad: 5, orden: 67, subtema: "5.3 Patrones (Servicios Web)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón limita el número de peticiones (requests) de una IP o usuario para prevenir DDoS o Brute Force?",
        opciones: { A: "Validación de Entradas (Input Validation).", B: "Limitador de Tasa (Rate Limiter / Throttling).", C: "Autorización (Authorization).", D: "Autenticación (Authentication)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es SQLi/XSS. (C) es Permisos. (D) es Login.",
        unidad: 5, orden: 68, subtema: "5.3 Patrones (Servicios Web)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "El patrón de Contexto de Seguridad (Security Context) propaga la identidad (ej. Token JWT) del usuario a través de los microservicios.",
        opciones: { A: "Verdadero.", B: "Falso, cada microservicio re-autentica al usuario.", C: "Falso, es Autorización.", D: "Falso, es Firewall." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es ineficiente. (C) es Autorización. (D) es Firewall.",
        unidad: 5, orden: 69, subtema: "5.3 Patrones (Servicios Web)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "El patrón HTTPS (SSL/TLS) protege (cifra) los datos en tránsito (in-transit) del servicio web.",
        opciones: { A: "Verdadero.", B: "Falso (protege en reposo).", C: "Falso (es HTTP).", D: "Falso (es FTP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Cifrado de BBDD. (C) es inseguro. (D) es archivos.",
        unidad: 5, orden: 70, subtema: "5.3 Patrones (Servicios Web)", tituloUnidad: "Patrones para la seguridad"
    },

    // 5.4. Patrones para la seguridad en Middleware
    {
        pregunta: "¿Qué es Middleware?",
        opciones: { A: "Es el software (ej. Message Queue, ESB) que conecta (media) aplicaciones distribuidas.", B: "Es el Sistema Operativo (OS).", C: "Es la Red (Network).", D: "Es el Hardware (Servidor)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es OS. (C) es Red. (D) es Hardware.",
        unidad: 5, orden: 71, subtema: "5.4 Patrones (Middleware)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (seguridad) asegura que solo clientes autorizados (ej. App A) puedan enviar (publish) mensajes a una cola (Queue)?",
        opciones: { A: "Control de Acceso (ACLs) (Autenticación/Autorización) del Broker (Middleware).", B: "Firewall (Red).", C: "SSL/TLS (Transporte).", D: "Cifrado (Mensaje)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Red. (C) es Transporte. (D) es Mensaje.",
        unidad: 5, orden: 72, subtema: "5.4 Patrones (Middleware)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (seguridad) asegura que otro cliente (ej. App C) no pueda leer (sniffing) el contenido del mensaje en tránsito?",
        opciones: { A: "Cifrado de Transporte (SSL/TLS) (en la conexión al Broker).", B: "Cifrado de Mensaje (End-to-End) (el payload (cuerpo) del mensaje).", C: "Ambos (A y B).", D: "Firewall." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) protege el canal. (B) protege el dato (incluso *dentro* del Broker). (D) es Red.",
        unidad: 5, orden: 73, subtema: "5.4 Patrones (Middleware)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "¿Qué patrón (seguridad) asegura que un mensaje (ej. transferencia bancaria) solo se procese *una vez*?",
        opciones: { A: "Idempotencia (Idempotent Receiver) (Detector de Duplicados).", B: "Cifrado (Encryption).", C: "Autenticación (Authentication).", D: "Firma (Signature)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Confidencialidad. (C) es Identidad. (D) es Autenticidad.",
        unidad: 5, orden: 74, subtema: "5.4 Patrones (Middleware)", tituloUnidad: "Patrones para la seguridad"
    },
    {
        pregunta: "El patrón de Auditoría y Log (Auditing/Logging) en Middleware registra (logea) quién envió qué mensaje y cuándo (para No Repudio).",
        opciones: { A: "Verdadero.", B: "Falso, no se registra.", C: "Falso, solo registra errores.", D: "Falso, solo registra el costo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 5, orden: 75, subtema: "5.4 Patrones (Middleware)", tituloUnidad: "Patrones para la seguridad"
    }
];