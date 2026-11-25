/**
 * @file armarVerificacion.ts
 * @description Arma la petición con la que el LLM resuelve los retos sin conocer la respuesta.
 * @requerimientos RC-03, RF-13, RI-02, RNF-05 | T-02, T-03
 */
import { MAX_TOKENS_VERIFICACION, MODELO_LLM } from '../constantes/llm';

import { escribirInstruccionesVerificacion } from './instrucciones';

import type { CuerpoLlm, RetoGenerado, SolicitudVerificacion } from '../tipos/llm';

export const HERRAMIENTA_VERIFICACION = 'responder';

export function armarVerificacion(solicitud: SolicitudVerificacion): CuerpoLlm {
	let mensaje = escribirInstruccionesVerificacion(solicitud);
	let numero = 0;
	for (const reto of solicitud.retos) {
		numero += 1;
		mensaje += `\n\n${escribirReto(numero, reto)}`;
	}

	return {
		model: MODELO_LLM,
		max_tokens: MAX_TOKENS_VERIFICACION,
		messages: [{ role: 'user', content: mensaje }],
		tools: [armarHerramienta()],
		// Con la herramienta obligatoria el modelo contestaría sin razonar y fallaría retos que están bien.
		tool_choice: { type: 'auto' },
		output_config: { effort: 'low' },
	};
}

// Sin la opción correcta, la argumentación ni el concepto: el modelo debe resolverlo por su cuenta.
function escribirReto(numero: number, reto: RetoGenerado): string {
	let texto = `Reto ${numero}\n${reto.enunciado}`;
	if (reto.fragmentoCodigo !== null) {
		texto += `\n\n${reto.fragmentoCodigo}\n`;
	}
	for (const [indice, opcion] of reto.opciones.entries()) {
		texto += `\n${indice}. ${opcion}`;
	}
	return texto;
}

function armarHerramienta(): Record<string, unknown> {
	return {
		name: HERRAMIENTA_VERIFICACION,
		description: 'Envía la opción elegida en cada reto.',
		strict: true,
		input_schema: {
			type: 'object',
			properties: {
				respuestas: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							numero: { type: 'integer', description: 'Número del reto.' },
							indice: { type: 'integer', description: 'Opción elegida, de 0 a 3.' },
						},
						required: ['numero', 'indice'],
						additionalProperties: false,
					},
				},
			},
			required: ['respuestas'],
			additionalProperties: false,
		},
	};
}
