/**
 * @file calcularFaltantes.ts
 * @description Calcula los AK Points que faltan para superar al lugar de arriba o al último del top.
 * @requerimientos RF-27 | HU-25
 */
/** Los puntos de referencia son los del lugar de arriba o, fuera del top, los del último lugar del top. */
export function calcularFaltantes(lugar: number, akPoints: number, puntosReferencia: number): number | null {
	if (lugar === 1) {
		return null;
	}
	// Se suma 1 porque en un empate queda arriba quien llegó antes.
	return puntosReferencia - akPoints + 1;
}
