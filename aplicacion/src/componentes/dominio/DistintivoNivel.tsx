/**
 * @file DistintivoNivel.tsx
 * @description Distintivo con el número del nivel.
 * @requerimientos RF-15, RI-06 | HU-19
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import estilos from './DistintivoNivel.module.css';

interface PropsDistintivoNivel {
	nivel: number;
}

export function DistintivoNivel({ nivel }: PropsDistintivoNivel) {
	return (
		<span className={estilos.distintivo} role="img" aria-label={`${TEXTOS_INTERFAZ.juego.nivel} ${nivel}`}>
			{nivel}
		</span>
	);
}
