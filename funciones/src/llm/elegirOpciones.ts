/**
 * @file elegirOpciones.ts
 * @description Elige las opciones incorrectas que se muestran, entre las que escribió el LLM, para que la longitud no
 * delate a la correcta.
 * @requerimientos RF-13, RF-23 | T-03
 */
import { OPCIONES_POR_RETO } from '../constantes/reglasJuego';

import type { RetoGenerado, RetoPropuesto } from '../tipos/llm';

/** Regresa el reto con la correcta en la posición 0; después se revuelven las opciones. */
export function elegirOpciones(propuesto: RetoPropuesto): RetoGenerado {
	const largoCorrecta = propuesto.opcionCorrecta.length;
	const restantes = [...propuesto.opcionesIncorrectas];
	const elegidas: string[] = [];

	// Si hay una incorrecta igual de larga o más, va siempre: así la correcta no es la única más larga.
	const larga = buscarLargaCercana(restantes, largoCorrecta);
	if (larga !== null) {
		elegidas.push(larga);
		restantes.splice(restantes.indexOf(larga), 1);
	}

	// Las demás, de la más parecida a la menos parecida en longitud. Con empate se queda el orden del LLM.
	restantes.sort(
		(primera, segunda) => medirDistancia(primera, largoCorrecta) - medirDistancia(segunda, largoCorrecta),
	);
	const faltantes = OPCIONES_POR_RETO - 1 - elegidas.length;
	elegidas.push(...restantes.slice(0, faltantes));

	return {
		formato: propuesto.formato,
		enunciado: propuesto.enunciado,
		fragmentoCodigo: propuesto.fragmentoCodigo,
		opciones: [propuesto.opcionCorrecta, ...elegidas],
		indiceCorrecto: 0,
		argumentacion: propuesto.argumentacion,
		concepto: propuesto.concepto,
		tiempoEstimadoSeg: propuesto.tiempoEstimadoSeg,
	};
}

// La más corta de las que miden lo mismo que la correcta o más; null si no hay ninguna.
function buscarLargaCercana(incorrectas: string[], largoCorrecta: number): string | null {
	let cercana: string | null = null;
	for (const opcion of incorrectas) {
		if (opcion.length < largoCorrecta) {
			continue;
		}
		if (cercana === null || opcion.length < cercana.length) {
			cercana = opcion;
		}
	}
	return cercana;
}

function medirDistancia(opcion: string, largoCorrecta: number): number {
	return Math.abs(opcion.length - largoCorrecta);
}
