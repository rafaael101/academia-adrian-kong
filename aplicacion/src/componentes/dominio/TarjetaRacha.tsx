/**
 * @file TarjetaRacha.tsx
 * @description Tarjeta con la racha diaria y, en Progreso, también la racha de aciertos.
 * @requerimientos RF-28, RF-29, RF-30 | HU-21
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { RachaMostrada } from '../../tipos/juego';

import estilos from './TarjetaRacha.module.css';

const TEXTOS = TEXTOS_INTERFAZ.juego;

interface PropsTarjetaRacha {
	racha: RachaMostrada;
	// Sin este dato no se muestra la racha de aciertos.
	rachaAciertos?: number;
}

export function TarjetaRacha({ racha, rachaAciertos }: PropsTarjetaRacha) {
	return (
		<section className={estilos.tarjeta}>
			<h2 className={estilos.etiqueta}>{TEXTOS.rachaDiaria}</h2>
			<p className={estilos.dias}>
				<img src="/imagenes/fuego.svg" alt="" />
				{`${racha.dias} ${racha.dias === 1 ? TEXTOS.diaSeguido : TEXTOS.diasSeguidos}`}
			</p>
			<p className={estilos.texto}>{escribirTexto(racha)}</p>
			{rachaAciertos !== undefined && (
				<>
					<h2 className={estilos.etiquetaAciertos}>{TEXTOS.rachaAciertos}</h2>
					<p className={estilos.aciertos}>
						{`${rachaAciertos} ${rachaAciertos === 1 ? TEXTOS.seguido : TEXTOS.seguidos}`}
					</p>
				</>
			)}
		</section>
	);
}

function escribirTexto(racha: RachaMostrada): string {
	if (racha.estado === 'jugo_hoy') {
		return `${TEXTOS.yaJugaste} ${racha.dias + 1}.`;
	}
	if (racha.estado === 'falta_hoy') {
		return `${TEXTOS.juegaHoy} ${racha.dias + 1}.`;
	}
	return TEXTOS.empiezaRacha;
}
