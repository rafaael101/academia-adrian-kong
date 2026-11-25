/**
 * @file corrida.ts
 * @description Estado de una corrida de la generación del banco base: gasto, tope, descartados y llamadas al LLM.
 * @requerimientos RC-11, RF-53, RNF-03 | T-02, T-03
 */
import { PRECIO_ENTRADA_USD, PRECIO_SALIDA_USD } from '../../funciones/src/constantes/llm';
import { llamarLlm } from '../../funciones/src/llm/llamarLlm';

import type { CuerpoLlm } from '../../funciones/src/tipos/llm';
import type { RetoDescartado } from './archivosBanco';
import type { FormatosMateria } from './formatos';

export interface Consumo {
	tokensEntrada: number;
	tokensSalida: number;
}

export interface Corrida {
	llave: string;
	topeUsd: number;
	formatos: FormatosMateria;
	generacion: Consumo;
	verificacion: Consumo;
	// Retos de esta corrida: los que mandó el LLM, los que se guardaron y los de lotes cuya verificación falló.
	generados: number;
	aceptados: number;
	sinVerificar: number;
	descartados: RetoDescartado[];
	// Los que ya estaban en el archivo, de corridas anteriores.
	descartadosPrevios: RetoDescartado[];
	// Por qué se detuvo, o null si puede seguir.
	detenidaPor: string | null;
}

export function calcularGasto(consumo: Consumo): number {
	return (consumo.tokensEntrada * PRECIO_ENTRADA_USD + consumo.tokensSalida * PRECIO_SALIDA_USD) / 1_000_000;
}

export function revisarTope(corrida: Corrida): void {
	const gasto = calcularGasto(corrida.generacion) + calcularGasto(corrida.verificacion);
	if (gasto >= corrida.topeUsd && corrida.detenidaPor === null) {
		corrida.detenidaPor = `Se alcanzó el tope de gasto de ${corrida.topeUsd} USD. Lo generado quedó guardado; para seguir, vuelve a correr con un tope mayor.`;
	}
}

/** Regresa el contenido de la respuesta, o null si la llamada falló. El consumo es el de generación o verificación. */
export async function pedirContenido(
	corrida: Corrida,
	consumo: Consumo,
	cuerpo: CuerpoLlm,
	revisarContenido: (contenido: unknown) => unknown,
	descripcion: string,
): Promise<unknown> {
	const respuesta = await llamarLlm(corrida.llave, cuerpo, revisarContenido);
	consumo.tokensEntrada += respuesta.tokensEntrada;
	consumo.tokensSalida += respuesta.tokensSalida;

	if (respuesta.estado === 'correcta') {
		return respuesta.contenido;
	}
	if (respuesta.estado === 'sin_acceso') {
		corrida.detenidaPor =
			'La API rechazó la llave o no hay saldo. Revisa la llave y los créditos en la Claude Console.';
		return null;
	}
	if (respuesta.estado === 'rechazada') {
		corrida.detenidaPor = `La API no aceptó la solicitud (${respuesta.motivo}).`;
		return null;
	}
	process.stderr.write(`Falló ${descripcion}: ${respuesta.motivo}.\n`);
	return null;
}
