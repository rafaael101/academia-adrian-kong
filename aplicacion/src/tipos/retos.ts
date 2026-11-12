/**
 * @file retos.ts
 * @description Tipos de los retos que recibe el estudiante. Deben coincidir con funciones/src/tipos/reto.ts.
 * @requerimientos RF-08, RF-23, RNF-03 | HU-08, HU-15
 */
import type { Modalidad, Modo } from './practica';

export type Formato = 'opcion_multiple' | 'encuentra_error' | 'completa_codigo';

export type Dificultad = 'facil' | 'media' | 'dificil';

export type EstadoReto = 'sin_revisar' | 'revisado';

export interface RetoPublico {
	enunciado: string;
	fragmentoCodigo: string | null;
	opciones: string[];
	formato: Formato;
	modalidad: Modalidad;
	dificultad: Dificultad;
	tiempoEstimadoSeg: number;
	estado: EstadoReto;
}

export interface RespuestaPedirSiguienteReto {
	// null si ningún tema de la práctica tiene retos de la modalidad.
	reto: RetoPublico | null;
	temaNombre: string | null;
	modo: Modo;
	tiempoLimiteSeg: number | null;
}
