/**
 * @file progreso.ts
 * @description Progreso del estudiante por tema y lo que se calcula con él para mostrar.
 * @requerimientos RF-17 | HU-23
 */
import type { Dificultad } from './retos';

// Un tema con práctica en modo normal.
export interface TemaUsuario {
	temaId: string;
	materiaId: string;
	dificultadActual: Dificultad;
	intentosNormal: number;
	aciertosNormal: number;
	akPoints: number;
}

export interface DescripcionTema {
	dificultad: Dificultad;
	// null con menos de 5 intentos.
	porcentaje: number | null;
	// Retos que faltan para ver el porcentaje.
	faltan: number;
	retos: number;
}

// Suma de una materia o de un área.
export interface ResumenProgreso {
	akPoints: number;
	temasDificil: number;
	totalTemas: number;
	temasPracticados: number;
	intentos: number;
	// null con menos de 5 intentos.
	porcentaje: number | null;
}
