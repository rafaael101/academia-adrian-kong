/**
 * @file FranjaJuego.tsx
 * @description Franja del resultado con los AK Points que dio el reto y el avance hacia el siguiente nivel.
 * @requerimientos RF-14, RF-15 | HU-18, HU-19
 */
import { DistintivoNivel } from '../../componentes/dominio/DistintivoNivel';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularAvanceNivel } from '../../logica/calcularAvanceNivel';

import type { RespuestaEnviarRespuesta } from '../../tipos/retos';

import estilos from './FranjaJuego.module.css';

const TEXTOS = TEXTOS_INTERFAZ.juego;

interface PropsFranjaJuego {
	respuesta: RespuestaEnviarRespuesta;
}

export function FranjaJuego({ respuesta }: PropsFranjaJuego) {
	const titulo = respuesta.repetido ? TEXTOS.retoRepetido : `+${respuesta.akPoints} ${TEXTOS.akPoints}`;

	return (
		<div className={estilos.franja}>
			<DistintivoNivel nivel={respuesta.nivel} />
			<div>
				<p className={estilos.titulo}>{titulo}</p>
				<p className={estilos.detalle}>{escribirDetalle(respuesta)}</p>
			</div>
		</div>
	);
}

function escribirDetalle(respuesta: RespuestaEnviarRespuesta): string {
	const { akPointsTotal, nivel } = respuesta;
	if (respuesta.repetido) {
		return TEXTOS.noSuma;
	}
	const avance = calcularAvanceNivel(akPointsTotal, nivel);
	if (respuesta.subioNivel) {
		return `${akPointsTotal} / ${avance.umbralActual} · ${TEXTOS.subesNivel} ${nivel}!`;
	}
	return `${akPointsTotal} / ${avance.umbralSiguiente} ${TEXTOS.akPoints}`;
}
