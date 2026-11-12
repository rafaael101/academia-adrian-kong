/**
 * @file separarPalabras.ts
 * @description Separa un texto en palabras, sin importar cuántos espacios o saltos de línea haya entre ellas.
 * @requerimientos RF-13 | HU-08
 */
export function separarPalabras(texto: string): string[] {
	const enUnaLinea = texto.replaceAll('\n', ' ').replaceAll('\r', ' ').replaceAll('\t', ' ');
	return enUnaLinea.split(' ').filter((palabra) => palabra !== '');
}
