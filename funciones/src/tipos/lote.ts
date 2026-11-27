/**
 * @file lote.ts
 * @description Tipos de los lotes de retos generados con el LLM: estado, configuración, topes y personalización.
 * @requerimientos RF-12, RF-13, RF-52, RF-53, RNF-05 | HU-16, HU-17
 */
import type { ResultadoIntento } from './intento';
import type { RetoGenerado } from './llm';

export type EstadoLote = 'pendiente' | 'generando' | 'publicado' | 'parcial' | 'fallido';

// Debe coincidir con el tipo Area de aplicacion/src/tipos/perfil.ts.
export interface Area {
	id: string;
	nombre: string;
}

// El documento config/llm. Si no existe, no se pide ningún lote.
export interface ConfigLlm {
	topeDiarioLotes: number;
	presupuestoMensual: number;
	unidadPresupuesto: string;
}

export interface LotesDia {
	// AAAA-MM-DD en la zona horaria del proyecto.
	dia: string;
	cantidad: number;
}

export type MotivoSinLote = 'sin_configuracion' | 'tope_diario' | 'presupuesto' | 'lote_en_curso';

export interface DatosDecision {
	// null si no existe config/llm.
	configuracion: ConfigLlm | null;
	gastoMes: number;
	lotesDia: LotesDia | null;
	hoy: string;
	// El último lote reservado. Su estado es null si el documento del lote no existe.
	loteEnCurso: { desdeMs: number; estado: EstadoLote | null } | null;
	ahoraMs: number;
}

// Lo que se necesita de un intento para elegir los conceptos con errores.
export interface IntentoConcepto {
	concepto: string;
	resultado: ResultadoIntento;
	creadoEnMs: number;
}

// RNF-05: Solo nombres de áreas y de conceptos; nunca el nombre, el correo ni el uid del estudiante.
export interface Personalizacion {
	areasInteres: string[];
	conceptosConErrores: string[];
}

export interface RetoDescartado {
	motivo: string;
	// El reto con sus 4 opciones finales.
	contenido: RetoGenerado;
}

export interface RetoPreparado extends RetoGenerado {
	enunciadoHash: string;
}
