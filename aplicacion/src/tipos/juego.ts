/**
 * @file juego.ts
 * @description Datos de juego del estudiante y lo que se calcula con ellos para mostrar.
 * @requerimientos RF-14, RF-15 | HU-18, HU-19
 */
export interface DatosJuego {
	akPointsTotal: number;
	nivel: number;
}

export interface AvanceNivel {
	umbralActual: number;
	umbralSiguiente: number;
	faltan: number;
	// Avance dentro del nivel, de 0 a 100.
	porcentaje: number;
}
