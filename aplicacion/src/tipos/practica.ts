/**
 * @file practica.ts
 * @description Tipos de la configuración de una práctica.
 * @requerimientos RF-06, RF-44 | HU-06, HU-07
 */
export type Modalidad = 'teoria' | 'practica';

export type Modo = 'normal' | 'entrenamiento';

export interface SeleccionPractica {
	temaIds: string[];
	modalidad: Modalidad;
	modo: Modo;
}

export interface UltimaPractica extends SeleccionPractica {
	materiaId: string;
}
