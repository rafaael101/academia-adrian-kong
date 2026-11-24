/**
 * @file esCorreoInstitucional.ts
 * @description Revisa el dominio del correo para responder rápido al volver de Google. El Servidor lo vuelve a validar.
 * @requerimientos RF-01 | HU-01
 */
import { DOMINIO_INSTITUCIONAL } from '../constantes/reglasJuego';

export function esCorreoInstitucional(correo: string): boolean {
	return correo.toLowerCase().endsWith(DOMINIO_INSTITUCIONAL);
}
