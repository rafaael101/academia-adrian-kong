/**
 * @file CuentaRegresiva.tsx
 * @description Tiempo que queda para responder un reto en modo normal, con una barra que se vacía.
 * @requerimientos RF-22 | HU-11
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useCuentaRegresiva } from '../../hooks/useCuentaRegresiva';
import { formatearTiempo } from '../../logica/formatearTiempo';

import estilos from './TiempoReto.module.css';

interface PropsCuentaRegresiva {
	tiempoLimiteSeg: number;
	estaCorriendo: boolean;
	alAgotarse: () => void;
}

export function CuentaRegresiva({ tiempoLimiteSeg, estaCorriendo, alAgotarse }: PropsCuentaRegresiva) {
	const restante = useCuentaRegresiva(tiempoLimiteSeg, estaCorriendo, alAgotarse);

	return (
		<div className={estilos.tiempo}>
			<p className={estilos.reloj}>
				<img src="/iconos/reloj.svg" alt="" />
				<span className={estilos.cifra}>{formatearTiempo(restante)}</span>
				<span
					className={estilos.detalle}
				>{`${TEXTOS_INTERFAZ.reto.de} ${formatearTiempo(tiempoLimiteSeg)}`}</span>
			</p>
			<progress className={estilos.barra} value={restante} max={tiempoLimiteSeg} />
		</div>
	);
}
