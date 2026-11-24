/**
 * @file ContadorTiempo.tsx
 * @description Tiempo transcurrido de un reto en entrenamiento, sin límite.
 * @requerimientos RF-51 | HU-11
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useContador } from '../../hooks/useContador';
import { formatearTiempo } from '../../logica/formatearTiempo';

import estilos from './TiempoReto.module.css';

interface PropsContadorTiempo {
	estaCorriendo: boolean;
}

export function ContadorTiempo({ estaCorriendo }: PropsContadorTiempo) {
	const segundos = useContador(estaCorriendo);

	return (
		<div className={estilos.tiempo}>
			<p className={estilos.reloj}>
				<img src="/iconos/reloj-entrenamiento.svg" alt="" />
				<span className={estilos.cifra}>{formatearTiempo(segundos)}</span>
			</p>
			<p className={estilos.detalle}>{TEXTOS_INTERFAZ.reto.sinLimite}</p>
		</div>
	);
}
