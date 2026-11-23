/**
 * @file juego.ts
 * @description Datos de juego del estudiante y lo que se calcula con ellos para mostrar.
 * @requerimientos RF-14, RF-15, RF-28, RF-29 | HU-18, HU-19, HU-21
 */
export interface DatosJuego {
	akPointsTotal: number;
	nivel: number;
	// Racha guardada: solo se muestra después de compararla con el día de hoy.
	rachaDiaria: number;
	ultimoDiaRespondido: string | null;
	rachaAciertos: number;
}

export type EstadoRacha = 'jugo_hoy' | 'falta_hoy' | 'sin_racha';

export interface RachaMostrada {
	dias: number;
	estado: EstadoRacha;
}

// Lo que cargan la barra, Inicio y Progreso.
export interface JuegoEstudiante extends DatosJuego {
	racha: RachaMostrada;
}

export interface AvanceNivel {
	umbralActual: number;
	umbralSiguiente: number;
	faltan: number;
	// Avance dentro del nivel, de 0 a 100.
	porcentaje: number;
}
