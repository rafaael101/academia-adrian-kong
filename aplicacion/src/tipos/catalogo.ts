/**
 * @file catalogo.ts
 * @description Tipos del catálogo: materias, unidades y temas.
 * @requerimientos RF-05, RC-10 | HU-05
 */
export interface Unidad {
	id: string;
	nombre: string;
	orden: number;
}

export interface Materia {
	id: string;
	nombre: string;
	// null en las optativas.
	semestre: number | null;
	optativa: boolean;
	areaId: string;
	unidades: Unidad[];
	totalTemas: number;
	orden: number;
}

export interface Tema {
	id: string;
	materiaId: string;
	unidadId: string;
	nombre: string;
	orden: number;
	retosDisponibles: { teoria: number; practica: number };
}
