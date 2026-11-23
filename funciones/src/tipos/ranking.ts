/**
 * @file ranking.ts
 * @description Tipos del ranking semanal y de la participación anónima. Los de los contratos deben coincidir con
 * aplicacion/src/tipos/ranking.ts.
 * @requerimientos RF-27, RF-31, RNF-08 | HU-25, HU-26
 */
// Datos del usuario que deciden con qué nombre aparece.
export interface UsuarioVisible {
	nombre: string;
	alias: string;
	anonimo: boolean;
}

export interface Participante {
	uid: string;
	akPoints: number;
	// Hora en que llegó a su puntaje, en milisegundos.
	alcanzadoEn: number;
	nombreVisible: string;
	anonimo: boolean;
}

// RNF-08: Lo único que otros estudiantes reciben de un participante.
export interface FilaRanking {
	lugar: number;
	nombre: string;
	akPoints: number;
	anonimo: boolean;
}

export interface RespuestaConsultarPosicion {
	semanaId: string;
	akPointsSemana: number;
	// null si no tiene AK Points en la semana.
	lugar: number | null;
	// null en el primer lugar o sin AK Points en la semana.
	faltan: number | null;
}

export interface SolicitudCambiarAnonimato {
	anonimo: boolean;
}

export interface RespuestaCambiarAnonimato {
	anonimo: boolean;
}
