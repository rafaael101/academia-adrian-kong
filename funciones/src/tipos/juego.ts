/**
 * @file juego.ts
 * @description Tipos de los datos de juego del estudiante.
 * @requerimientos RF-14, RF-15, RF-28, RF-29 | HU-18, HU-19, HU-21
 */

export interface RachaDiaria {
	rachaDiaria: number;
	// Día como AAAA-MM-DD, o null si todavía no responde ningún reto.
	ultimoDiaRespondido: string | null;
}

// Campos de juego que se guardan en el documento del usuario.
export interface UsuarioJuego extends RachaDiaria {
	akPointsTotal: number;
	nivel: number;
	rachaAciertos: number;
}

export interface JuegoActualizado {
	usuario: UsuarioJuego;
	subioNivel: boolean;
}
