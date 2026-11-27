/**
 * @file llamarLlm.ts
 * @description Envía una petición a la API del LLM, con tiempo límite, reintentos y esperas.
 * @requerimientos RC-03, RF-53, RI-02, RNF-03 | T-02, T-03
 */
import {
	ESPERA_LLM_SEG,
	MAXIMO_ESPERAS_LLM,
	MAXIMO_REINTENTOS_LLM,
	TIEMPO_LIMITE_LLM_MS,
	URL_LLM,
	VERSION_API_LLM,
} from '../constantes/llm';

import type { CuerpoLlm, EstadoLlamada, RespuestaLlm } from '../tipos/llm';

// 'reintentar' y 'esperar' solo existen entre un intento y el siguiente.
interface Intento {
	estado: EstadoLlamada | 'reintentar' | 'esperar';
	contenido: unknown;
	tokensEntrada: number;
	tokensSalida: number;
	motivo: string;
	esperaSeg: number;
}

const SIN_RESULTADO = { contenido: null, tokensEntrada: 0, tokensSalida: 0, motivo: '', esperaSeg: 0 };

// Además de 429, la API usa 529 cuando está sobrecargada.
const ESTADOS_ESPERA = [429, 529];
const ESTADOS_SIN_ACCESO = [401, 402, 403];

/**
 * La revisión lanza un error si el contenido no cumple su esquema, y eso cuenta como reintento.
 * No lanza errores: el estado de la respuesta dice qué pasó.
 */
export async function llamarLlm(
	llave: string,
	cuerpo: CuerpoLlm,
	revisarContenido: (contenido: unknown) => unknown,
): Promise<RespuestaLlm> {
	let reintentos = 0;
	let esperas = 0;
	let tokensEntrada = 0;
	let tokensSalida = 0;

	for (;;) {
		const intento = await intentarLlamada(llave, cuerpo, revisarContenido);
		tokensEntrada += intento.tokensEntrada;
		tokensSalida += intento.tokensSalida;
		const resultado = {
			contenido: intento.contenido,
			tokensEntrada,
			tokensSalida,
			motivo: intento.motivo,
			reintentos,
		};

		if (intento.estado === 'esperar') {
			if (esperas === MAXIMO_ESPERAS_LLM) {
				return { ...resultado, estado: 'fallida' };
			}
			esperas += 1;
			await esperar(intento.esperaSeg);
		} else if (intento.estado === 'reintentar') {
			if (reintentos === MAXIMO_REINTENTOS_LLM) {
				return { ...resultado, estado: 'fallida' };
			}
			reintentos += 1;
		} else {
			return { ...resultado, estado: intento.estado };
		}
	}
}

async function intentarLlamada(
	llave: string,
	cuerpo: CuerpoLlm,
	revisarContenido: (contenido: unknown) => unknown,
): Promise<Intento> {
	// RNF-03: La llave solo va en este encabezado; nunca en un mensaje ni en la consola.
	const encabezados = new Headers();
	encabezados.set('x-api-key', llave);
	encabezados.set('anthropic-version', VERSION_API_LLM);
	encabezados.set('content-type', 'application/json');

	try {
		const respuesta = await fetch(URL_LLM, {
			method: 'POST',
			headers: encabezados,
			body: JSON.stringify(cuerpo),
			signal: AbortSignal.timeout(TIEMPO_LIMITE_LLM_MS),
		});
		if (!respuesta.ok) {
			return await clasificarError(respuesta);
		}
		const mensaje = await respuesta.json();
		return revisarMensaje(mensaje.content, mensaje.usage, revisarContenido);
	} catch {
		return { ...SIN_RESULTADO, estado: 'reintentar', motivo: 'sin respuesta a tiempo o falla de red' };
	}
}

function revisarMensaje(
	contenido: unknown,
	consumo: Record<string, number>,
	revisarContenido: (contenido: unknown) => unknown,
): Intento {
	const tokens = { tokensEntrada: consumo.input_tokens, tokensSalida: consumo.output_tokens };
	try {
		revisarContenido(contenido);
	} catch {
		return { ...SIN_RESULTADO, ...tokens, estado: 'reintentar', motivo: 'respuesta con formato inválido' };
	}
	return { ...SIN_RESULTADO, ...tokens, estado: 'correcta', contenido };
}

async function clasificarError(respuesta: Response): Promise<Intento> {
	const cuerpo = await leerCuerpoError(respuesta);
	const motivo = `${respuesta.status} ${cuerpo.type}: ${cuerpo.message}`;

	if (ESTADOS_SIN_ACCESO.includes(respuesta.status) || esFaltaSaldo(cuerpo)) {
		return { ...SIN_RESULTADO, estado: 'sin_acceso', motivo };
	}
	if (ESTADOS_ESPERA.includes(respuesta.status)) {
		return { ...SIN_RESULTADO, estado: 'esperar', motivo, esperaSeg: leerEspera(respuesta) };
	}
	if (respuesta.status >= 500) {
		return { ...SIN_RESULTADO, estado: 'reintentar', motivo };
	}
	return { ...SIN_RESULTADO, estado: 'rechazada', motivo };
}

// Una falla de la red o del servidor intermedio puede llegar con una página en lugar de un JSON.
async function leerCuerpoError(respuesta: Response): Promise<{ type: string; message: string; codigo: string }> {
	try {
		const { error } = await respuesta.json();
		return { type: error.type, message: error.message, codigo: String(error.details?.error_code) };
	} catch {
		return { type: 'error', message: 'sin detalle', codigo: '' };
	}
}

// La falta de créditos llega como un 400 y el tope de gasto de la cuenta como un 429 que no se quita esperando.
function esFaltaSaldo(error: { message: string; codigo: string }): boolean {
	return error.message.includes('credit balance') || error.codigo === 'enforced_spend_limit_reached';
}

function leerEspera(respuesta: Response): number {
	const segundos = Number(respuesta.headers.get('retry-after'));
	if (segundos > 0) {
		return segundos;
	}
	return ESPERA_LLM_SEG;
}

function esperar(segundos: number): Promise<void> {
	return new Promise((resolver) => {
		setTimeout(resolver, segundos * 1000);
	});
}
