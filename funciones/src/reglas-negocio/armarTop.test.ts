import { describe, expect, it } from 'vitest';

import { armarTop, ordenarTop } from './armarTop';

import type { Participante } from '../tipos/ranking';

function crearParticipante(uid: string, akPoints: number, alcanzadoEn: number): Participante {
	return { uid, akPoints, alcanzadoEn, nombreVisible: `Nombre ${uid}`, anonimo: false };
}

function crearVarios(cantidad: number): Participante[] {
	const participantes: Participante[] = [];
	for (let i = 1; i <= cantidad; i++) {
		participantes.push(crearParticipante(`u${i}`, i * 10, i));
	}
	return participantes;
}

describe('armarTop', () => {
	it('con 32 participantes arma 30 filas, del 1 al 30', () => {
		const filas = armarTop(crearVarios(32));
		expect(filas).toHaveLength(30);
		expect(filas[0]).toEqual({ lugar: 1, nombre: 'Nombre u32', akPoints: 320, anonimo: false });
		expect(filas[29]).toEqual({ lugar: 30, nombre: 'Nombre u3', akPoints: 30, anonimo: false });
	});

	it('en un empate no se comparte lugar y va primero quien llegó antes', () => {
		const filas = armarTop([
			crearParticipante('tarde', 300, 2000),
			crearParticipante('menos', 200, 500),
			crearParticipante('antes', 300, 1000),
		]);
		expect(filas.map((fila) => fila.nombre)).toEqual(['Nombre antes', 'Nombre tarde', 'Nombre menos']);
		expect(filas.map((fila) => fila.lugar)).toEqual([1, 2, 3]);
	});

	it('con menos de 30 participantes salen todos', () => {
		expect(armarTop(crearVarios(4))).toHaveLength(4);
		expect(armarTop([])).toEqual([]);
	});

	it('las filas no llevan uid', () => {
		expect(Object.keys(armarTop(crearVarios(1))[0])).toEqual(['lugar', 'nombre', 'akPoints', 'anonimo']);
	});

	it('la fila de un participante anónimo lleva su alias', () => {
		const participante = { ...crearParticipante('u1', 10, 1), nombreVisible: 'Estudiante 3051', anonimo: true };
		expect(armarTop([participante])[0]).toEqual({
			lugar: 1,
			nombre: 'Estudiante 3051',
			akPoints: 10,
			anonimo: true,
		});
	});
});

describe('ordenarTop', () => {
	it('deja fuera al que queda en el lugar 31', () => {
		const uids = ordenarTop(crearVarios(31)).map((participante) => participante.uid);
		expect(uids).toContain('u2');
		expect(uids).not.toContain('u1');
	});
});
