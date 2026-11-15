/**
 * @file unirNombres.ts
 * @description Une nombres en una frase: "A", "A y B" o "A, B y C".
 * @requerimientos RF-44 | HU-07
 */
export function unirNombres(nombres: string[]): string {
	if (nombres.length < 2) {
		return nombres.join('');
	}
	const primeros = nombres.slice(0, -1);
	const ultimo = nombres[nombres.length - 1];
	return `${primeros.join(', ')} y ${ultimo}`;
}
