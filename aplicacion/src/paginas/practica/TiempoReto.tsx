/**
 * @file TiempoReto.tsx
 * @description Tiempo del reto en el encabezado: cuenta regresiva, contador o lo que se tardó en responder.
 * @requerimientos RF-22, RF-51 | HU-11
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { formatearTiempo } from '../../logica/formatearTiempo';
import { ContadorTiempo } from './ContadorTiempo';
import { CuentaRegresiva } from './CuentaRegresiva';

import type { EstadoPractica, RespuestaEnviarRespuesta } from '../../tipos/retos';

import estilos from './TiempoReto.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsTiempoReto {
	// null en entrenamiento.
	tiempoLimiteSeg: number | null;
	estado: EstadoPractica;
	respuesta: RespuestaEnviarRespuesta | null;
	alAgotarse: () => void;
}

export function TiempoReto({ tiempoLimiteSeg, estado, respuesta, alAgotarse }: PropsTiempoReto) {
	if (tiempoLimiteSeg === null) {
		return <ContadorTiempo estaCorriendo={respuesta === null} />;
	}
	if (respuesta === null) {
		return (
			<CuentaRegresiva
				tiempoLimiteSeg={tiempoLimiteSeg}
				estaCorriendo={estado === 'pregunta'}
				alAgotarse={alAgotarse}
			/>
		);
	}
	if (respuesta.resultado === 'tiempo_agotado') {
		return <p className={estilos.respondido}>{TEXTOS.tiempoAgotado}</p>;
	}
	return (
		<p className={estilos.respondido}>
			{`${TEXTOS.respondisteEn} ${formatearTiempo(respuesta.tiempoEmpleadoSeg)}`}
		</p>
	);
}
