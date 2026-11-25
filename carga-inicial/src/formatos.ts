/**
 * @file formatos.ts
 * @description Lee qué materias no usan código en la práctica y de qué tipo son los fragmentos de algunas otras.
 * @requerimientos RC-11, RF-23 | T-03
 */
import { readFileSync } from 'node:fs';

export interface FormatosMateria {
	sinCodigo: string[];
	// Por ID de materia. Las que no están aquí siguen la regla general: el LLM decide por tema.
	tipoDeCodigo: Record<string, string>;
}

export function leerFormatos(): FormatosMateria {
	return JSON.parse(readFileSync('datos/formatos-por-materia.json', 'utf8'));
}

export function buscarTipoCodigo(formatos: FormatosMateria, materiaId: string): string | null {
	if (!(materiaId in formatos.tipoDeCodigo)) {
		return null;
	}
	return formatos.tipoDeCodigo[materiaId];
}
