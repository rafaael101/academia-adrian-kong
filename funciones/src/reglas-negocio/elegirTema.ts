/**
 * @file elegirTema.ts
 * @description Ordena los temas de la práctica por turnos: empieza por el que sigue al de la última entrega.
 * @requerimientos RF-08 | HU-08
 */

/** Regresa, en el orden en que se prueban, solo los temas que tienen retos de la modalidad. */
export function elegirTema(temaIds: string[], ultimoTemaId: string | null, temasConRetos: string[]): string[] {
	let inicio = 0;
	if (ultimoTemaId !== null) {
		// Si el tema ya no está en la práctica, indexOf da -1 y se empieza por el primero.
		inicio = temaIds.indexOf(ultimoTemaId) + 1;
	}

	const temasPorTurno = [...temaIds.slice(inicio), ...temaIds.slice(0, inicio)];
	return temasPorTurno.filter((temaId) => temasConRetos.includes(temaId));
}
