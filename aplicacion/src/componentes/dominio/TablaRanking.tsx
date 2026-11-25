/**
 * @file TablaRanking.tsx
 * @description Tabla de solo lectura con los lugares del ranking y la fila propia resaltada.
 * @requerimientos RF-27, RF-31, RC-06 | HU-25, HU-26
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { FilaRanking } from '../../tipos/ranking';

import estilos from './TablaRanking.module.css';

const TEXTOS = TEXTOS_INTERFAZ.ranking;

interface PropsTablaRanking {
	filas: FilaRanking[];
	// null si el estudiante no tiene AK Points en la semana.
	lugarPropio: number | null;
}

export function TablaRanking({ filas, lugarPropio }: PropsTablaRanking) {
	return (
		<table className={estilos.tabla}>
			<thead>
				<tr>
					<th className={estilos.lugar}>{TEXTOS.columnaLugar}</th>
					<th>{TEXTOS.columnaEstudiante}</th>
					<th className={estilos.puntos}>{TEXTOS.columnaPuntos}</th>
				</tr>
			</thead>
			<tbody>
				{filas.map((fila) => (
					<tr key={fila.lugar} className={fila.lugar === lugarPropio ? estilos.filaPropia : estilos.fila}>
						<td className={estilos.lugar}>{fila.lugar}</td>
						<td>
							{fila.lugar === lugarPropio ? `${TEXTOS.tu} (${fila.nombre})` : fila.nombre}
							{fila.anonimo && <span className={estilos.anonimo}>{TEXTOS.anonimo}</span>}
						</td>
						<td className={estilos.puntos}>{fila.akPoints}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
