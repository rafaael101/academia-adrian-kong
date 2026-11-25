/**
 * @file retos.ts
 * @description Tipos de los retos que recibe el estudiante. Deben coincidir con funciones/src/tipos/reto.ts e intento.ts.
 * @requerimientos RF-08, RF-09, RF-10, RF-23, RNF-03 | HU-08, HU-09, HU-15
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

export type ResultadoIntento = 'acierto' | 'error' | 'tiempo_agotado';

export interface RespuestaPedirSiguienteReto {
	// null si ningún tema de la práctica tiene retos de la modalidad.
	reto: RetoPublico | null;
	temaNombre: string | null;
	modo: Modo;
	tiempoLimiteSeg: number | null;
}

export interface SolicitudEnviarRespuesta {
	opcionElegida: number | null;
}

export interface RespuestaEnviarRespuesta {
	resultado: ResultadoIntento;
	// null si no se envió una opción.
	opcionElegida: number | null;
	indiceCorrecto: number;
	argumentacion: string;
	concepto: string;
	tiempoEmpleadoSeg: number;
	akPoints: number;
	akPointsTotal: number;
	nivel: number;
	subioNivel: boolean;
	rachaAciertos: number;
	repetido: boolean;
}

// Estados de la pantalla del reto.
export type EstadoPractica =
	'cargando' | 'error' | 'vacio' | 'sin_practica' | 'pregunta' | 'enviando' | 'error_envio' | 'resultado';
