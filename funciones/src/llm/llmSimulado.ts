/**
 * @file llmSimulado.ts
 * @description LLM simulado para el emulador: responde sin llamar a la API, según el modo de LLM_SIMULADO (correcto,
 * mixto, invalido o falla).
 * @requerimientos RC-03, RF-12, RF-13, RF-53, RNF-03 | HU-16, HU-17
 */
import { MAXIMO_REINTENTOS_LLM, RETOS_POR_LOTE } from '../constantes/llm';

import { HERRAMIENTA_LOTE } from './armarSolicitudLote';
import { HERRAMIENTA_VERIFICACION } from './armarVerificacion';
import { esObjeto } from './leerLista';

import type { CuerpoLlm, RespuestaLlm } from '../tipos/llm';

// Tokens de cada llamada, para probar el costo y el gasto del mes.
const TOKENS_ENTRADA = 1000;
const TOKENS_SALIDA = 2000;

// La verificación simulada reconoce la opción correcta por su texto.
const OPCION_CORRECTA = 'Opción válida del reto simulado';
const ARGUMENTACION = 'La opción válida es la que el simulador marca como correcta.';
// Más de 120 palabras, para que el reto se descarte en el modo mixto.
const ARGUMENTACION_LARGA = 'palabra '.repeat(121);
const INCORRECTAS = [1, 2, 3, 4, 5];

/** Misma firma que llamarLlm. La llave no se usa: el simulador nunca llama a la API. */
export async function llamarLlmSimulado(
	llave: string,
	cuerpo: CuerpoLlm,
	revisarContenido: (contenido: unknown) => unknown,
): Promise<RespuestaLlm> {
	const modo = leerModo();
	if (modo === 'falla') {
		return responderFalla('sin respuesta a tiempo o falla de red');
	}
	if (modo === 'invalido') {
		return responderFalla('respuesta con formato inválido');
	}

	const contenido = armarContenido(cuerpo, modo);
	// Pasa por la misma revisión que la respuesta de la API; si no la pasa, es un error del simulador.
	revisarContenido(contenido);
	return {
		estado: 'correcta',
		contenido,
		tokensEntrada: TOKENS_ENTRADA,
		tokensSalida: TOKENS_SALIDA,
		motivo: '',
		reintentos: 0,
	};
}

function leerModo(): string {
	const modo = process.env.LLM_SIMULADO;
	if (modo === undefined || modo === '') {
		return 'correcto';
	}
	return modo;
}

function responderFalla(motivo: string): RespuestaLlm {
	return {
		estado: 'fallida',
		contenido: null,
		tokensEntrada: TOKENS_ENTRADA,
		tokensSalida: TOKENS_SALIDA,
		motivo,
		reintentos: MAXIMO_REINTENTOS_LLM,
	};
}

// Los enunciados llevan la hora, para que no se repitan entre lotes.
function escribirRetos(modo: string): Record<string, unknown>[] {
	const hora = Date.now();
	const retos: Record<string, unknown>[] = [];
	for (let numero = 1; numero <= RETOS_POR_LOTE; numero += 1) {
		let argumentacion = ARGUMENTACION;
		if (modo === 'mixto' && numero === 1) {
			argumentacion = ARGUMENTACION_LARGA;
		}
		retos.push({
			formato: 'opcion_multiple',
			enunciado: `Reto simulado ${numero} del lote de las ${hora}: ¿cuál es la opción válida?`,
			fragmentoCodigo: null,
			opcionCorrecta: OPCION_CORRECTA,
			opcionesIncorrectas: INCORRECTAS.map((incorrecta) => `Opción equivocada número ${incorrecta} del simulado`),
			argumentacion,
			concepto: `Concepto simulado ${numero}`,
			tiempoEstimadoSeg: 60,
		});
	}
	return retos;
}

// Con la herramienta de verificación resuelve los retos; si no, escribe un lote.
function armarContenido(cuerpo: CuerpoLlm, modo: string): unknown[] {
	if (leerHerramienta(cuerpo) === HERRAMIENTA_VERIFICACION) {
		const respuestas = resolverRetos(leerMensaje(cuerpo), modo);
		return [{ type: 'tool_use', name: HERRAMIENTA_VERIFICACION, input: { respuestas } }];
	}
	return [{ type: 'tool_use', name: HERRAMIENTA_LOTE, input: { retos: escribirRetos(modo) } }];
}

function leerHerramienta(cuerpo: CuerpoLlm): unknown {
	const herramientas = cuerpo.tools;
	if (!Array.isArray(herramientas) || !esObjeto(herramientas[0])) {
		return null;
	}
	return herramientas[0].name;
}

function leerMensaje(cuerpo: CuerpoLlm): string {
	const mensajes = cuerpo.messages;
	if (!Array.isArray(mensajes) || !esObjeto(mensajes[0]) || typeof mensajes[0].content !== 'string') {
		return '';
	}
	return mensajes[0].content;
}

// Cada reto del mensaje empieza con "Reto N" y lista sus opciones como "0. …". En el modo mixto, el último reto se
// responde mal, para que se descarte con "clave dudosa".
function resolverRetos(mensaje: string, modo: string): { numero: number; indice: number }[] {
	const bloques = mensaje.split('\n\nReto ').slice(1);
	const respuestas: { numero: number; indice: number }[] = [];
	for (const [posicion, bloque] of bloques.entries()) {
		let indice = buscarCorrecta(bloque);
		if (modo === 'mixto' && posicion === bloques.length - 1) {
			indice = (indice + 1) % 4;
		}
		respuestas.push({ numero: posicion + 1, indice });
	}
	return respuestas;
}

function buscarCorrecta(bloque: string): number {
	for (let indice = 0; indice < 4; indice += 1) {
		if (bloque.includes(`\n${indice}. ${OPCION_CORRECTA}`)) {
			return indice;
		}
	}
	return 0;
}
