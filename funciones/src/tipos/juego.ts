/**
 * @file juego.ts
 * @description Tipos de los datos de juego del estudiante.
 * @requerimientos RF-14, RF-15 | HU-18, HU-19
 */

// Campos de juego que se guardan en el documento del usuario.
export interface UsuarioJuego {
	akPointsTotal: number;
	nivel: number;
}

export interface JuegoActualizado {
	usuario: UsuarioJuego;
	subioNivel: boolean;
}
