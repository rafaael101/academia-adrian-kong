/**
 * @file calcularCostoLlm.ts
 * @description Convierte los tokens que reporta la API del LLM en su costo en USD.
 * @requerimientos RC-08, RF-52 | HU-16, T-03
 */
import { PRECIO_ENTRADA_USD, PRECIO_SALIDA_USD } from '../constantes/llm';

// Los precios son por millón de tokens.
export function calcularCostoLlm(tokensEntrada: number, tokensSalida: number): number {
	return (tokensEntrada * PRECIO_ENTRADA_USD + tokensSalida * PRECIO_SALIDA_USD) / 1_000_000;
}
