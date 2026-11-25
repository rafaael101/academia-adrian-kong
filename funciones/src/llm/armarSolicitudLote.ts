/**
 * @file armarSolicitudLote.ts
 * @description Arma la petición al LLM para generar un lote de retos de un tema.
 * @requerimientos RC-03, RF-12, RI-02, RNF-05 | T-02, T-03
 */
import { INCORRECTAS_GENERADAS, MAX_TOKENS_LOTE, MODELO_LLM } from '../constantes/llm';

import { escribirInstruccionesLote } from './instrucciones';

import type { CuerpoLlm, SolicitudLote } from '../tipos/llm';
import type { Formato } from '../tipos/reto';

export const HERRAMIENTA_LOTE = 'publicar_retos';

export function armarSolicitudLote(solicitud: SolicitudLote): CuerpoLlm {
	return {
		model: MODELO_LLM,
		max_tokens: MAX_TOKENS_LOTE,
		messages: [{ role: 'user', content: escribirInstruccionesLote(solicitud) }],
		tools: [
			{
				name: HERRAMIENTA_LOTE,
				description: 'Publica los retos escritos.',
				strict: true,
				input_schema: {
					type: 'object',
					properties: { retos: { type: 'array', items: armarEsquemaReto(elegirFormatos(solicitud)) } },
					required: ['retos'],
					additionalProperties: false,
				},
			},
		],
		tool_choice: { type: 'tool', name: HERRAMIENTA_LOTE },
	};
}

// RF-23: La teoría solo usa opción múltiple, y la práctica también, en las materias sin código.
function elegirFormatos(solicitud: SolicitudLote): Formato[] {
	if (solicitud.modalidad === 'teoria' || solicitud.esSinCodigo) {
		return ['opcion_multiple'];
	}
	return ['opcion_multiple', 'encuentra_error', 'completa_codigo'];
}

// Con strict, la API garantiza los tipos pero no acepta límites de números ni de listas: van en la descripción.
function armarEsquemaReto(formatos: Formato[]): Record<string, unknown> {
	const propiedades = {
		formato: { type: 'string', enum: formatos },
		enunciado: { type: 'string', description: 'No vacío.' },
		fragmentoCodigo: {
			type: ['string', 'null'],
			description: 'Obligatorio en los formatos con código; null en opcion_multiple.',
		},
		opcionCorrecta: { type: 'string', description: 'La única opción correcta.' },
		opcionesIncorrectas: {
			type: 'array',
			items: { type: 'string' },
			description: `Exactamente ${INCORRECTAS_GENERADAS}, distintas entre sí y de la correcta.`,
		},
		argumentacion: { type: 'string', description: '80 palabras o menos.' },
		concepto: { type: 'string', description: 'De 2 a 6 palabras.' },
		tiempoEstimadoSeg: { type: 'integer', description: 'De 30 a 300.' },
	};
	return {
		type: 'object',
		properties: propiedades,
		required: Object.keys(propiedades),
		additionalProperties: false,
	};
}
