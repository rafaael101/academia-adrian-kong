/**
 * @file intento.ts
 * @description Tipos de los intentos, del progreso por tema y del contrato para enviar una respuesta. Los del contrato
 * deben coincidir con aplicacion/src/tipos/retos.ts.
 * @requerimientos RF-07, RF-09, RF-10, RF-14, RF-15, RF-29 | HU-09, HU-18, HU-19, HU-21
 */
import type { Timestamp } from 'firebase-admin/firestore';
import type { Dificultad, Modalidad, Modo } from './reto';

export type ResultadoIntento = 'acierto' | 'error' | 'tiempo_agotado';

export interface Intento {
	retoId: string;
	temaId: string;
	materiaId: string;
	modo: Modo;
	modalidad: Modalidad;
	dificultad: Dificultad;
	// null si no se envió una opción.
	opcionElegida: number | null;
	resultado: ResultadoIntento;
	tiempoEmpleadoSeg: number;
	akPoints: number;
	concepto: string;
	creadoEn: Timestamp;
}

export interface TemaUsuario {
	materiaId: string;
	dificultadActual: Dificultad;
	bloqueRetos: number;
	bloqueAciertos: number;
	intentosNormal: number;
	aciertosNormal: number;
	akPoints: number;
}

export interface SolicitudEnviarRespuesta {
	opcionElegida: number | null;
}

export interface RespuestaEnviarRespuesta {
	resultado: ResultadoIntento;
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
