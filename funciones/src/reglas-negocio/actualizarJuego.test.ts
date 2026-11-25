import { describe, expect, it } from 'vitest';

import { actualizarJuego } from './actualizarJuego';

import type { UsuarioJuego } from '../tipos/juego';

const AHORA = Date.parse('2026-11-24T10:00:00-08:00');

function crearUsuario(akPointsTotal: number, nivel: number): UsuarioJuego {
	return { akPointsTotal, nivel, rachaDiaria: 2, ultimoDiaRespondido: '2026-11-23', rachaAciertos: 1 };
}

describe('actualizarJuego', () => {
	it('con 40 AK Points, un acierto de media deja 60 y sube las dos rachas', () => {
		const juego = actualizarJuego(crearUsuario(40, 1), 20, 'acierto', AHORA);
		expect(juego).toEqual({
			usuario: {
				akPointsTotal: 60,
				nivel: 1,
				rachaDiaria: 3,
				ultimoDiaRespondido: '2026-11-24',
				rachaAciertos: 2,
			},
			subioNivel: false,
		});
	});

	it('con 230 AK Points, un acierto de media llega a 250 y sube al nivel 3', () => {
		const juego = actualizarJuego(crearUsuario(230, 2), 20, 'acierto', AHORA);
		expect(juego.usuario.akPointsTotal).toBe(250);
		expect(juego.usuario.nivel).toBe(3);
		expect(juego.subioNivel).toBe(true);
	});

	it('un error no cambia los AK Points ni el nivel, sube la racha diaria y reinicia la de aciertos', () => {
		const juego = actualizarJuego(crearUsuario(120, 2), 0, 'error', AHORA);
		expect(juego.usuario).toEqual({
			akPointsTotal: 120,
			nivel: 2,
			rachaDiaria: 3,
			ultimoDiaRespondido: '2026-11-24',
			rachaAciertos: 0,
		});
	});

	it('un tiempo agotado solo reinicia la racha de aciertos', () => {
		const juego = actualizarJuego(crearUsuario(120, 2), 0, 'tiempo_agotado', AHORA);
		expect(juego).toEqual({ usuario: { ...crearUsuario(120, 2), rachaAciertos: 0 }, subioNivel: false });
	});

	it('un acierto de 0 AK Points, como el de un reto repetido, sube las rachas', () => {
		const juego = actualizarJuego(crearUsuario(120, 2), 0, 'acierto', AHORA);
		expect(juego.usuario.akPointsTotal).toBe(120);
		expect(juego.usuario.rachaDiaria).toBe(3);
		expect(juego.usuario.rachaAciertos).toBe(2);
	});

	it('si cruza dos niveles de golpe, toma el de la fórmula', () => {
		const juego = actualizarJuego(crearUsuario(240, 1), 10, 'acierto', AHORA);
		expect(juego.usuario.nivel).toBe(3);
		expect(juego.subioNivel).toBe(true);
	});

	it('el nivel nunca baja', () => {
		const juego = actualizarJuego(crearUsuario(40, 5), 10, 'acierto', AHORA);
		expect(juego.usuario.nivel).toBe(5);
		expect(juego.subioNivel).toBe(false);
	});
});
