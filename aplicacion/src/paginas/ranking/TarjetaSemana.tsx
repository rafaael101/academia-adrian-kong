/**
 * @file TarjetaSemana.tsx
 * @description Lugar y AK Points del estudiante en la semana, con lo que le falta.
 * @requerimientos RF-27, RC-04, RC-05, RC-06 | HU-25
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { LUGARES_TOP } from '../../constantes/reglasJuego';

import type { RespuestaConsultarPosicion } from '../../tipos/ranking';

import estilos from './TarjetaSemana.module.css';

const TEXTOS = TEXTOS_INTERFAZ.ranking;

interface PropsTarjetaSemana {
	posicion: RespuestaConsultarPosicion;
}

export function TarjetaSemana({ posicion }: PropsTarjetaSemana) {
	return (
		<section className={estilos.tarjeta}>
			<h2 className={estilos.etiqueta}>{TEXTOS.tuSemana}</h2>
			<p className={estilos.titulo}>{escribirTitulo(posicion.lugar)}</p>
			<p className={estilos.texto}>{escribirTexto(posicion)}</p>
		</section>
	);
}

function escribirTitulo(lugar: number | null): string {
	if (lugar === null) {
		return TEXTOS.sinPuntosTitulo;
	}
	if (lugar > LUGARES_TOP) {
		return `${TEXTOS.lugar} ${lugar}`;
	}
	return escribirLugar(lugar);
}

function escribirTexto(posicion: RespuestaConsultarPosicion): string {
	const { lugar, akPointsSemana, faltan } = posicion;
	if (lugar === null) {
		return TEXTOS.sinPuntosTexto;
	}
	const puntos = `${akPointsSemana} ${TEXTOS.puntosSemana}`;
	if (lugar === 1) {
		return `${puntos} ${TEXTOS.vasPrimero}`;
	}
	if (lugar > LUGARES_TOP) {
		return `${puntos} ${TEXTOS.teFaltan} ${faltan} ${TEXTOS.paraEntrar}`;
	}
	return `${puntos} ${TEXTOS.teFaltan} ${faltan} ${TEXTOS.paraSubir} ${escribirLugar(lugar - 1)}.`;
}

function escribirLugar(lugar: number): string {
	if (lugar === 1) {
		return TEXTOS.primerLugar;
	}
	return `${lugar}${TEXTOS.sufijoLugar}`;
}
