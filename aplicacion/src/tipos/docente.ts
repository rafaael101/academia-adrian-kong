/**
 * @file docente.ts
 * @description Tipos de las pantallas del docente: sus materias con conteos, los retos con su clave y la edición. La
 * edición y sus errores deben coincidir con funciones/src/tipos/reto.ts.
 * @requerimientos RF-18, RF-43, RF-55 | HU-29
 */
import type { Materia } from './catalogo';
import type { Modalidad } from './practica';
import type { Dificultad, EstadoReto, Formato } from './retos';

// Los campos que el docente puede cambiar.
export interface EdicionReto {
	enunciado: string;
	fragmentoCodigo: string | null;
	opciones: string[];
	indiceCorrecto: number;
	argumentacion: string;
	concepto: string;
}

export interface ErrorOpcion {
	tipo: 'vacia' | 'repetida';
	// Índice de la opción anterior que es igual; null si la opción está vacía.
	igualA: number | null;
}

// null en un campo significa que no tiene error.
export interface ErroresEdicion {
	enunciado: 'vacio' | null;
	fragmentoCodigo: 'vacio' | null;
	opciones: (ErrorOpcion | null)[];
	argumentacion: 'vacia' | 'larga' | null;
	concepto: 'vacio' | null;
}

// El reto completo, con la clave. El contexto laboral no se incluye porque Editar reto no lo muestra.
export interface RetoDocente extends EdicionReto {
	id: string;
	materiaId: string;
	unidadId: string;
	temaId: string;
	formato: Formato;
	modalidad: Modalidad;
	dificultad: Dificultad;
	tiempoEstimadoSeg: number;
	estado: EstadoReto;
}

export interface ConteoRetos {
	total: number;
	revisados: number;
	sinRevisar: number;
}

export interface MateriaDocente {
	materia: Materia;
	conteo: ConteoRetos;
}

// Las casillas de "Mostrar retos".
export interface FiltroEstados {
	sinRevisar: boolean;
	revisados: boolean;
}

// Lo que pasa con el botón "Guardar y marcar como revisado".
export type EstadoGuardado = 'editando' | 'guardando' | 'error' | 'guardado';

export interface SolicitudGuardarEdicionReto extends EdicionReto {
	retoId: string;
}
