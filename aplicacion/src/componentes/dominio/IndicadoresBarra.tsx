/**
 * @file IndicadoresBarra.tsx
 * @description Racha diaria, nivel y AK Points del estudiante en la barra superior.
 * @requerimientos RF-14, RF-15, RF-30, RI-06 | HU-18, HU-19, HU-21
 */
import { BarraProgreso } from '../base/BarraProgreso';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularAvanceNivel } from '../../logica/calcularAvanceNivel';
import { DistintivoNivel } from './DistintivoNivel';

import type { JuegoEstudiante } from '../../tipos/juego';

import estilos from './IndicadoresBarra.module.css';

const TEXTOS = TEXTOS_INTERFAZ.juego;

interface PropsIndicadoresBarra {
	datosJuego: JuegoEstudiante;
}

export function IndicadoresBarra({ datosJuego }: PropsIndicadoresBarra) {
	const { akPointsTotal, nivel, racha } = datosJuego;
	const avance = calcularAvanceNivel(akPointsTotal, nivel);
	const textoAvance = `${akPointsTotal} / ${avance.umbralSiguiente} ${TEXTOS.akPoints}`;

	return (
		<div className={estilos.indicadores}>
			<p className={estilos.racha}>
				<img src="/imagenes/fuego.svg" alt="" />
				<span className={estilos.dias}>{racha.dias}</span>
				{racha.dias === 1 ? TEXTOS.dia : TEXTOS.dias}
			</p>
			<DistintivoNivel nivel={nivel} />
			<div className={estilos.avance}>
				<div className={estilos.barra}>
					<BarraProgreso porcentaje={avance.porcentaje} nombre={textoAvance} />
				</div>
				<p className={estilos.texto}>{textoAvance}</p>
			</div>
		</div>
	);
}
