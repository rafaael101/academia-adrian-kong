/**
 * @file reglasJuego.ts
 * @description Constantes de las reglas del sistema que necesita la interfaz para mostrar datos.
 * @requerimientos RF-01, RF-04, RF-13, RF-49, RF-55 | HU-01, HU-03, HU-08, HU-29
 */

// Debe coincidir con funciones/src/constantes/reglasJuego.ts.
export const DOMINIO_INSTITUCIONAL = '@uabc.edu.mx';

// RF-04, RF-49: Las reglas de seguridad validan estos mismos límites; aquí sirven para dibujar la pantalla.
export const SEMESTRES = [3, 4, 5, 6, 7, 8];
export const MAXIMO_AREAS = 3;

// RF-28: Debe coincidir con funciones/src/constantes/reglasJuego.ts.
export const ZONA_HORARIA = 'America/Tijuana';

// Letras de las 4 opciones de un reto.
export const LETRAS_OPCIONES = ['A', 'B', 'C', 'D'];

// RF-55: Debe coincidir con funciones/src/constantes/reglasJuego.ts. Aquí sirve para el contador y la validación rápida.
export const MAX_PALABRAS_ARGUMENTACION = 120;

// Tiempo que se ve el aviso "Reto guardado".
export const DURACION_AVISO_MS = 4000;

// RF-27: LUGARES_TOP debe coincidir con LIMITE_TOP_RANKING de funciones/src/constantes/reglasJuego.ts.
export const LUGARES_TOP = 30;
export const FILAS_EXTRACTO = 5;

// RF-17: Con menos intentos no se muestra el porcentaje de aciertos.
export const INTENTOS_PARA_PORCENTAJE = 5;

// RF-15: Debe coincidir con funciones/src/reglas-negocio/calcularUmbralNivel.ts. Aquí solo sirve para mostrar el avance.
export function calcularUmbralNivel(nivel: number): number {
	if (nivel === 1) {
		return 0;
	}
	return 25 * nivel * (nivel + 1) - 50;
}
