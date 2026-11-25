/**
 * @file TarjetaNivel.tsx
 * @description Tarjeta con el nivel, los AK Points y lo que falta para el siguiente nivel.
 * @requerimientos RF-14, RF-15 | HU-18, HU-19
 */
import { BarraProgreso } from '../base/BarraProgreso';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularAvanceNivel } from '../../logica/calcularAvanceNivel';
import { DistintivoNivel } from './DistintivoNivel';

import type { DatosJuego } from '../../tipos/juego';

import estilos from './TarjetaNivel.module.css';

const TEXTOS = TEXTOS_INTERFAZ.juego;

interface PropsTarjetaNivel {
	datosJuego: DatosJuego;
	// Texto que se agrega al final, como en Progreso.
	nota?: string;
}

export function TarjetaNivel({ datosJuego, nota = '' }: PropsTarjetaNivel) {
	const { akPointsTotal, nivel } = datosJuego;
	const avance = calcularAvanceNivel(akPointsTotal, nivel);
	const textoAvance = `${akPointsTotal} / ${avance.umbralSiguiente} ${TEXTOS.akPoints}`;

	return (
		<section className={estilos.tarjeta}>
			<div className={estilos.encabezado}>
				<DistintivoNivel nivel={nivel} />
				<h2 className={estilos.titulo}>{`${TEXTOS.nivel} ${nivel}`}</h2>
				<p className={estilos.avance}>{textoAvance}</p>
			</div>
			<div className={estilos.barra}>
				<BarraProgreso porcentaje={avance.porcentaje} nombre={textoAvance} />
			</div>
			<p
				className={estilos.faltan}
			>{`${TEXTOS.teFaltan} ${avance.faltan} ${TEXTOS.paraElNivel} ${nivel + 1}${nota}`}</p>
		</section>
	);
}
