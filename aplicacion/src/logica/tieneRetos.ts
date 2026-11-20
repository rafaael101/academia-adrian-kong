/**
 * @file tieneRetos.ts
 * @description Indica si un tema tiene retos en al menos una modalidad.
 * @requerimientos RF-05 | HU-05
 */
import type { Tema } from '../tipos/catalogo';

export function tieneRetos(tema: Tema): boolean {
	return tema.retosDisponibles.teoria > 0 || tema.retosDisponibles.practica > 0;
}
