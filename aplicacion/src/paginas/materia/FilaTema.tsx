/**
 * @file FilaTema.tsx
 * @description Fila de un tema. Si no tiene retos, se ve deshabilitada y lo avisa.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { tieneRetos } from '../../logica/tieneRetos';

import type { Tema } from '../../tipos/catalogo';

import estilos from './FilaTema.module.css';

const TEXTOS = TEXTOS_INTERFAZ.materia;

interface PropsFilaTema {
	tema: Tema;
}

export function FilaTema({ tema }: PropsFilaTema) {
	const estaHabilitado = tieneRetos(tema);

	return (
		<tr className={estaHabilitado ? estilos.fila : estilos.filaDeshabilitada}>
			<td />
			<td className={estilos.nombre}>{tema.nombre}</td>
			<td>{TEXTOS.sinDato}</td>
			<td className={estilos.aciertos}>
				{estaHabilitado ? TEXTOS_INTERFAZ.catalogo.sinPractica : TEXTOS.sinRetos}
			</td>
			<td className={estilos.retos}>{TEXTOS.sinDato}</td>
		</tr>
	);
}
