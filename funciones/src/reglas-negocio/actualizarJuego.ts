/**
 * @file actualizarJuego.ts
 * @description Calcula los datos de juego de un estudiante después de un intento en modo normal.
 * @requerimientos RF-14, RF-15 | HU-18, HU-19
 */
import { calcularNivel } from './calcularNivel';

import type { JuegoActualizado, UsuarioJuego } from '../tipos/juego';

export function actualizarJuego(usuario: UsuarioJuego, akPoints: number): JuegoActualizado {
	const akPointsTotal = usuario.akPointsTotal + akPoints;
	// RF-15: El nivel nunca baja.
	const nivel = Math.max(usuario.nivel, calcularNivel(akPointsTotal));

	return { usuario: { akPointsTotal, nivel }, subioNivel: nivel > usuario.nivel };
}
