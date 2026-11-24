/**
 * @file reglasJuego.ts
 * @description Constantes de las reglas del sistema que usa el Servidor.
 * @requerimientos RF-01, RF-15, RF-31 | HU-01, HU-03
 */

// Debe coincidir con aplicacion/src/constantes/reglasJuego.ts.
export const DOMINIO_INSTITUCIONAL = '@uabc.edu.mx';

// RF-31: El alias es el prefijo, un espacio y un número de 4 dígitos que se sortea hasta encontrar uno libre.
export const PREFIJO_ALIAS = 'Estudiante';
export const ALIAS_MINIMO = 1000;
export const ALIAS_MAXIMO = 9999;
export const MAXIMO_SORTEOS_ALIAS = 10;

// RF-15: Todo estudiante empieza en el nivel 1.
export const NIVEL_INICIAL = 1;
