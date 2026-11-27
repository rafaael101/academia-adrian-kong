import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { llamarLlm } from './llamarLlm';

const LLAVE = 'llave-de-prueba';
const CONTENIDO = [{ type: 'text', text: 'Listo' }];

const fetchSimulado = vi.fn();

function responderBien(): Response {
	return Response.json({ content: CONTENIDO, usage: { input_tokens: 100, output_tokens: 20 } });
}

function responderError(estado: number, error: unknown, espera = ''): Response {
	const respuesta = Response.json({ type: 'error', error }, { status: estado });
	if (espera !== '') {
		respuesta.headers.set('retry-after', espera);
	}
	return respuesta;
}

function aceptar(): void {}

function rechazar(): void {
	throw new Error('Formato');
}

beforeEach(() => {
	vi.useFakeTimers();
	vi.stubGlobal('fetch', fetchSimulado);
});

afterEach(() => {
	fetchSimulado.mockReset();
	vi.unstubAllGlobals();
	vi.useRealTimers();
});

describe('llamarLlm', () => {
	it('devuelve el contenido y los tokens', async () => {
		fetchSimulado.mockResolvedValueOnce(responderBien());
		const respuesta = await llamarLlm(LLAVE, { model: 'x' }, aceptar);
		expect(respuesta).toMatchObject({
			estado: 'correcta',
			contenido: CONTENIDO,
			tokensEntrada: 100,
			tokensSalida: 20,
			reintentos: 0,
		});
		const [url, opciones] = fetchSimulado.mock.calls[0];
		expect(url).toBe('https://api.anthropic.com/v1/messages');
		expect(opciones.headers.get('x-api-key')).toBe(LLAVE);
		expect(opciones.body).toBe('{"model":"x"}');
		expect(opciones.signal).toBeInstanceOf(AbortSignal);
	});

	it('reintenta 2 veces si se agota el tiempo', async () => {
		fetchSimulado.mockRejectedValue(new DOMException('Tiempo agotado', 'TimeoutError'));
		const respuesta = await llamarLlm(LLAVE, {}, aceptar);
		expect(respuesta).toMatchObject({ estado: 'fallida', reintentos: 2 });
		expect(fetchSimulado).toHaveBeenCalledTimes(3);
	});

	it('reintenta 2 veces ante un formato inválido y suma los tokens de todos los intentos', async () => {
		fetchSimulado.mockImplementation(async () => responderBien());
		const respuesta = await llamarLlm(LLAVE, {}, rechazar);
		expect(respuesta).toMatchObject({ estado: 'fallida', tokensEntrada: 300, tokensSalida: 60, reintentos: 2 });
		expect(fetchSimulado).toHaveBeenCalledTimes(3);
	});

	it('reintenta ante un error del servidor y después responde bien', async () => {
		fetchSimulado.mockResolvedValueOnce(new Response('<html>', { status: 502 }));
		fetchSimulado.mockResolvedValueOnce(responderBien());
		const respuesta = await llamarLlm(LLAVE, {}, aceptar);
		expect(respuesta).toMatchObject({ estado: 'correcta', reintentos: 1 });
	});

	it('espera lo que indica retry-after y no lo cuenta como reintento', async () => {
		const error = { type: 'rate_limit_error', message: 'Límite' };
		fetchSimulado.mockResolvedValueOnce(responderError(429, error, '7'));
		fetchSimulado.mockRejectedValueOnce(new Error('Red'));
		fetchSimulado.mockRejectedValueOnce(new Error('Red'));
		fetchSimulado.mockResolvedValueOnce(responderBien());
		const llamada = llamarLlm(LLAVE, {}, aceptar);
		await vi.advanceTimersByTimeAsync(6999);
		expect(fetchSimulado).toHaveBeenCalledTimes(1);
		await vi.advanceTimersByTimeAsync(1);
		expect(await llamada).toMatchObject({ estado: 'correcta', reintentos: 2 });
		expect(fetchSimulado).toHaveBeenCalledTimes(4);
	});

	it('sin retry-after espera 30 segundos, y falla después de 5 esperas', async () => {
		const error = { type: 'overloaded_error', message: 'Sobrecarga' };
		fetchSimulado.mockImplementation(async () => responderError(529, error));
		const llamada = llamarLlm(LLAVE, {}, aceptar);
		await vi.advanceTimersByTimeAsync(29_999);
		expect(fetchSimulado).toHaveBeenCalledTimes(1);
		await vi.advanceTimersByTimeAsync(120_001);
		expect((await llamada).estado).toBe('fallida');
		expect(fetchSimulado).toHaveBeenCalledTimes(6);
	});

	it('se detiene sin reintentar si la llave no sirve o no hay saldo', async () => {
		const casos = [
			responderError(401, { type: 'authentication_error', message: 'invalid x-api-key' }),
			responderError(403, { type: 'permission_error', message: 'No' }),
			responderError(400, { type: 'invalid_request_error', message: 'Your credit balance is too low' }),
			responderError(429, {
				type: 'rate_limit_error',
				message: 'No',
				details: { error_code: 'enforced_spend_limit_reached' },
			}),
		];
		for (const caso of casos) {
			fetchSimulado.mockReset();
			fetchSimulado.mockResolvedValueOnce(caso);
			const respuesta = await llamarLlm(LLAVE, {}, aceptar);
			expect(respuesta.estado).toBe('sin_acceso');
			expect(respuesta.motivo).not.toContain(LLAVE);
			expect(fetchSimulado).toHaveBeenCalledTimes(1);
		}
	});

	it('ante otro 400 se detiene con el tipo de error', async () => {
		fetchSimulado.mockResolvedValueOnce(
			responderError(400, { type: 'invalid_request_error', message: 'temperature' }),
		);
		const respuesta = await llamarLlm(LLAVE, {}, aceptar);
		expect(respuesta.estado).toBe('rechazada');
		expect(respuesta.motivo).toContain('invalid_request_error');
		expect(fetchSimulado).toHaveBeenCalledTimes(1);
	});
});
