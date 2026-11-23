/**
 * @file ProgresoPorArea.tsx
 * @description Progreso del estudiante en las 9 áreas.
 * @requerimientos RF-17, RC-06 | HU-23
 */
import { NombreArea } from '../../componentes/dominio/NombreArea';
import { AREAS } from '../../constantes/areas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularProgresoArea } from '../../logica/calcularProgresoArea';

import type { DatosProgreso } from '../../hooks/useProgreso';
import type { ResumenProgreso } from '../../tipos/progreso';

import estilos from './ProgresoPorArea.module.css';

const TEXTOS = TEXTOS_INTERFAZ.progreso;

interface PropsProgresoPorArea {
	datosProgreso: DatosProgreso;
}

export function ProgresoPorArea({ datosProgreso }: PropsProgresoPorArea) {
	const { perfil, materias, temasUsuario } = datosProgreso;

	return (
		<>
			<table className={estilos.tabla}>
				<thead>
					<tr>
						<th>{TEXTOS.columnaArea}</th>
						<th className={estilos.numero}>{TEXTOS.akPoints}</th>
						<th className={estilos.numero}>{TEXTOS.columnaTemasDificil}</th>
						<th className={estilos.numero}>{TEXTOS.columnaAciertos}</th>
					</tr>
				</thead>
				<tbody>
					{AREAS.map((area) => (
						<FilaArea
							key={area.id}
							areaId={area.id}
							esDeInteres={perfil.areasInteres.includes(area.id)}
							resumen={calcularProgresoArea(temasUsuario, materias, area.id)}
						/>
					))}
				</tbody>
			</table>
			<p className={estilos.nota}>{TEXTOS.notaArea}</p>
		</>
	);
}

interface PropsFilaArea {
	areaId: string;
	esDeInteres: boolean;
	resumen: ResumenProgreso;
}

function FilaArea({ areaId, esDeInteres, resumen }: PropsFilaArea) {
	const tienePractica = resumen.temasPracticados > 0;

	return (
		<tr className={estilos.fila}>
			<td>
				<NombreArea areaId={areaId} />
				{esDeInteres && <span className={estilos.interes}>{TEXTOS.teInteresa}</span>}
			</td>
			{!tienePractica && (
				<td className={estilos.numero} colSpan={3}>
					{TEXTOS.sinPractica}
				</td>
			)}
			{tienePractica && (
				<>
					<td className={estilos.numero}>{resumen.akPoints}</td>
					<td className={estilos.numero}>{`${resumen.temasDificil} ${TEXTOS.de} ${resumen.totalTemas}`}</td>
					<td className={estilos.numero}>
						{resumen.porcentaje === null ? TEXTOS.sinDato : `${resumen.porcentaje} %`}
					</td>
				</>
			)}
		</tr>
	);
}
