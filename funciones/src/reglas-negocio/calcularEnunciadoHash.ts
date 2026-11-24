/**
 * @file calcularEnunciadoHash.ts
 * @description Calcula el hash de un enunciado normalizado, para encontrar enunciados repetidos en un tema.
 * @requerimientos RF-13 | HU-08
 */
import { createHash } from 'node:crypto';

import { separarPalabras } from './separarPalabras';

export function calcularEnunciadoHash(enunciado: string): string {
	const normalizado = separarPalabras(enunciado.toLowerCase()).join(' ');
	return createHash('sha256').update(normalizado).digest('hex');
}
