/**
 * @file TarjetaResultado.tsx
 * @description Retroalimentación de un reto: resultado, argumentación y concepto.
 * @requerimientos RF-10, RF-11, RF-22 | HU-09, HU-10, HU-11
 */
import { useState } from 'react';

import { Boton } from '../../componentes/base/Boton';
import { LETRAS_OPCIONES } from '../../constantes/reglasJuego';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import { FranjaJuego } from './FranjaJuego';
import { LogroNivel } from './LogroNivel';

import type { Modo } from '../../tipos/practica';
import type { RespuestaEnviarRespuesta, ResultadoIntento } from '../../tipos/retos';

import estilos from './TarjetaResultado.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsTarjetaResultado {
	modo: Modo;
	respuesta: RespuestaEnviarRespuesta;
	alTerminar: () => void;
	alSiguiente: () => void;
}

// Lo que cambia en el encabezado de la tarjeta según el resultado.
interface VarianteTarjeta {
	clase: string;
	icono: string;
	titulo: string;
}

export function TarjetaResultado({ modo, respuesta, alTerminar, alSiguiente }: PropsTarjetaResultado) {
	const [tieneLogroAbierto, setTieneLogroAbierto] = useState(respuesta.subioNivel);
	const variante = obtenerVariante(respuesta.resultado);
	const esAcierto = respuesta.resultado === 'acierto';

	return (
		<aside className={estilos.tarjeta} role="status">
			<div className={variante.clase}>
				<span className={estilos.icono}>
					<img src={variante.icono} alt="" />
				</span>
				<div>
					<h2 className={estilos.titulo}>{variante.titulo}</h2>
					<p className={estilos.detalle}>{escribirDetalle(respuesta)}</p>
				</div>
			</div>

			{modo === 'normal' && esAcierto && <FranjaJuego respuesta={respuesta} />}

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

			{tieneLogroAbierto && (
				<LogroNivel
					akPointsTotal={respuesta.akPointsTotal}
					nivel={respuesta.nivel}
					alCerrar={() => setTieneLogroAbierto(false)}
				/>
			)}
		</aside>
	);
}

function obtenerVariante(resultado: ResultadoIntento): VarianteTarjeta {
	if (resultado === 'acierto') {
		return { clase: estilos.encabezadoAcierto, icono: '/iconos/palomita-clara.svg', titulo: TEXTOS.aciertoTitulo };
	}
	if (resultado === 'error') {
		return { clase: estilos.encabezadoError, icono: '/iconos/foco.svg', titulo: TEXTOS.errorTitulo };
	}
	return { clase: estilos.encabezadoAgotado, icono: '/iconos/reloj-claro.svg', titulo: TEXTOS.agotadoTitulo };
}

function escribirDetalle(respuesta: RespuestaEnviarRespuesta): string {
	const letraCorrecta = LETRAS_OPCIONES[respuesta.indiceCorrecto];
	if (respuesta.resultado === 'tiempo_agotado' || respuesta.opcionElegida === null) {
		return `${TEXTOS.agotadoDetalle} ${TEXTOS.laCorrecta} ${letraCorrecta}.`;
	}
	const elegiste = `${TEXTOS.elegiste} ${LETRAS_OPCIONES[respuesta.opcionElegida]}.`;
	if (respuesta.resultado === 'acierto') {
		return elegiste;
	}
	return `${elegiste} ${TEXTOS.laCorrecta} ${letraCorrecta}.`;
}
