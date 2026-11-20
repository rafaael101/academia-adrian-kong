/**
 * @file elegirReto.ts
 * @description Elige el siguiente reto de un tema según los que el estudiante ya vio y la dificultad que le toca.
 * @requerimientos RF-07, RF-08 | HU-08
 */
import type { Dificultad, Reto } from '../tipos/reto';

/**
 * Los vistos llevan la hora de su última entrega, en milisegundos. El sorteo regresa un índice menor que la cantidad
 * que recibe. Regresa null si el tema no tiene retos.
 */
export function elegirReto(
	retos: Reto[],
	vistos: Map<string, number>,
	dificultad: Dificultad,
	sortear: (cantidad: number) => number,
): Reto | null {
	if (retos.length === 0) {
		return null;
	}

	const noVistos = retos.filter((reto) => !vistos.has(reto.id));
	for (const dificultadActual of ordenarDificultades(dificultad, sortear)) {
		const candidatos = noVistos.filter((reto) => reto.dificultad === dificultadActual);
		if (candidatos.length > 0) {
			return candidatos[sortear(candidatos.length)];
		}
	}

	// RF-08: Ya se vieron todos, así que se repite el que se entregó hace más tiempo.
	const mismaDificultad = retos.filter((reto) => reto.dificultad === dificultad);
	if (mismaDificultad.length > 0) {
		return buscarMasAntiguo(mismaDificultad, vistos);
	}
	return buscarMasAntiguo(retos, vistos);
}

// Primero la dificultad que toca y después las más cercanas.
function ordenarDificultades(dificultad: Dificultad, sortear: (cantidad: number) => number): Dificultad[] {
	if (dificultad === 'facil') {
		return ['facil', 'media', 'dificil'];
	}
	if (dificultad === 'dificil') {
		return ['dificil', 'media', 'facil'];
	}
	if (sortear(2) === 0) {
		return ['media', 'facil', 'dificil'];
	}
	return ['media', 'dificil', 'facil'];
}

function buscarMasAntiguo(retos: Reto[], vistos: Map<string, number>): Reto {
	let masAntiguo = retos[0];
	let horaMenor = Infinity;
	for (const reto of retos) {
		const hora = vistos.get(reto.id);
		if (hora !== undefined && hora < horaMenor) {
			masAntiguo = reto;
			horaMenor = hora;
		}
	}
	return masAntiguo;
}
