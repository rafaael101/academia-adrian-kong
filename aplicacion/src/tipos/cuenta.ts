/**
 * @file cuenta.ts
 * @description Tipos de la sesión y de la verificación de la cuenta. Deben coincidir con funciones/src/tipos/cuenta.ts.
 * @requerimientos RF-02 | HU-01, HU-02
 */
export type Rol = 'estudiante' | 'docente';

export interface RespuestaVerificarCuenta {
	sesionExpirada: boolean;
	rol: Rol | null;
	tienePerfil: boolean;
}

export interface UsuarioSesion {
	nombre: string;
	correo: string;
}

export type EstadoCuenta =
	| 'verificando'
	| 'sin_sesion'
	| 'ventana_abierta'
	| 'inicio_cancelado'
	| 'cuenta_rechazada'
	| 'no_verificada'
	| 'estudiante_sin_perfil'
	| 'estudiante_con_perfil'
	| 'docente';
