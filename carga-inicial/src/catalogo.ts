/**
 * @file catalogo.ts
 * @description Tipos y lectura del catálogo de las PUAs.
 * @requerimientos RC-10, RC-11 | HU-05, T-03
 */
import { readFileSync } from 'node:fs';

export interface TemaCatalogo {
	id: string;
	nombre: string;
	orden: number;
	textoPua: string;
}

export interface UnidadCatalogo {
	id: string;
	nombre: string;
	orden: number;
	temas: TemaCatalogo[];
}

export interface MateriaCatalogo {
	id: string;
	nombre: string;
	semestre: number | null;
	optativa: boolean;
	areaId: string;
	unidades: UnidadCatalogo[];
}

export interface Catalogo {
	materias: MateriaCatalogo[];
}

export function leerCatalogo(): Catalogo {
	return JSON.parse(readFileSync('datos/catalogo.json', 'utf8'));
}
