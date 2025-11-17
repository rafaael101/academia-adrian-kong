// ID del curso
export const ID_APLICACIONES_INNOVADORAS = "desarrollo-aplicaciones-innovadoras";

// Array de preguntas
export const preguntasAplicacionesInnovadoras = [
    // --- UNIDAD 1: Inteligencia Artificial ---

    // 1.1 Machine Learning
    {
        pregunta: "¿Qué es Machine Learning (ML) (Aprendizaje Automático)?",
        opciones: { A: "Un programa que sigue instrucciones explícitas (programación tradicional).", B: "Un subcampo de la IA que permite a las máquinas aprender de los datos (experiencia) *sin* ser programadas explícitamente.", C: "Un hardware (tipo de CPU) diseñado para IA.", D: "Una base de datos (SQL) que almacena conocimiento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Programación Tradicional. (C) es Hardware (ej. TPU/GPU). (D) es Base de Datos.",
        unidad: 1, orden: 1, subtema: "1.1 Machine Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Cuál es la diferencia *clave* entre ML y Programación Tradicional?",
        opciones: { A: "Tradicional: (Datos + Programa) -> Resultado. ML: (Datos + Resultados) -> Programa (Modelo).", B: "Tradicional: (Datos + Resultados) -> Programa. ML: (Datos + Programa) -> Resultado.", C: "No hay diferencia.", D: "Tradicional (Python); ML (Java)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es falso.",
        unidad: 1, orden: 2, subtema: "1.1 Machine Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué es un Modelo (Model) en el contexto de ML?",
        opciones: { A: "Es la base de datos (Datos).", B: "Es el algoritmo (ej. Regresión Lineal).", C: "Es el resultado (artefacto) del entrenamiento; es el programa (con pesos ajustados) que aprendió de los datos.", D: "Es la computadora (Hardware)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Datos. (B) es el algoritmo (antes de entrenar). (D) es Hardware.",
        unidad: 1, orden: 3, subtema: "1.1 Machine Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué es la Inferencia (Inference) en ML?",
        opciones: { A: "Es el proceso de entrenar el modelo (Training).", B: "Es el proceso de usar el modelo ya entrenado para hacer predicciones sobre datos nuevos.", C: "Es el proceso de limpiar los datos (Preprocesamiento).", D: "Es el proceso de evaluar (Testing)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Training. (C) es Preprocesamiento. (D) es Testing.",
        unidad: 1, orden: 4, subtema: "1.1 Machine Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "La meta del ML es la Generalización (Generalization), que significa:",
        opciones: { A: "Que el modelo memorice (overfitting) los datos de entrenamiento.", B: "Que el modelo funcione bien (prediga) con datos nuevos (que *no* vio en el entrenamiento).", C: "Que el modelo falle (underfitting) con los datos de entrenamiento.", D: "Que el modelo sea simple." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es Sobreajuste (Overfitting). (C) es Subajuste (Underfitting). (D) es simplicidad, no generalización.",
        unidad: 1, orden: 5, subtema: "1.1 Machine Learning", tituloUnidad: "Inteligencia Artificial"
    },

    // 1.2 Algoritmos de aprendizaje
    {
        pregunta: "¿Qué es el Aprendizaje Supervisado (Supervised Learning)?",
        opciones: { A: "Un algoritmo que aprende de datos *etiquetados* (labeled data) (ej. foto + etiqueta: perro).", B: "Un algoritmo que aprende de datos *no etiquetados* (unlabeled data).", C: "Un algoritmo que aprende por prueba y error (recompensas/castigos).", D: "Un algoritmo que no aprende (programación tradicional)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es No Supervisado. (C) es Por Refuerzo. (D) es Tradicional.",
        unidad: 1, orden: 6, subtema: "1.2 Algoritmos de aprendizaje", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué es el Aprendizaje No Supervisado (Unsupervised Learning)?",
        opciones: { A: "Un algoritmo que aprende de datos *etiquetados*.", B: "Un algoritmo que aprende (encuentra patrones) de datos *no etiquetados*.", C: "Un algoritmo que aprende por prueba y error (recompensas).", D: "Un algoritmo que no aprende." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Supervisado. (C) es Por Refuerzo. (D) es Tradicional.",
        unidad: 1, orden: 7, subtema: "1.2 Algoritmos de aprendizaje", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué es el Aprendizaje por Refuerzo (Reinforcement Learning)?",
        opciones: { A: "Un algoritmo que aprende de datos *etiquetados*.", B: "Un algoritmo que aprende de datos *no etiquetados*.", C: "Un algoritmo (agente) que aprende (toma acciones) por prueba y error (maximizando una recompensa).", D: "Un algoritmo que no aprende." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Supervisado. (B) es No Supervisado. (D) es Tradicional.",
        unidad: 1, orden: 8, subtema: "1.2 Algoritmos de aprendizaje", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "Un Filtro de Spam (detectar Spam/No Spam) es un ejemplo de:",
        opciones: { A: "Clasificación (Supervisado).", B: "Agrupamiento (Clustering) (No Supervisado).", C: "Regresión (Supervisado).", D: "Refuerzo (Reinforcement)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es No Supervisado. (C) es Supervisado (pero predice números, no categorías). (D) es Refuerzo.",
        unidad: 1, orden: 9, subtema: "1.2 Algoritmos de aprendizaje", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "Agrupar clientes (por comportamiento) (sin saber los grupos de antemano) es un ejemplo de:",
        opciones: { A: "Clasificación (Supervisado).", B: "Agrupamiento (Clustering) (No Supervisado).", C: "Regresión (Supervisado).", D: "Refuerzo (Reinforcement)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Supervisado. (C) es Supervisado. (D) es Refuerzo.",
        unidad: 1, orden: 10, subtema: "1.2 Algoritmos de aprendizaje", tituloUnidad: "Inteligencia Artificial"
    },

    // 1.3 Técnicas de preprocesamiento de datos (audio, imágenes y texto)
    {
        pregunta: "¿Qué es el Preprocesamiento de Datos?",
        opciones: { A: "Es el proceso de entrenar el modelo.", B: "Es el proceso de limpiar, transformar y preparar los datos crudos (raw data) *antes* de entrenar.", C: "Es el proceso de probar el modelo.", D: "Es el proceso de desplegar (deploy) el modelo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Training. (C) es Testing. (D) es Deployment.",
        unidad: 1, orden: 11, subtema: "1.3 Técnicas de preprocesamiento", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "(Preprocesamiento de Texto) ¿Qué es la Tokenización (Tokenization)?",
        opciones: { A: "Es convertir todo a minúsculas (Lowercase).", B: "Es dividir una oración (string) en palabras (tokens) (ej. lista de palabras).", C: "Es quitar palabras comunes (Stopwords).", D: "Es convertir palabras en números (Vectorización)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Lowercase. (C) es Stopword Removal. (D) es Vectorización.",
        unidad: 1, orden: 12, subtema: "1.3 Técnicas de preprocesamiento", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "(Preprocesamiento de Texto) ¿Qué es TF-IDF (Term Frequency-Inverse Document Frequency)?",
        opciones: { A: "Es una técnica de Vectorización (convertir texto a números) que da más peso a palabras que son raras (importantes).", B: "Es una técnica de Vectorización que solo cuenta frecuencias (Bag of Words).", C: "Es una técnica de limpieza (Tokenización).", D: "Es un modelo de Deep Learning (Transformer)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Bag of Words. (C) es Tokenización. (D) es Transformer.",
        unidad: 1, orden: 13, subtema: "1.3 Técnicas de preprocesamiento", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "(Preprocesamiento de Imágenes) ¿Qué es Normalización (Normalization) de píxeles?",
        opciones: { A: "Es cambiar el tamaño (Resize) (ej. 256x256).", B: "Es convertir a escala de grises (Grayscale).", C: "Es cambiar el rango de valores de píxeles (ej. [0, 255] -> [0, 1]).", D: "Es rotar (Rotate) la imagen (Augmentation)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Resize. (B) es Grayscale. (D) es Data Augmentation.",
        unidad: 1, orden: 14, subtema: "1.3 Técnicas de preprocesamiento", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "(Preprocesamiento de Audio) ¿Qué técnica (feature extraction) es fundamental para reconocimiento de voz?",
        opciones: { A: "MFCC (Mel-Frequency Cepstral Coefficients).", B: "TF-IDF (Texto).", C: "Bag of Words (Texto).", D: "Pixel Intensity (Imágenes)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Texto. (C) es Texto. (D) es Imágenes.",
        unidad: 1, orden: 15, subtema: "1.3 Técnicas de preprocesamiento", tituloUnidad: "Inteligencia Artificial"
    },

    // 1.4 Deep Learning
    {
        pregunta: "¿Qué es Deep Learning (Aprendizaje Profundo)?",
        opciones: { A: "Es un subcampo de Machine Learning que usa Redes Neuronales Artificiales (ANN) con múltiples capas (profundas).", B: "Es todo el Machine Learning.", C: "Es Aprendizaje Supervisado (solamente).", D: "Es Aprendizaje No Supervisado (solamente)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (ML es más amplio). (C) es falso (DL puede ser Supervisado, No Supervisado o Refuerzo). (D) es falso.",
        unidad: 1, orden: 16, subtema: "1.4 Deep Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Cuál es la diferencia *clave* entre ML Tradicional y Deep Learning?",
        opciones: { A: "ML requiere Extracción Manual de Características (Feature Engineering); DL aprende las características (features) automáticamente (en las capas).", B: "ML aprende features; DL requiere Extracción Manual.", C: "No hay diferencia.", D: "ML es lento; DL es rápido." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es falso (DL es más lento de entrenar).",
        unidad: 1, orden: 17, subtema: "1.4 Deep Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué es una Red Neuronal Convolucional (Convolutional Neural Network - CNN)?",
        opciones: { A: "Una arquitectura de Deep Learning especializada en datos secuenciales (ej. Texto, Tiempo) (RNN/Transformer).", B: "Una arquitectura de Deep Learning especializada en datos espaciales (ej. Imágenes, Visión Computacional).", C: "Una arquitectura simple (Perceptrón).", D: "Un algoritmo de ML Tradicional (SVM)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es RNN/Transformer. (C) es Perceptrón. (D) es SVM.",
        unidad: 1, orden: 18, subtema: "1.4 Deep Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué es una Red Neuronal Recurrente (Recurrent Neural Network - RNN)?",
        opciones: { A: "Una arquitectura de Deep Learning especializada en datos secuenciales (ej. Texto, Series de Tiempo) (tiene memoria).", B: "Una arquitectura de Deep Learning especializada en Imágenes (Visión Computacional) (CNN).", C: "Una arquitectura simple (Perceptrón).", D: "Un algoritmo de ML Tradicional (SVM)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es CNN. (C) es Perceptrón. (D) es SVM.",
        unidad: 1, orden: 19, subtema: "1.4 Deep Learning", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "El Transformer (ej. BERT, GPT) es una arquitectura (moderna) de Deep Learning que revolucionó el...",
        opciones: { A: "Procesamiento de Lenguaje Natural (NLP).", B: "Procesamiento de Imágenes (CV).", C: "Aprendizaje por Refuerzo (RL).", D: "Aprendizaje No Supervisado (Clustering)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es CNN. (C) es RL. (D) es Clustering.",
        unidad: 1, orden: 20, subtema: "1.4 Deep Learning", tituloUnidad: "Inteligencia Artificial"
    },

    // 1.5 Plataformas de aprendizaje automático
    {
        pregunta: "¿Qué es una Plataforma de Aprendizaje Automático (ML Platform)?",
        opciones: { A: "Es el algoritmo (ej. Regresión Lineal).", B: "Es el lenguaje (ej. Python).", C: "Es un software (Framework o Librería) que provee herramientas (APIs) para construir y entrenar modelos (ej. TensorFlow, PyTorch).", D: "Es el hardware (GPU/TPU)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es algoritmo. (B) es lenguaje. (D) es hardware.",
        unidad: 1, orden: 21, subtema: "1.5 Plataformas de aprendizaje automático", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué plataforma (framework) de Deep Learning es desarrollada por Google?",
        opciones: { A: "TensorFlow (y Keras).", B: "PyTorch.", C: "Scikit-learn.", D: "Apache Spark." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Facebook/Meta. (C) es ML Tradicional. (D) es Big Data.",
        unidad: 1, orden: 22, subtema: "1.5 Plataformas de aprendizaje automático", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué plataforma (framework) de Deep Learning es desarrollada por Facebook/Meta?",
        opciones: { A: "TensorFlow (y Keras).", B: "PyTorch.", C: "Scikit-learn.", D: "Apache Spark." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Google. (C) es ML Tradicional. (D) es Big Data.",
        unidad: 1, orden: 23, subtema: "1.5 Plataformas de aprendizaje automático", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué plataforma (librería) de Python es la estándar para ML Tradicional (NO Deep Learning) (ej. SVM, Random Forest)?",
        opciones: { A: "TensorFlow.", B: "PyTorch.", C: "Scikit-learn.", D: "Pandas." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es DL. (B) es DL. (D) es Manipulación de Datos (Preprocesamiento).",
        unidad: 1, orden: 24, subtema: "1.5 Plataformas de aprendizaje automático", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "¿Qué es una Plataforma de MLOps (ej. AWS SageMaker, Azure ML, Kubeflow)?",
        opciones: { A: "Es una librería (TensorFlow).", B: "Es una plataforma (Nube) integrada que gestiona *todo* el ciclo de vida (DevOps) de ML (Datos -> Entrenamiento -> Despliegue).", C: "Es una librería (Scikit-learn).", D: "Es una librería (Pandas)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Framework. (C) es Framework. (D) es Librería.",
        unidad: 1, orden: 25, subtema: "1.5 Plataformas de aprendizaje automático", tituloUnidad: "Inteligencia Artificial"
    },

    // 1.6 Aplicaciones innovadoras
    {
        pregunta: "La Visión Computacional (Computer Vision - CV) (ej. reconocimiento facial, coches autónomos) es una aplicación de:",
        opciones: { A: "Deep Learning (CNNs).", B: "ML Tradicional (SVM).", C: "Programación Lógica (Prolog).", D: "Bases de Datos (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ML Tradicional (obsoleto para CV). (C) es Lógico. (D) es BBDD.",
        unidad: 1, orden: 26, subtema: "1.6 Aplicaciones innovadoras", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "El Procesamiento de Lenguaje Natural (NLP) (ej. Traducción, Chatbots) es una aplicación de:",
        opciones: { A: "Deep Learning (RNNs, Transformers).", B: "ML Tradicional (TF-IDF).", C: "Programación Lógica (Prolog).", D: "Bases de Datos (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ML Tradicional. (C) es Lógico. (D) es BBDD.",
        unidad: 1, orden: 27, subtema: "1.6 Aplicaciones innovadoras", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "Los Sistemas de Recomendación (ej. Netflix, Amazon, Spotify) son una aplicación de:",
        opciones: { A: "Machine Learning (Supervisado y No Supervisado).", B: "Programación Lógica (Prolog).", C: "Programación Imperativa (C).", D: "Bases de Datos (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Lógico. (C) es Imperativo. (D) es BBDD (almacena, no recomienda).",
        unidad: 1, orden: 28, subtema: "1.6 Aplicaciones innovadoras", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "La IA Generativa (Generative AI) (ej. DALL-E, Stable Diffusion, ChatGPT) es una aplicación de:",
        opciones: { A: "Deep Learning (GANs, Transformers).", B: "ML Tradicional (Regresión Lineal).", C: "Programación Lógica (Prolog).", D: "Bases de Datos (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ML Tradicional. (C) es Lógico. (D) es BBDD.",
        unidad: 1, orden: 29, subtema: "1.6 Aplicaciones innovadoras", tituloUnidad: "Inteligencia Artificial"
    },
    {
        pregunta: "Los Modelos de Lenguaje Grandes (Large Language Models - LLMs) (ej. GPT-4) son aplicaciones de:",
        opciones: { A: "Deep Learning (Arquitectura Transformer).", B: "ML Tradicional (SVM).", C: "Programación Lógica (Prolog).", D: "Bases de Datos (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ML Tradicional. (C) es Lógico. (D) es BBDD.",
        unidad: 1, orden: 30, subtema: "1.6 Aplicaciones innovadoras", tituloUnidad: "Inteligencia Artificial"
    },
    // --- UNIDAD 2: Realidad Híbrida ---

    // 2.1 Realidad aumentada
    {
        pregunta: "¿Qué es la Realidad Aumentada (Augmented Reality - AR)?",
        opciones: { A: "Es una inmersión total en un mundo virtual (reemplaza la realidad) (VR).", B: "Es superponer información digital (objetos virtuales) sobre el mundo real (lo complementa).", C: "Es solo grabar el mundo real (Video).", D: "Es solo crear un modelo 3D (Modelado)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Realidad Virtual (VR). (C) es Video. (D) es Modelado 3D.",
        unidad: 2, orden: 31, subtema: "2.1 Realidad aumentada", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "El juego Pokémon GO (ver Pokémon en la calle) es un ejemplo de:",
        opciones: { A: "Realidad Aumentada (AR).", B: "Realidad Virtual (VR).", C: "Realidad Mixta (MR).", D: "Realidad Asistida." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Oculus (inmersivo). (C) es HoloLens (interactivo). (D) es Google Glass.",
        unidad: 2, orden: 32, subtema: "2.1 Realidad aumentada", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "La AR basada en Marcadores (Marker-based AR) (ej. un código QR)...",
        opciones: { A: "Necesita reconocer una imagen específica (marcador) para activar el objeto 3D.", B: "No necesita marcadores (reconoce superficies) (Markerless).", C: "Necesita GPS (Location-based).", D: "Es Realidad Virtual (VR)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Markerless (SLAM). (C) es Location-based. (D) es VR.",
        unidad: 2, orden: 33, subtema: "2.1 Realidad aumentada", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "La AR sin Marcadores (Markerless AR) (ej. filtros de Instagram, IKEA Place) usa técnicas como:",
        opciones: { A: "SLAM (Localización y Mapeo Simultáneo) (para reconocer superficies y anclar objetos).", B: "QR (para reconocer códigos).", C: "GPS (para ubicar el pin).", D: "NFC (para pagos)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Marker-based. (C) es Location-based. (D) es NFC.",
        unidad: 2, orden: 34, subtema: "2.1 Realidad aumentada", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "¿Qué hardware (dispositivo) es el más común para AR (actualmente)?",
        opciones: { A: "El Casco (Headset) de VR (ej. Oculus Quest).", B: "El Smartphone (teléfono móvil) (usando la cámara y la pantalla).", C: "Las Gafas (Smart Glasses) (ej. HoloLens).", D: "El Computador (PC)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es VR. (C) es AR/MR (pero no común). (D) es PC.",
        unidad: 2, orden: 35, subtema: "2.1 Realidad aumentada", tituloUnidad: "Realidad Híbrida"
    },

    // 2.2 Realidad mixta
    {
        pregunta: "¿Qué es la Realidad Mixta (Mixed Reality - MR)?",
        opciones: { A: "Es superponer imágenes (sin interacción) (AR).", B: "Es reemplazar la realidad (VR).", C: "Es fusionar (mezclar) el mundo real y el virtual para crear nuevos entornos donde los objetos físicos y digitales coexisten e interactúan.", D: "Es solo grabar video." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es AR. (B) es VR. (D) es Video.",
        unidad: 2, orden: 36, subtema: "2.2 Realidad mixta", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "¿Cuál es la diferencia *clave* entre AR (Aumentada) y MR (Mixta)?",
        opciones: { A: "No hay diferencia, son lo mismo.", B: "La AR (ej. Pokémon GO) superpone (no interactúa); la MR (ej. HoloLens) ancla (anchors) hologramas al mundo real y permite interactuar con ellos.", C: "La AR es interactiva; la MR no.", D: "La AR usa gafas; la MR usa teléfono." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es al revés (generalmente).",
        unidad: 2, orden: 37, subtema: "2.2 Realidad mixta", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "El Continuo de Virtualidad (Virtuality Continuum) de Milgram clasifica la Realidad Híbrida (Hybrid Reality) como:",
        opciones: { A: "Solo Realidad Aumentada (AR).", B: "Solo Realidad Virtual (VR).", C: "*Todo* el espectro *entre* el Mundo Real (izquierda) y el Mundo Virtual (derecha) (incluyendo AR y MR).", D: "Solo Mundo Real." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es incompleto. (B) es incompleto. (D) es falso.",
        unidad: 2, orden: 38, subtema: "2.2 Realidad mixta", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "¿Qué hardware (dispositivo) es el ejemplo *clave* de Realidad Mixta (MR)?",
        opciones: { A: "Microsoft HoloLens.", B: "Oculus Quest (VR).", C: "Google Cardboard (VR).", D: "Un teléfono (AR)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es VR. (C) es VR. (D) es AR.",
        unidad: 2, orden: 39, subtema: "2.2 Realidad mixta", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "La Realidad Mixta (MR) requiere un mapeo espacial (Spatial Mapping) (entender el entorno 3D) mucho más avanzado que la AR (teléfono).",
        opciones: { A: "Verdadero.", B: "Falso, es más simple.", C: "Falso, no requiere mapeo.", D: "Falso, AR es más avanzado." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 2, orden: 40, subtema: "2.2 Realidad mixta", tituloUnidad: "Realidad Híbrida"
    },

    // 2.3 Aplicaciones innovadoras
    {
        pregunta: "(Aplicación) IKEA Place (ver muebles en tu casa *antes* de comprarlos) es una aplicación innovadora de:",
        opciones: { A: "Realidad Aumentada (AR) (Markerless).", B: "Realidad Virtual (VR).", C: "Inteligencia Artificial (IA) (solo).", D: "Internet de las Cosas (IoT)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es inmersivo. (C) es lógica (AR *usa* IA). (D) es IoT.",
        unidad: 2, orden: 41, subtema: "2.3 Aplicaciones innovadoras", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "(Aplicación) Simuladores de Vuelo (Flight Simulators) o Entrenamiento Quirúrgico (Médico) (inmersivo) son aplicaciones de:",
        opciones: { A: "Realidad Aumentada (AR).", B: "Realidad Virtual (VR).", C: "Realidad Mixta (MR).", D: "Inteligencia Artificial (IA)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es superponer. (C) es hologramas. (D) es lógica.",
        unidad: 2, orden: 42, subtema: "2.3 Aplicaciones innovadoras", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "(Aplicación) Un ingeniero que ve (superpuesto) el manual o datos (telemetría) sobre una máquina real (usando gafas) es aplicación de:",
        opciones: { A: "Realidad Aumentada (AR) o Mixta (MR) (Industrial).", B: "Realidad Virtual (VR).", C: "Internet de las Cosas (IoT) (solo).", D: "Inteligencia Artificial (IA) (solo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es inmersivo. (C) es IoT (la fuente de datos). (D) es lógica.",
        unidad: 2, orden: 43, subtema: "2.3 Aplicaciones innovadoras", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "(Aplicación) Google Maps Live View (ver flechas de navegación superpuestas en la cámara del mundo real) es aplicación de:",
        opciones: { A: "Realidad Aumentada (AR) (Location-based).", B: "Realidad Virtual (VR).", C: "Realidad Mixta (MR).", D: "Inteligencia Artificial (IA) (solo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es inmersivo. (C) es HoloLens. (D) es lógica.",
        unidad: 2, orden: 44, subtema: "2.3 Aplicaciones innovadoras", tituloUnidad: "Realidad Híbrida"
    },
    {
        pregunta: "(Aplicación) Juegos Inmersivos (ej. Beat Saber, Half-Life: Alyx) (donde *no* ves el mundo real) son aplicaciones de:",
        opciones: { A: "Realidad Aumentada (AR).", B: "Realidad Virtual (VR).", C: "Realidad Mixta (MR).", D: "Inteligencia Artificial (IA)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Pokémon GO. (C) es HoloLens. (D) es lógica.",
        unidad: 2, orden: 45, subtema: "2.3 Aplicaciones innovadoras", tituloUnidad: "Realidad Híbrida"
    },
    // --- UNIDAD 3: Internet de las Cosas ---

    // 3.1 Sistemas embebidos
    {
        pregunta: "¿Qué es un Sistema Embebido (Embedded System)?",
        opciones: { A: "Es un software (aplicación) que se descarga de internet (ej. app móvil).", B: "Es un sistema operativo (ej. Windows, Linux) para PCs.", C: "Es un sistema de cómputo (hardware + software) dedicado a una función específica *dentro* de un sistema más grande.", D: "Es una página web (Sitio Web)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. el cerebro (microcontrolador) de un microondas, un coche o un reloj). (A) es app. (B) es SO. (D) es Web.",
        unidad: 3, orden: 46, subtema: "3.1 Sistemas embebidos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "¿Cuál es la diferencia *clave* entre un Microprocesador (MPU) (ej. Intel Core i9) y un Microcontrolador (MCU) (ej. Arduino)?",
        opciones: { A: "El MPU es lento; el MCU es rápido.", B: "El MPU es solo la CPU (necesita RAM/ROM externa); el MCU es un sistema completo en *un solo chip* (CPU+RAM+ROM).", C: "El MPU es barato; el MCU es caro.", D: "No hay diferencia, son lo mismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es al revés. (C) es al revés. (D) es falso.",
        unidad: 3, orden: 47, subtema: "3.1 Sistemas embebidos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "Plataformas como Arduino (MCU) y Raspberry Pi (SBC)...",
        opciones: { A: "Son Sistemas Embebidos (o herramientas para prototiparlos).", B: "Son Sistemas Operativos (Windows).", C: "Son Lenguajes de Programación (Python).", D: "Son Bases de Datos (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es SO (RPi *corre* un SO). (C) es Lenguaje (Arduino *usa* C++, RPi *usa* Python). (D) es BBDD.",
        unidad: 3, orden: 48, subtema: "3.1 Sistemas embebidos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "¿Cuál es la restricción (constraint) *principal* en el diseño de Sistemas Embebidos?",
        opciones: { A: "El Costo, Consumo de Energía (Batería) y Tamaño (Físico).", B: "La Velocidad (Rendimiento) (siempre deben ser más rápidos que una PC).", C: "La Conectividad (siempre deben tener WiFi).", D: "La Interfaz Gráfica (UI) (siempre deben tener pantalla)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (suelen ser menos rápidos). (C) es falso (muchos no tienen). (D) es falso (muchos no tienen).",
        unidad: 3, orden: 49, subtema: "3.1 Sistemas embebidos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "¿Qué es RTOS (Real-Time Operating System)?",
        opciones: { A: "Es un SO (ej. Windows) para PCs.", B: "Es un SO (ej. FreeRTOS) para Sistemas Embebidos que garantiza la respuesta (ejecución) en tiempos (deadlines) estrictos.", C: "Es un SO (ej. Android) para Móviles.", D: "Es un SO (ej. iOS) para Móviles." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es SO de Escritorio. (C) y (D) son SO Móviles (no tiempo real estricto).",
        unidad: 3, orden: 50, subtema: "3.1 Sistemas embebidos", tituloUnidad: "Internet de las Cosas"
    },

    // 3.2 Interconexión de dispositivos
    {
        pregunta: "¿Qué es el Internet de las Cosas (Internet of Things - IoT)?",
        opciones: { A: "Es conectar personas (Redes Sociales).", B: "Es conectar computadoras (Internet Tradicional).", C: "Es conectar objetos físicos (ej. sensores, electrodomésticos) a Internet para recopilar y enviar datos.", D: "Es conectar bases de datos (SQL)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Redes Sociales. (B) es Internet. (D) es BBDD.",
        unidad: 3, orden: 51, subtema: "3.2 Interconexión de dispositivos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "¿Cuál es el protocolo de red (L7) ligero (lightweight) *preferido* para IoT (interconexión) (basado en Publicar/Suscribir)?",
        opciones: { A: "HTTP (Hypertext Transfer Protocol) (Pesado).", B: "FTP (File Transfer Protocol) (Pesado).", C: "MQTT (Message Queuing Telemetry Transport).", D: "SMTP (Simple Mail Transfer Protocol) (Correo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son pesados (Tradicionales). (D) es Email.",
        unidad: 3, orden: 52, subtema: "3.2 Interconexión de dispositivos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "¿Cuál es el protocolo de red (L2/L3) inalámbrico de baja potencia y corto alcance *más común* para IoT (ej. domótica)?",
        opciones: { A: "WiFi (IEEE 802.11) (Alto Consumo).", B: "Ethernet (Cableado).", C: "Zigbee / Z-Wave (Bajo Consumo, Malla).", D: "5G (Celular, Alto Consumo, Largo Alcance)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (D) son alto consumo. (B) es cableado.",
        unidad: 3, orden: 53, subtema: "3.2 Interconexión de dispositivos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "¿Qué es LPWAN (Low-Power Wide-Area Network)?",
        opciones: { A: "Son redes (ej. LoRaWAN, Sigfox) diseñadas para IoT que ofrecen largo alcance (km) y bajo consumo (batería de años).", B: "Son redes (ej. WiFi) diseñadas para corto alcance y alto consumo.", C: "Son redes (ej. Ethernet) cableadas.", D: "Son redes (ej. 5G) diseñadas para alto consumo y alta velocidad." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es WiFi. (C) es Ethernet. (D) es 5G.",
        unidad: 3, orden: 54, subtema: "3.2 Interconexión de dispositivos", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "¿Qué es un Gateway (Puerta de Enlace) de IoT?",
        opciones: { A: "Es el sensor (dispositivo final).", B: "Es la nube (Cloud).", C: "Es el dispositivo (hardware) que conecta la red local (ej. Zigbee, LoRaWAN) con Internet (la Nube).", D: "Es el protocolo (MQTT)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Sensor. (B) es Nube. (D) es Protocolo.",
        unidad: 3, orden: 55, subtema: "3.2 Interconexión de dispositivos", tituloUnidad: "Internet de las Cosas"
    },

    // 3.3 Aplicaciones innovadoras
    {
        pregunta: "(Aplicación) Un Termostato Inteligente (Smart Thermostat) (ej. Nest) que aprende tus rutinas y controla la calefacción es:",
        opciones: { A: "IoT (Hogar Inteligente / Smart Home).", B: "Realidad Virtual (VR).", C: "Realidad Aumentada (AR).", D: "Chatbot (NLP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es VR. (C) es AR. (D) es NLP.",
        unidad: 3, orden: 56, subtema: "3.3 Aplicaciones innovadoras", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "(Aplicación) Un Reloj Inteligente (Smartwatch) (ej. Apple Watch) que mide tu ritmo cardíaco (sensor) y lo envía a tu teléfono (gateway) es:",
        opciones: { A: "IoT (Wearables).", B: "Realidad Virtual (VR).", C: "Realidad Aumentada (AR).", D: "Chatbot (NLP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es VR. (C) es AR. (D) es NLP.",
        unidad: 3, orden: 57, subtema: "3.3 Aplicaciones innovadoras", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "(Aplicación) La Agricultura Inteligente (Smart Agriculture) (usar sensores de humedad/GPS en tractores) es:",
        opciones: { A: "IoT (Industrial - IIoT).", B: "Realidad Virtual (VR).", C: "Realidad Aumentada (AR).", D: "Chatbot (NLP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es VR. (C) es AR. (D) es NLP.",
        unidad: 3, orden: 58, subtema: "3.3 Aplicaciones innovadoras", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "(Aplicación) La Logística Inteligente (Smart Logistics) (rastrear paquetes (assets) globalmente usando sensores GPS/LPWAN) es:",
        opciones: { A: "IoT (Industrial - IIoT).", B: "Realidad Virtual (VR).", C: "Realidad Aumentada (AR).", D: "Chatbot (NLP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es VR. (C) es AR. (D) es NLP.",
        unidad: 3, orden: 59, subtema: "3.3 Aplicaciones innovadoras", tituloUnidad: "Internet de las Cosas"
    },
    {
        pregunta: "(Aplicación) Un Coche Conectado (Connected Car) que reporta fallos (diagnósticos) al fabricante (telemetría) es:",
        opciones: { A: "IoT (Industrial - IIoT).", B: "Realidad Virtual (VR).", C: "Realidad Aumentada (AR).", D: "Chatbot (NLP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es VR. (C) es AR. (D) es NLP.",
        unidad: 3, orden: 60, subtema: "3.3 Aplicaciones innovadoras", tituloUnidad: "Internet de las Cosas"
    },
    // --- UNIDAD 4: Desarrollo del Proyecto ---

    // 4.1 Planteamiento del proyecto
    {
        pregunta: "¿Qué es un MVP (Producto Mínimo Viable)?",
        opciones: { A: "Es el Producto Final (versión 1.0) con todas las características.", B: "Es la versión más simple del producto (con el mínimo de características) usada para validar (aprender) del mercado.", C: "Es un Plan de Negocios (documento).", D: "Es un Prototipo (maqueta) que no funciona." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es lo opuesto (es Máximo, no Mínimo). (C) es un documento. (D) es prototipo (el MVP *sí* funciona, aunque sea mínimamente).",
        unidad: 4, orden: 61, subtema: "4.1 Planteamiento del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es un Lienzo de Modelo de Negocio (Business Model Canvas)?",
        opciones: { A: "Es una herramienta (plantilla) visual (de 1 página) para describir y analizar un modelo de negocio.", B: "Es el Plan de Proyecto (Gantt) (Tradicional).", C: "Es el código fuente (Software).", D: "Es el Análisis de Mercado (Investigación)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es cronograma. (C) es implementación. (D) es investigación (un input para (A)).",
        unidad: 4, orden: 62, subtema: "4.1 Planteamiento del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es el Lean Canvas (Lienzo Lean)?",
        opciones: { A: "Es lo mismo que el Business Model Canvas (BMC).", B: "Es una adaptación del BMC enfocada en Startups (alta incertidumbre) (se enfoca en Problema, Solución, Métricas).", C: "Es un modelo para empresas grandes (Corporaciones).", D: "Es un modelo de Cascada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es BMC. (D) es falso.",
        unidad: 4, orden: 63, subtema: "4.1 Planteamiento del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es la Propuesta de Valor (Value Proposition)?",
        opciones: { A: "Es el precio ($) del producto.", B: "Es la ganancia (ROI) del proyecto.", C: "Es la promesa (beneficio) que resuelve el problema del cliente (el por qué te compran).", D: "Es el costo (CapEx) del proyecto." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Precio. (B) es ROI. (D) es Costo.",
        unidad: 4, orden: 64, subtema: "4.1 Planteamiento del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "El planteamiento (planning) de un proyecto innovador (Startup) se enfoca en...",
        opciones: { A: "Redactar un Plan de Negocio (de 100 páginas) (Tradicional).", B: "Validar Hipótesis (assumptions) (ej. Problema-Solución) rápidamente (Lean Startup).", C: "Contratar muchos empleados.", D: "Conseguir mucho dinero (VC)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Tradicional (obsoleto para startups). (C) y (D) son consecuencias, no el planteamiento.",
        unidad: 4, orden: 65, subtema: "4.1 Planteamiento del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },

    // 4.2 Diseño del proyecto
    {
        pregunta: "¿Qué es el Diseño UX (User Experience - Experiencia de Usuario)?",
        opciones: { A: "Es cómo se ve (visual, colores, tipografía) (UI).", B: "Es cómo funciona (lógica, código) (Backend).", C: "Es cómo se siente (la interacción, flujo, facilidad de uso) (UX).", D: "Es cómo se vende (Marketing)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es UI. (B) es Backend. (D) es Marketing.",
        unidad: 4, orden: 66, subtema: "4.2 Diseño del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es el Diseño UI (User Interface - Interfaz de Usuario)?",
        opciones: { A: "Es cómo se ve (visual, colores, tipografía) (UI).", B: "Es cómo funciona (lógica, código) (Backend).", C: "Es cómo se siente (la interacción, flujo) (UX).", D: "Es cómo se vende (Marketing)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Backend. (C) es UX. (D) es Marketing.",
        unidad: 4, orden: 67, subtema: "4.2 Diseño del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es un Wireframe (Estructura de Alambre)?",
        opciones: { A: "Es el diseño de alta fidelidad (Hi-Fi) (con colores y fuentes).", B: "Es el diseño de baja fidelidad (Lo-Fi) (en blanco y negro, cajas) (enfocado en la estructura).", C: "Es el código (HTML/CSS).", D: "Es la base de datos (SQL)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Mockup/Prototype. (C) es Implementación. (D) es Datos.",
        unidad: 4, orden: 68, subtema: "4.2 Diseño del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es un Prototipo Cliqueable (Clickable Prototype)?",
        opciones: { A: "Es el diseño (Hi-Fi) (ej. en Figma, Sketch) que simula la navegación (flujo) sin código (backend).", B: "Es el diseño (Lo-Fi) (Wireframe).", C: "Es el producto final (Software).", D: "Es el Plan de Negocio." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Wireframe. (C) es Software. (D) es Plan.",
        unidad: 4, orden: 69, subtema: "4.2 Diseño del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "El Diseño Centrado en el Usuario (User-Centered Design - UCD) es...",
        opciones: { A: "Un proceso de diseño iterativo que involucra al usuario en todas las fases (investigación, diseño, prueba).", B: "Un proceso de diseño lineal (Cascada) (el usuario opina *solo al final*).", C: "Un proceso sin diseño (solo código).", D: "Un proceso sin usuario (solo opinión del programador)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Tradicional. (C) y (D) son mala práctica.",
        unidad: 4, orden: 70, subtema: "4.2 Diseño del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },

    // 4.3 Desarrollo de proyecto
    {
        pregunta: "¿Qué metodología (SDLC) es la preferida para el desarrollo de proyectos innovadores (alta incertidumbre)?",
        opciones: { A: "Metodologías Ágiles (Agile) (ej. Scrum, Kanban).", B: "Metodologías Tradicionales (ej. Cascada, Modelo en V).", C: "Metodologías Mixtas (Wagile).", D: "Ninguna." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es rígida (no acepta cambios). (C) es híbrida. (D) es falso.",
        unidad: 4, orden: 71, subtema: "4.3 Desarrollo de proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es un Sprint (en Scrum)?",
        opciones: { A: "Es el proyecto completo (ej. 6 meses).", B: "Es un ciclo de trabajo corto (ej. 1-4 semanas) (Time-box) para entregar un incremento (software funcionando).", C: "Es la reunión diaria (Daily Scrum).", D: "Es el Producto Mínimo Viable (MVP)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Proyecto. (C) es Daily. (D) es MVP (que puede tardar varios Sprints).",
        unidad: 4, orden: 72, subtema: "4.3 Desarrollo de proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es el Ciclo Construir-Medir-Aprender (Build-Measure-Learn Loop)?",
        opciones: { A: "Es el núcleo de la metodología Lean Startup (propuesta por Eric Ries).", B: "Es el núcleo de Cascada (Waterfall).", C: "Es el núcleo de PMBOK.", D: "Es el núcleo de ISO 9001." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Tradicional. (C) es Gestión. (D) es Calidad.",
        unidad: 4, orden: 73, subtema: "4.3 Desarrollo de proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "En Lean Startup, Construir (Build) se refiere a construir...",
        opciones: { A: "El Producto Final (completo).", B: "El MVP (lo mínimo para probar la hipótesis).", C: "El Plan de Negocio (documento).", D: "El Equipo (personas)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Cascada. (C) es Plan. (D) es Gestión.",
        unidad: 4, orden: 74, subtema: "4.3 Desarrollo de proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "En Lean Startup, Medir (Measure) se refiere a medir...",
        opciones: { A: "La opinión del programador.", B: "Las métricas (KPIs) (ej. Tasa de Conversión) del MVP (datos reales).", C: "Las líneas de código (LOC).", D: "El costo (dinero)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es subjetivo. (C) es métrica de vanidad. (D) es costo.",
        unidad: 4, orden: 75, subtema: "4.3 Desarrollo de proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },

    // 4.4 Presentación del proyecto
    {
        pregunta: "¿Qué es un Pitch (Presentación de Proyecto)?",
        opciones: { A: "Es una presentación (discurso) corta y persuasiva de una idea de negocio.", B: "Es un informe técnico (largo) (Reporte).", C: "Es un manual de usuario.", D: "Es un contrato (Legal)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Reporte. (C) es Manual. (D) es Contrato.",
        unidad: 4, orden: 76, subtema: "4.4 Presentación del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Cuál es la audiencia *principal* de un Pitch de Startup?",
        opciones: { A: "Los Inversionistas (Angels, VCs).", B: "Los Clientes (Usuarios).", C: "Los Competidores.", D: "A y B son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es Pitch de Inversión. (B) es Pitch de Ventas. (C) es falso.",
        unidad: 4, orden: 77, subtema: "4.4 Presentación del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "Un Pitch Deck (Presentación) efectivo debe contar una historia (Storytelling) y enfocarse en:",
        opciones: { A: "El Problema, la Solución, el Mercado y el Equipo.", B: "Solo el Problema.", C: "Solo la Solución.", D: "Solo el Equipo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incompletos.",
        unidad: 4, orden: 78, subtema: "4.4 Presentación del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Qué es la Tracción (Traction) en una Presentación?",
        opciones: { A: "Es la idea (Hipótesis).", B: "Es la evidencia (prueba) cuantitativa de que el mercado quiere el producto (ej. N° de usuarios, Ventas, Tasa de Crecimiento).", C: "Es el dinero (Inversión).", D: "Es el diseño (Prototipo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Hipótesis. (C) es Inversión. (D) es Prototipo.",
        unidad: 4, orden: 79, subtema: "4.4 Presentación del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    },
    {
        pregunta: "¿Cuál es el objetivo de la Demo (Demostración) *durante* la presentación?",
        opciones: { A: "Es mostrar (Show) que la solución (MVP) funciona y entrega el valor (Solución al Problema).", B: "Es mostrar el código (Técnico).", C: "Es mostrar el presupuesto (Costos).", D: "Es mostrar el cronograma (Tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es irrelevante (para el pitch). (C) y (D) son otros slides.",
        unidad: 4, orden: 80, subtema: "4.4 Presentación del proyecto", tituloUnidad: "Desarrollo del Proyecto"
    }
];