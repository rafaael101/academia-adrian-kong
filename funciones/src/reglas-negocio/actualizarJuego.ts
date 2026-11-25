/**
 * @file actualizarJuego.ts
 * @description Calcula los datos de juego de un estudiante después de un intento en modo normal.
 * @requerimientos RF-14, RF-15, RF-28, RF-29 | HU-18, HU-19, HU-21
 */
import { calcularDia } from './calcularDia';
import { calcularNivel } from './calcularNivel';
import { calcularRachaAciertos } from './calcularRachaAciertos';
import { calcularRachaDiaria } from './calcularRachaDiaria';

import type { ResultadoIntento } from '../tipos/intento';
import type { JuegoActualizado, UsuarioJuego } from '../tipos/juego';

export function actualizarJuego(
	usuario: UsuarioJuego,
	akPoints: number,
	resultado: ResultadoIntento,
	milisegundos: number,
): JuegoActualizado {
	const akPointsTotal = usuario.akPointsTotal + akPoints;
	// RF-15: El nivel nunca baja.
	const nivel = Math.max(usuario.nivel, calcularNivel(akPointsTotal));

	const { rachaDiaria, ultimoDiaRespondido } = usuario;
	const racha = calcularRachaDiaria({ rachaDiaria, ultimoDiaRespondido }, resultado, calcularDia(milisegundos));
	const rachaAciertos = calcularRachaAciertos(usuario.rachaAciertos, resultado);

	return {
		usuario: {
			akPointsTotal,
			nivel,
			rachaDiaria: racha.rachaDiaria,
			ultimoDiaRespondido: racha.ultimoDiaRespondido,
			rachaAciertos,
		},
		subioNivel: nivel > usuario.nivel,
	};
}
