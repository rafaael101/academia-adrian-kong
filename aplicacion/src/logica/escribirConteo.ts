/**
 * @file escribirConteo.ts
 * @description Escribe una cantidad con su palabra en singular o plural, como "1 tema" o "12 temas".
 * @requerimientos RF-05, RC-10 | HU-05
 */
export function escribirConteo(cantidad: number, singular: string, plural: string): string {
	if (cantidad === 1) {
		return `1 ${singular}`;
	}
	return `${cantidad} ${plural}`;
}
