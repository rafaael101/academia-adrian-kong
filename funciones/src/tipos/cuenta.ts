/**
 * @file cuenta.ts
 * @description Tipos de la verificación de la cuenta. Deben coincidir con aplicacion/src/tipos/cuenta.ts.
 * @requerimientos RF-02 | HU-01
 */
export type Rol = 'estudiante' | 'docente';

export interface RespuestaVerificarCuenta {
	sesionExpirada: boolean;
	rol: Rol | null;
	tienePerfil: boolean;
}
