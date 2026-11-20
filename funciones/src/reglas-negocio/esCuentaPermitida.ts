/**
 * @file esCuentaPermitida.ts
 * @description Revisa que la sesión sea de Google y que su correo institucional esté verificado.
 * @requerimientos RF-01, RNF-02 | HU-01
 */
import { PROVEEDOR_GOOGLE } from '../constantes/reglasJuego';

import { esCorreoInstitucional } from './esCorreoInstitucional';

// RNF-02: El dominio no basta. Con otro método de acceso, o al cambiar el correo de una cuenta, alguien podría usar un
// correo institucional que no es suyo, incluso el de un docente. El correo verificado y la sesión de Google lo impiden.
export function esCuentaPermitida(correo: string, estaVerificado: boolean, proveedor: string): boolean {
	return esCorreoInstitucional(correo) && estaVerificado && proveedor === PROVEEDOR_GOOGLE;
}
