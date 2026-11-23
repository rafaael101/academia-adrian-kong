/**
 * @file revolverOpciones.ts
 * @description Revuelve las opciones de un reto y recalcula cuál es la correcta, porque el LLM tiende a ponerla siempre
 * en la misma posición.
 * @requerimientos RC-11, RF-13, RF-23 | T-03
 */
import type { RetoGenerado } from '../tipos/llm';

const PREFIJO_LINEA = 'Línea ';

/** El sorteo regresa un índice menor que la cantidad que recibe. */
export function revolverOpciones(reto: RetoGenerado, sortear: (cantidad: number) => number): RetoGenerado {
	const orden = sortearOrden(reto.opciones.length, sortear);

	// Las opciones que señalan una línea se leen mejor en el orden del código.
	const lineas = reto.opciones.map(leerLinea);
	if (!lineas.includes(null)) {
		orden.sort((primera, segunda) => Number(lineas[primera]) - Number(lineas[segunda]));
	}

	return {
		...reto,
		opciones: orden.map((indice) => reto.opciones[indice]),
		indiceCorrecto: orden.indexOf(reto.indiceCorrecto),
	};
}

function sortearOrden(cantidad: number, sortear: (cantidad: number) => number): number[] {
	const restantes: number[] = [];
	for (let i = 0; i < cantidad; i += 1) {
		restantes.push(i);
	}

	const orden: number[] = [];
	while (restantes.length > 0) {
		const posicion = sortear(restantes.length);
		orden.push(restantes[posicion]);
		restantes.splice(posicion, 1);
	}
	return orden;
}

// Regresa null si la opción no empieza con "Línea" y un número.
export function leerLinea(opcion: string): number | null {
	if (!opcion.startsWith(PREFIJO_LINEA)) {
		return null;
	}
	const linea = Number.parseInt(opcion.slice(PREFIJO_LINEA.length), 10);
	if (Number.isNaN(linea)) {
		return null;
	}
	return linea;
}
