/**
 * @file esCorreoInstitucional.ts
 * @description Revisa si un correo pertenece al dominio institucional.
 * @requerimientos RF-01 | HU-01
 */
import { DOMINIO_INSTITUCIONAL } from '../constantes/reglasJuego';

export function esCorreoInstitucional(correo: string): boolean {
	return correo.toLowerCase().endsWith(DOMINIO_INSTITUCIONAL);
}
