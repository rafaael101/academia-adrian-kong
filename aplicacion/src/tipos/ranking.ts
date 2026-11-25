/**
 * @file ranking.ts
 * @description Tipos del ranking semanal y de la participación anónima. Los de los contratos deben coincidir con
 * funciones/src/tipos/ranking.ts.
 * @requerimientos RF-27, RF-31, RNF-08 | HU-25, HU-26
 */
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

export interface Participacion {
	alias: string;
	anonimo: boolean;
}

// Lo que cargan Ranking y el extracto de Inicio.
export interface RankingSemanal {
	posicion: RespuestaConsultarPosicion;
	// Vacío si nadie ha sumado en la semana.
	top: FilaRanking[];
	participacion: Participacion;
}
