/**
 * @file reglasJuego.ts
 * @description Constantes de las reglas del sistema que usa el Servidor.
 * @requerimientos RF-01, RF-07, RF-13, RF-14, RF-15, RF-22, RF-27, RF-28, RF-31 | HU-01, HU-03, HU-08, HU-09, HU-11, HU-15,
 * HU-21, HU-25
 */
import type { Dificultad } from '../tipos/reto';

// Debe coincidir con aplicacion/src/constantes/reglasJuego.ts.
export const DOMINIO_INSTITUCIONAL = '@uabc.edu.mx';

// RF-01: El único método de acceso, con el nombre que Firebase pone en el token de la sesión.
export const PROVEEDOR_GOOGLE = 'google.com';

// RF-31: El alias es el prefijo, un espacio y un número de 4 dígitos que se sortea hasta encontrar uno libre.
export const PREFIJO_ALIAS = 'Estudiante';
export const ALIAS_MINIMO = 1000;
export const ALIAS_MAXIMO = 9999;
export const MAXIMO_SORTEOS_ALIAS = 10;

// RF-15: Todo estudiante empieza en el nivel 1.
export const NIVEL_INICIAL = 1;

// RF-07: La dificultad de un tema se ajusta al completar cada bloque.
export const RETOS_POR_BLOQUE = 5;
export const DIFICULTAD_INICIAL: Dificultad = 'media';
export const ACIERTOS_PARA_SUBIR = 4;
export const ACIERTOS_PARA_BAJAR = 2;

// RF-14: Lo que da un acierto en modo normal.
export const AK_POINTS_POR_DIFICULTAD: Record<Dificultad, number> = { facil: 10, media: 20, dificil: 30 };

// RF-28: Debe coincidir con aplicacion/src/constantes/reglasJuego.ts.
export const ZONA_HORARIA = 'America/Tijuana';

// RF-27: Lugares que se muestran en el ranking semanal.
export const LIMITE_TOP_RANKING = 30;

// RF-13, RF-22: Límites de un reto publicado.
export const TIEMPO_MAXIMO_RETO_SEG = 300;
export const MAX_PALABRAS_ARGUMENTACION = 120;
export const OPCIONES_POR_RETO = 4;

// RF-22: Segundos que se aceptan después del tiempo límite, por lo que tarda en llegar la respuesta.
export const MARGEN_LATENCIA_SEG = 3;
