import { describe, expect, it } from 'vitest';

import { actualizarJuego } from './actualizarJuego';

describe('actualizarJuego', () => {
	it('con 40 AK Points, un acierto de media deja 60 y el mismo nivel', () => {
		const juego = actualizarJuego({ akPointsTotal: 40, nivel: 1 }, 20);
		expect(juego).toEqual({ usuario: { akPointsTotal: 60, nivel: 1 }, subioNivel: false });
	});

	it('con 230 AK Points, un acierto de media llega a 250 y sube al nivel 3', () => {
		const juego = actualizarJuego({ akPointsTotal: 230, nivel: 2 }, 20);
		expect(juego).toEqual({ usuario: { akPointsTotal: 250, nivel: 3 }, subioNivel: true });
	});

	it('un intento de 0 AK Points no cambia nada', () => {
		const juego = actualizarJuego({ akPointsTotal: 120, nivel: 2 }, 0);
		expect(juego).toEqual({ usuario: { akPointsTotal: 120, nivel: 2 }, subioNivel: false });
	});

	it('si cruza dos niveles de golpe, toma el de la fórmula', () => {
		const juego = actualizarJuego({ akPointsTotal: 240, nivel: 1 }, 10);
		expect(juego).toEqual({ usuario: { akPointsTotal: 250, nivel: 3 }, subioNivel: true });
	});

	it('el nivel nunca baja', () => {
		const juego = actualizarJuego({ akPointsTotal: 40, nivel: 5 }, 10);
		expect(juego).toEqual({ usuario: { akPointsTotal: 50, nivel: 5 }, subioNivel: false });
	});
});
