/**
 * @file useDatosJuego.ts
 * @description Carga los datos de juego del estudiante, con la racha que se muestra hoy.
 * @requerimientos RF-14, RF-15, RF-28, RF-30, RI-06 | HU-18, HU-19, HU-21
 */
import { calcularDia } from '../logica/calcularDia';
import { calcularRachaMostrada } from '../logica/calcularRachaMostrada';
import { obtenerDatosJuego } from '../servicios/juego';
import { useCarga } from './useCarga';

import type { JuegoEstudiante } from '../tipos/juego';
import type { Carga } from './useCarga';

export function useDatosJuego(): Carga<JuegoEstudiante> {
	return useCarga(cargarDatosJuego);
}

async function cargarDatosJuego(): Promise<JuegoEstudiante> {
	const datosJuego = await obtenerDatosJuego();
	// RF-28: El reloj del navegador solo decide si la racha se muestra en 0; nunca se guarda ni se envía.
	const hoy = calcularDia(Date.now());
	const racha = calcularRachaMostrada(datosJuego.rachaDiaria, datosJuego.ultimoDiaRespondido, hoy);
	return { ...datosJuego, racha };
}
