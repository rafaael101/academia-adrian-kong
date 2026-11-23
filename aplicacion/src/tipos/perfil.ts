/**
 * @file perfil.ts
 * @description Tipos del perfil inicial del estudiante.
 * @requerimientos RF-04, RF-49 | HU-03
 */
export interface Perfil {
	semestre: number;
	areasInteres: string[];
}

export interface Area {
	id: string;
	nombre: string;
}
