/**
 * @file FilaTema.tsx
 * @description Fila de un tema con su casilla. Si no tiene retos, se ve deshabilitada y lo avisa.
 * @requerimientos RF-05, RF-06, RC-10 | HU-05, HU-06
 */
import { Casilla } from '../../componentes/base/Casilla';
import { IndicadorDificultad } from '../../componentes/base/IndicadorDificultad';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { describirTema } from '../../logica/describirTema';
import { escribirAciertos } from '../../logica/escribirAciertos';
import { tieneRetos } from '../../logica/tieneRetos';

import type { Tema } from '../../tipos/catalogo';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './FilaTema.module.css';

const TEXTOS = TEXTOS_INTERFAZ.materia;

interface PropsFilaTema {
	tema: Tema;
	// Sin este dato, el tema no tiene práctica.
	temaUsuario?: TemaUsuario;
	estaElegido: boolean;
	alPulsar: () => void;
}

export function FilaTema({ tema, temaUsuario, estaElegido, alPulsar }: PropsFilaTema) {
	const estaHabilitado = tieneRetos(tema);

	return (
		<tr className={obtenerClase(estaHabilitado, estaElegido)}>
			<td className={estilos.casilla}>
				<Casilla
					nombre={tema.nombre}
					estaMarcada={estaElegido}
					estaDeshabilitada={!estaHabilitado}
					alCambiar={alPulsar}
				/>
			</td>
			<td className={estilos.nombre}>{tema.nombre}</td>
			{temaUsuario === undefined && (
				<>
					<td>{TEXTOS.sinDato}</td>
					<td className={estilos.aciertos}>
						{estaHabilitado ? TEXTOS_INTERFAZ.catalogo.sinPractica : TEXTOS.sinRetos}
					</td>
					<td className={estilos.retos}>{TEXTOS.sinDato}</td>
				</>
			)}
			{temaUsuario !== undefined && <CeldasProgreso temaUsuario={temaUsuario} />}
		</tr>
	);
}

interface PropsCeldasProgreso {
	temaUsuario: TemaUsuario;
}

function CeldasProgreso({ temaUsuario }: PropsCeldasProgreso) {
	const descripcion = describirTema(temaUsuario);
	return (
		<>
			<td>
				<IndicadorDificultad dificultad={descripcion.dificultad} />
			</td>
			<td className={estilos.aciertos}>{escribirAciertos(descripcion)}</td>
			<td className={estilos.retos}>{descripcion.retos}</td>
		</>
	);
}

function obtenerClase(estaHabilitado: boolean, estaElegido: boolean): string {
	if (!estaHabilitado) {
		return `${estilos.fila} ${estilos.deshabilitada}`;
	}
	if (estaElegido) {
		return `${estilos.fila} ${estilos.elegida}`;
	}
	return estilos.fila;
}
