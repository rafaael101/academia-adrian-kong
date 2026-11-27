/**
 * @file instrucciones.ts
 * @description Textos de las instrucciones que recibe el LLM para generar y verificar retos.
 * @requerimientos RC-03, RF-12, RF-13, RF-23, RI-02 | HU-16, T-02, T-03
 */
import { INCORRECTAS_GENERADAS } from '../constantes/llm';

import type { SolicitudLote, SolicitudVerificacion } from '../tipos/llm';
import type { Dificultad, Modalidad } from '../tipos/reto';

const NOMBRE_MODALIDAD: Record<Modalidad, string> = {
	teoria: 'Teoría: conceptos y definiciones',
	practica: 'Práctica: código y casos',
};

const NOMBRE_DIFICULTAD: Record<Dificultad, string> = { facil: 'fácil', media: 'media', dificil: 'difícil' };

const PRACTICA_GENERAL =
	'Práctica: usa "encuentra_error" o "completa_codigo" solo si el tema trata directamente de escribir o leer código, consultas, comandos o archivos de configuración; si el tema es de conceptos, procesos, gestión o diseño, usa "opcion_multiple" con un caso breve, aunque se pudiera simular con código.';

const PRACTICA_SIN_CODIGO =
	'Práctica: siempre "opcion_multiple" con un caso breve en el que se aplique el concepto, sin fragmento de código.';

export function escribirInstruccionesLote(solicitud: SolicitudLote): string {
	return `Eres docente de la carrera de Ingeniería en Software y Tecnologías Emergentes de la UABC. Escribes retos cortos de opción para que los estudiantes refuercen un tema de su materia. Responde solo con la herramienta publicar_retos.

Materia: ${solicitud.materia} (${nombrarSemestre(solicitud.semestre)}) · Unidad: ${solicitud.unidad} · Tema: ${solicitud.tema}
Contenido del tema en el programa de la materia: ${solicitud.textoPua}
Modalidad: ${NOMBRE_MODALIDAD[solicitud.modalidad]}
Dificultad: ${NOMBRE_DIFICULTAD[solicitud.dificultad]}
Escribe ${solicitud.cantidad} retos distintos.
Enunciados que ya existen en este tema y modalidad (no los repitas ni hagas variaciones mínimas): ${listarEnunciados(solicitud.enunciadosExistentes)}${escribirPersonalizacion(solicitud)}

Reglas:
1. Todo en español. El código, en el lenguaje propio del tema.
2. Cada reto evalúa un concepto distinto del tema.
3. Formato:
   - Teoría: siempre "opcion_multiple" sobre conceptos y definiciones, sin fragmento de código.
   - ${escribirPractica(solicitud)}
   - "encuentra_error": un fragmento con un solo error; cada opción indica una línea y un problema ("Línea 4: …").
   - "completa_codigo": un fragmento con un solo hueco marcado con _____; las opciones son el código que va en el hueco.
   - Fragmento de máximo 15 líneas, sin comentarios que revelen la respuesta. No numeres las líneas del fragmento.
4. Dificultad: fácil, reconocer o recordar un concepto o una instrucción; media, aplicarlo en una situación concreta; difícil, analizar un caso con varios elementos o distinguir entre opciones muy parecidas.
5. Una opción correcta (opcionCorrecta) y exactamente ${INCORRECTAS_GENERADAS} incorrectas (opcionesIncorrectas), todas plausibles y distintas entre sí. No uses "todas las anteriores", "ninguna de las anteriores" ni combinaciones de opciones. Todas tienen longitud y nivel de detalle parecidos, y al menos una incorrecta es igual de larga o más que la correcta. La correcta no lleva matices, justificaciones ni condiciones que las incorrectas no tengan.
6. Argumentación: por qué la opción correcta lo es. Máximo 80 palabras. No menciones las opciones incorrectas, porque solo se muestran algunas, ni letras o posiciones de las opciones.
7. Concepto: el nombre corto (de 2 a 6 palabras) del concepto que evalúa el reto.
8. Tiempo estimado: los segundos que toma leer y resolver el reto, entre 30 y 300.
9. El enunciado se entiende por sí solo.`;
}

export function escribirInstruccionesVerificacion(solicitud: SolicitudVerificacion): string {
	return `Resuelve cada uno de estos retos de la materia ${solicitud.materia}, tema ${solicitud.tema}. Elige una sola opción por reto (0 a 3). Responde solo con la herramienta responder.`;
}

function escribirPractica(solicitud: SolicitudLote): string {
	if (solicitud.esSinCodigo) {
		return PRACTICA_SIN_CODIGO;
	}
	if (solicitud.tipoCodigo === null) {
		return PRACTICA_GENERAL;
	}
	return `${PRACTICA_GENERAL} Los fragmentos de "encuentra_error" y "completa_codigo" son ${solicitud.tipoCodigo}.`;
}

// RF-12: Cada línea solo va si su lista tiene datos. El banco base manda las dos vacías, así que sus instrucciones no
// cambian.
function escribirPersonalizacion(solicitud: SolicitudLote): string {
	let texto = '';
	if (solicitud.conceptosConErrores.length > 0) {
		const conceptos = solicitud.conceptosConErrores.join(', ');
		texto += `\nDa prioridad a estos conceptos, en los que el estudiante ha fallado: ${conceptos}.`;
	}
	if (solicitud.areasInteres.length > 0) {
		const areas = solicitud.areasInteres.join(', ');
		texto += `\nCuando el tema lo permita, ambienta los casos en estas áreas de interés: ${areas}.`;
	}
	return texto;
}

function nombrarSemestre(semestre: number | null): string {
	if (semestre === null) {
		return 'optativa';
	}
	return `${semestre}.º semestre`;
}

function listarEnunciados(enunciados: string[]): string {
	if (enunciados.length === 0) {
		return 'ninguno';
	}
	let lista = '';
	for (const enunciado of enunciados) {
		lista += `\n- ${enunciado}`;
	}
	return lista;
}
