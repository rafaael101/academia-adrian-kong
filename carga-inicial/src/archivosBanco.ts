/**
 * @file archivosBanco.ts
 * @description Lee y escribe los archivos del banco base: los retos de cada materia y los descartados.
 * @requerimientos RC-11, RF-13 | T-03
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';

import type { RetoGenerado } from '../../funciones/src/tipos/llm';
import type { Dificultad, Modalidad } from '../../funciones/src/tipos/reto';

export const CARPETA_BANCO = 'datos/banco-base';
const ARCHIVO_DESCARTADOS = 'datos/banco-base-descartados.json';

export interface RetoBanco extends RetoGenerado {
	temaId: string;
	modalidad: Modalidad;
	dificultad: Dificultad;
	contextoLaboral: null;
	estado: 'sin_revisar';
}

export interface RetoDescartado {
	temaId: string;
	modalidad: Modalidad;
	dificultad: Dificultad;
	motivo: string;
	reto: RetoGenerado;
}

export function leerRetos(materiaId: string): RetoBanco[] {
	return leerLista(`${CARPETA_BANCO}/${materiaId}.json`);
}

export function guardarRetos(materiaId: string, retos: RetoBanco[]): void {
	mkdirSync(CARPETA_BANCO, { recursive: true });
	guardarLista(`${CARPETA_BANCO}/${materiaId}.json`, retos);
}

export function leerDescartados(): RetoDescartado[] {
	return leerLista(ARCHIVO_DESCARTADOS);
}

export function guardarDescartados(descartados: RetoDescartado[]): void {
	guardarLista(ARCHIVO_DESCARTADOS, descartados);
}

function leerLista(ruta: string): never[] {
	if (!existsSync(ruta)) {
		return [];
	}
	return JSON.parse(readFileSync(ruta, 'utf8'));
}

// Primero a un archivo temporal: si se corta la luz a medias, el archivo anterior queda completo.
function guardarLista(ruta: string, lista: unknown[]): void {
	const rutaTemporal = `${ruta}.tmp`;
	writeFileSync(rutaTemporal, `${JSON.stringify(lista, null, '\t')}\n`);
	renameSync(rutaTemporal, ruta);
}
