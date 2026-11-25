/**
 * @file IndicadorDificultad.tsx
 * @description Dificultad de un tema: tres cuadros y su nombre.
 * @requerimientos RF-17, RI-05 | HU-23
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { Dificultad } from '../../tipos/retos';

import estilos from './IndicadorDificultad.module.css';

const TEXTOS = TEXTOS_INTERFAZ.progreso;
const CUADROS = [1, 2, 3];
const GRADOS: Record<Dificultad, number> = { facil: 1, media: 2, dificil: 3 };
const NOMBRES: Record<Dificultad, string> = { facil: TEXTOS.facil, media: TEXTOS.media, dificil: TEXTOS.dificil };

interface PropsIndicadorDificultad {
	dificultad: Dificultad;
}

export function IndicadorDificultad({ dificultad }: PropsIndicadorDificultad) {
	return (
		<span className={estilos.indicador}>
			{CUADROS.map((cuadro) => (
				<span key={cuadro} className={cuadro <= GRADOS[dificultad] ? estilos.lleno : estilos.vacio} />
			))}
			<span className={estilos.nombre}>{NOMBRES[dificultad]}</span>
		</span>
	);
}
