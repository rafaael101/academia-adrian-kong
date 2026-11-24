import { describe, expect, it } from 'vitest';

import { actualizarTemaUsuario } from './actualizarTemaUsuario';

import type { TemaUsuario } from '../tipos/intento';

function crearTema(bloqueRetos: number, bloqueAciertos: number): TemaUsuario {
	return {
		materiaId: 'materia',
		dificultadActual: 'media',
		bloqueRetos,
		bloqueAciertos,
		intentosNormal: 10,
		aciertosNormal: 6,
		akPoints: 120,
	};
}

describe('actualizarTemaUsuario', () => {
	it('el primer intento crea el tema en dificultad media', () => {
		expect(actualizarTemaUsuario(null, 'materia', 'acierto', 20, 'normal')).toEqual({
			materiaId: 'materia',
			dificultadActual: 'media',
			bloqueRetos: 1,
			bloqueAciertos: 1,
			intentosNormal: 1,
			aciertosNormal: 1,
			akPoints: 20,
		});
	});

	it('un acierto suma al bloque, al total y a los AK Points', () => {
		expect(actualizarTemaUsuario(crearTema(1, 1), 'materia', 'acierto', 20, 'normal')).toEqual({
			materiaId: 'materia',
			dificultadActual: 'media',
			bloqueRetos: 2,
			bloqueAciertos: 2,
			intentosNormal: 11,
			aciertosNormal: 7,
			akPoints: 140,
		});
	});

	it('un error cuenta el reto pero no el acierto', () => {
		expect(actualizarTemaUsuario(crearTema(1, 1), 'materia', 'error', 0, 'normal')).toEqual({
			materiaId: 'materia',
			dificultadActual: 'media',
			bloqueRetos: 2,
			bloqueAciertos: 1,
			intentosNormal: 11,
			aciertosNormal: 6,
			akPoints: 120,
		});
	});

	it('un tiempo agotado cuenta como no acertado y completa el bloque', () => {
		expect(actualizarTemaUsuario(crearTema(4, 2), 'materia', 'tiempo_agotado', 0, 'normal')).toEqual({
			materiaId: 'materia',
			dificultadActual: 'facil',
			bloqueRetos: 0,
			bloqueAciertos: 0,
			intentosNormal: 11,
			aciertosNormal: 6,
			akPoints: 120,
		});
	});

	it('el quinto reto con 4 aciertos sube la dificultad y reinicia el bloque', () => {
		const tema = actualizarTemaUsuario(crearTema(4, 4), 'materia', 'error', 0, 'normal');
		expect(tema?.dificultadActual).toBe('dificil');
		expect(tema?.bloqueRetos).toBe(0);
		expect(tema?.bloqueAciertos).toBe(0);
	});

	it('el quinto reto con 3 aciertos mantiene la dificultad', () => {
		expect(actualizarTemaUsuario(crearTema(4, 2), 'materia', 'acierto', 20, 'normal')?.dificultadActual).toBe(
			'media',
		);
	});

	it('el quinto reto con 2 aciertos baja la dificultad', () => {
		expect(actualizarTemaUsuario(crearTema(4, 1), 'materia', 'acierto', 20, 'normal')?.dificultadActual).toBe(
			'facil',
		);
	});

	it('no cambia el tema que recibe', () => {
		const tema = crearTema(1, 1);
		actualizarTemaUsuario(tema, 'materia', 'acierto', 20, 'normal');
		expect(tema).toEqual(crearTema(1, 1));
	});

	it('en entrenamiento regresa null, aunque sea un acierto o complete el bloque', () => {
		expect(actualizarTemaUsuario(null, 'materia', 'acierto', 0, 'entrenamiento')).toBeNull();
		expect(actualizarTemaUsuario(crearTema(4, 4), 'materia', 'acierto', 0, 'entrenamiento')).toBeNull();
	});
});
