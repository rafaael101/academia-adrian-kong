/**
 * @file IndicadoresBarra.tsx
 * @description Nivel y AK Points del estudiante en la barra superior.
 * @requerimientos RF-14, RF-15, RI-06 | HU-18, HU-19
 */
import { BarraProgreso } from '../base/BarraProgreso';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularAvanceNivel } from '../../logica/calcularAvanceNivel';
import { DistintivoNivel } from './DistintivoNivel';

import type { DatosJuego } from '../../tipos/juego';

import estilos from './IndicadoresBarra.module.css';

const TEXTOS = TEXTOS_INTERFAZ.juego;

interface PropsIndicadoresBarra {
	datosJuego: DatosJuego;
}

export function IndicadoresBarra({ datosJuego }: PropsIndicadoresBarra) {
	const { akPointsTotal, nivel } = datosJuego;
	const avance = calcularAvanceNivel(akPointsTotal, nivel);
	const textoAvance = `${akPointsTotal} / ${avance.umbralSiguiente} ${TEXTOS.akPoints}`;

	return (
		<div className={estilos.indicadores}>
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
