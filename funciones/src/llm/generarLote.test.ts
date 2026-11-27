import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { calcularEnunciadoHash } from '../reglas-negocio/calcularEnunciadoHash';

import { generarLote } from './generarLote';
import { llamarLlmSimulado } from './llmSimulado';

import type { CuerpoLlm, RespuestaLlm, SolicitudLote } from '../tipos/llm';

const SOLICITUD: SolicitudLote = {
	materia: 'Programación Orientada a Objetos',
	semestre: 4,
	unidad: 'Herencia',
	tema: 'Sobrescritura',
	textoPua: 'Sobrescritura de métodos.',
	modalidad: 'teoria',
	esSinCodigo: false,
	tipoCodigo: null,
	dificultad: 'media',
	cantidad: 5,
	enunciadosExistentes: [],
	areasInteres: ['Calidad y pruebas'],
	conceptosConErrores: ['Herencia'],
};

const fetchSimulado = vi.fn();

function crearDatos() {
	return { llave: 'simulada', solicitud: SOLICITUD, hashes: new Set<string>(), llamar: llamarLlmSimulado, sortear };
}

function sortear(): number {
	return 0;
}

beforeEach(() => {
	vi.stubGlobal('fetch', fetchSimulado);
});

afterEach(() => {
	fetchSimulado.mockReset();
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
});

describe('generarLote', () => {
	it('en modo correcto publica los 5 retos y suma el costo de las dos llamadas', async () => {
		vi.stubEnv('LLM_SIMULADO', 'correcto');
		const resultado = await generarLote(crearDatos());
		expect(resultado).toMatchObject({ estado: 'publicado', descartados: [], reintentos: 0, error: null });
		expect(resultado.confirmados).toHaveLength(5);
		expect(resultado.costo).toBeCloseTo(0.0022);
		for (const reto of resultado.confirmados) {
			expect(reto.opciones[reto.indiceCorrecto]).toBe('Opción válida del reto simulado');
			expect(reto.enunciadoHash).not.toBe('');
		}
	});

	it('sin LLM_SIMULADO responde como el modo correcto', async () => {
		vi.stubEnv('LLM_SIMULADO', '');
		expect((await generarLote(crearDatos())).estado).toBe('publicado');
	});

	it('en modo mixto queda parcial con 3 publicados y 2 descartados con su motivo', async () => {
		vi.stubEnv('LLM_SIMULADO', 'mixto');
		const resultado = await generarLote(crearDatos());
		expect(resultado.estado).toBe('parcial');
		expect(resultado.confirmados).toHaveLength(3);
		const motivos = resultado.descartados.map((descartado) => descartado.motivo);
		expect(motivos).toEqual(['argumentación vacía o demasiado larga', 'clave dudosa']);
		expect(resultado.descartados[0].contenido.opciones).toHaveLength(4);
	});

	it('en modo invalido queda fallido con 2 reintentos, el motivo y el costo', async () => {
		vi.stubEnv('LLM_SIMULADO', 'invalido');
		const resultado = await generarLote(crearDatos());
		expect(resultado).toMatchObject({
			estado: 'fallido',
			confirmados: [],
			reintentos: 2,
			error: 'respuesta con formato inválido',
		});
		expect(resultado.costo).toBeCloseTo(0.0011);
	});

	it('en modo falla queda fallido con 2 reintentos y el motivo', async () => {
		vi.stubEnv('LLM_SIMULADO', 'falla');
		const resultado = await generarLote(crearDatos());
		expect(resultado).toMatchObject({
			estado: 'fallido',
			confirmados: [],
			reintentos: 2,
			error: 'sin respuesta a tiempo o falla de red',
		});
	});

	it('si la verificación falla no publica ningún reto', async () => {
		vi.stubEnv('LLM_SIMULADO', 'correcto');
		let llamadas = 0;
		async function fallarVerificacion(
			llave: string,
			cuerpo: CuerpoLlm,
			revisar: (contenido: unknown) => unknown,
		): Promise<RespuestaLlm> {
			llamadas += 1;
			const respuesta = await llamarLlmSimulado(llave, cuerpo, revisar);
			if (llamadas === 2) {
				return { ...respuesta, estado: 'fallida', motivo: 'sin respuesta a tiempo o falla de red' };
			}
			return respuesta;
		}
		const resultado = await generarLote({ ...crearDatos(), llamar: fallarVerificacion });
		expect(resultado).toMatchObject({
			estado: 'fallido',
			confirmados: [],
			error: 'verificación: sin respuesta a tiempo o falla de red',
		});
		expect(resultado.costo).toBeCloseTo(0.0022);
	});

	it('si todos los enunciados ya existen en el tema queda fallido sin error y no verifica', async () => {
		vi.stubEnv('LLM_SIMULADO', 'correcto');
		vi.useFakeTimers({ toFake: ['Date'] });
		vi.setSystemTime(1_000);
		const hashes = new Set<string>();
		for (let numero = 1; numero <= 5; numero += 1) {
			const enunciado = `Reto simulado ${numero} del lote de las 1000: ¿cuál es la opción válida?`;
			hashes.add(calcularEnunciadoHash(enunciado));
		}
		const llamar = vi.fn(llamarLlmSimulado);
		const resultado = await generarLote({ ...crearDatos(), hashes, llamar });
		vi.useRealTimers();
		expect(resultado).toMatchObject({ estado: 'fallido', confirmados: [], error: null });
		expect(resultado.descartados.map((descartado) => descartado.motivo)).toEqual(
			Array(5).fill('enunciado repetido'),
		);
		expect(llamar).toHaveBeenCalledTimes(1);
	});

	it('el LLM simulado nunca llama a la API', async () => {
		for (const modo of ['correcto', 'mixto', 'invalido', 'falla']) {
			vi.stubEnv('LLM_SIMULADO', modo);
			await generarLote(crearDatos());
		}
		expect(fetchSimulado).not.toHaveBeenCalled();
	});
});
