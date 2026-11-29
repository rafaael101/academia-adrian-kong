El proyecto Academia Adrian Kong tiene como objetivo motivar a los estudiantes de ISyTE de 3° a 8° semestre a hacer un esfuerzo mayor al mínimo durante la carrera. Para lograrlo, desarrollamos una plataforma web gamificada donde los estudiantes practican los temas de sus materias con retos cortos, sin miedo a equivocarse y viendo su progreso.
Descripción del sistema
Academia Adrian Kong es una plataforma web para computadora:
Acceso: Los estudiantes y docentes inician sesión con su cuenta institucional @uabc.edu.mx.
Práctica: El estudiante elige los temas de una materia, la modalidad (teoría o práctica) y el modo (normal o entrenamiento), y resuelve retos de máximo 5 minutos en tres formatos: opción múltiple, encontrar el error y completar código.
Retos con IA: Los retos se generan con inteligencia artificial a partir de las PUAs oficiales de la carrera. Ya hay un banco de retos de todas las materias de la carrera, y cuando a un estudiante se le acaban los retos que no ha visto, el sistema genera nuevos retos personalizados.
Retroalimentación: Después de cada reto, el estudiante ve la respuesta correcta, su explicación y el concepto a reforzar.
Gamificación: El estudiante gana AK Points, sube de nivel, mantiene rachas, ve su progreso por tema, materia y área, y participa en un ranking semanal, con la opción de hacerlo de forma anónima.
Docentes: Consultan los retos de sus materias, los revisan y los corrigen.
El sistema está desarrollado con React y TypeScript y usa Firebase (Authentication, Firestore, Cloud Functions y Hosting). Para generar los retos usa la API de Claude.
