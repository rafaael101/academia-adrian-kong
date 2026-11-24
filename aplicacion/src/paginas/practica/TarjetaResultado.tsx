/**
 * @file TarjetaResultado.tsx
 * @description Retroalimentación de un reto: resultado, argumentación y concepto.
 * @requerimientos RF-10, RF-11 | HU-09, HU-10
 */
import { Boton } from '../../componentes/base/Boton';
import { LETRAS_OPCIONES } from '../../constantes/reglasJuego';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { Modo } from '../../tipos/practica';
import type { RespuestaEnviarRespuesta } from '../../tipos/retos';

import estilos from './TarjetaResultado.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsTarjetaResultado {
	modo: Modo;
	respuesta: RespuestaEnviarRespuesta;
	alTerminar: () => void;
	alSiguiente: () => void;
}

export function TarjetaResultado({ modo, respuesta, alTerminar, alSiguiente }: PropsTarjetaResultado) {
	const esAcierto = respuesta.resultado === 'acierto';

	return (
		<aside className={estilos.tarjeta} role="status">
			<div className={esAcierto ? estilos.encabezadoAcierto : estilos.encabezadoError}>
				<span className={estilos.icono}>
					<img src={esAcierto ? '/iconos/palomita-clara.svg' : '/iconos/foco.svg'} alt="" />
				</span>
				<div>
					<h2 className={estilos.titulo}>{esAcierto ? TEXTOS.aciertoTitulo : TEXTOS.errorTitulo}</h2>
					<p className={estilos.detalle}>{escribirDetalle(respuesta)}</p>
				</div>
			</div>

			<div className={estilos.cuerpo}>
				<h3 className={estilos.seccion}>{TEXTOS.porQue}</h3>
				<p className={estilos.argumentacion}>{respuesta.argumentacion}</p>
				<h3 className={estilos.seccion}>{esAcierto ? TEXTOS.concepto : TEXTOS.conceptoReforzar}</h3>
				<p className={estilos.concepto}>{respuesta.concepto}</p>
				{modo === 'entrenamiento' && <p className={estilos.nota}>{TEXTOS.notaEntrenamiento}</p>}
			</div>

			<div className={estilos.pie}>
				<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
				<div className={estilos.botones}>
					<Boton variante="secundario" alPulsar={alTerminar}>
						{TEXTOS.terminar}
					</Boton>
					<Boton variante="primario" alPulsar={alSiguiente}>
						{TEXTOS.siguiente}
					</Boton>
				</div>
			</div>
		</aside>
	);
}

function escribirDetalle(respuesta: RespuestaEnviarRespuesta): string {
	const letraCorrecta = LETRAS_OPCIONES[respuesta.indiceCorrecto];
	if (respuesta.opcionElegida === null) {
		return `${TEXTOS.laCorrecta} ${letraCorrecta}.`;
	}
	const elegiste = `${TEXTOS.elegiste} ${LETRAS_OPCIONES[respuesta.opcionElegida]}.`;
	if (respuesta.resultado === 'acierto') {
		return elegiste;
	}
	return `${elegiste} ${TEXTOS.laCorrecta} ${letraCorrecta}.`;
}
