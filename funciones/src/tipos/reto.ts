/**
 * @file reto.ts
 * @description Tipos de los retos, sus entregas y el contrato para pedir el siguiente reto. Los que usa la interfaz deben
 * coincidir con aplicacion/src/tipos/retos.ts.
 * @requerimientos RF-07, RF-08, RF-23 | HU-08, HU-15
 */
import type { Timestamp } from 'firebase-admin/firestore';

export type Formato = 'opcion_multiple' | 'encuentra_error' | 'completa_codigo';

export type Modalidad = 'teoria' | 'practica';

export type Dificultad = 'facil' | 'media' | 'dificil';

export type Modo = 'normal' | 'entrenamiento';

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

// Los campos que se agregan a la parte pública nunca salen del Servidor antes de evaluar la respuesta.
export interface Reto extends RetoPublico {
	id: string;
	temaId: string;
	materiaId: string;
	indiceCorrecto: number;
	argumentacion: string;
	concepto: string;
}

export interface DatosEntrega {
	uid: string;
	retoId: string;
	temaId: string;
	materiaId: string;
	modo: Modo;
	modalidad: Modalidad;
	dificultad: Dificultad;
	tiempoLimiteSeg: number | null;
	horaEntrega: Timestamp;
	venceEn: Timestamp | null;
	intentoRegistrado: boolean;
	// true si el estudiante ya había visto el reto en cualquier modo.
	repetido: boolean;
}

export interface Entrega extends DatosEntrega {
	id: string;
}

// El navegador no envía la configuración: el Servidor la lee de la última práctica.
export type SolicitudPedirSiguienteReto = void;

export interface RespuestaPedirSiguienteReto {
	// null si ningún tema de la práctica tiene retos de la modalidad.
	reto: RetoPublico | null;
	temaNombre: string | null;
	modo: Modo;
	tiempoLimiteSeg: number | null;
}
