/**
 * @file llm.ts
 * @description Constantes del adaptador del LLM.
 * @requerimientos RC-03, RF-53, RI-02 | T-02, T-03
 */
export const MODELO_LLM = 'claude-haiku-5-5';
export const URL_LLM = 'https://api.anthropic.com/v1/messages';
export const VERSION_API_LLM = '2023-06-01';

// RI-02, RF-53: Tiempo límite y reintentos de cada solicitud.
export const TIEMPO_LIMITE_LLM_MS = 60_000;
export const MAXIMO_REINTENTOS_LLM = 2;

// Esperas cuando la API avisa que se llegó al límite de uso o que está sobrecargada. No cuentan como reintentos.
export const MAXIMO_ESPERAS_LLM = 5;
export const ESPERA_LLM_SEG = 30;

// La opción correcta se nota si mide más que esta proporción de la segunda más larga y la supera por al menos esta
// diferencia en caracteres. La diferencia evita descartar retos de opciones cortas, donde la proporción engaña.
export const PROPORCION_OPCION_LARGA = 1.15;
export const DIFERENCIA_MINIMA_OPCION = 8;

// El LLM escribe más opciones incorrectas de las que se muestran; el script elige las de longitud más parecida a la
// correcta, para que la longitud no la delate.
export const INCORRECTAS_GENERADAS = 5;

export const MAX_TOKENS_LOTE = 8000;
export const MAX_TOKENS_VERIFICACION = 4000;

// USD por millón de tokens, con solicitudes de hasta 100 mil tokens (precios del 24/11/2026).
export const PRECIO_ENTRADA_USD = 0.1;
export const PRECIO_SALIDA_USD = 0.5;
