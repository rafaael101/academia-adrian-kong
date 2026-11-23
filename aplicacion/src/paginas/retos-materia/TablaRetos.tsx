/**
 * @file TablaRetos.tsx
 * @description Tabla de los retos de un tema: enunciado, formato y modalidad, dificultad, estado y "Editar".
 * @requerimientos RF-43 | HU-29
 */
import { Link } from 'react-router';

import { Etiqueta } from '../../componentes/base/Etiqueta';
import { IndicadorDificultad } from '../../componentes/base/IndicadorDificultad';
import { crearRutaRetosMateria } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { RetoDocente } from '../../tipos/docente';

import estilos from './TablaRetos.module.css';

const TEXTOS = TEXTOS_INTERFAZ.retosMateria;

interface PropsTablaRetos {
	retos: RetoDocente[];
}

export function TablaRetos({ retos }: PropsTablaRetos) {
	return (
		<table className={estilos.tabla}>
			<thead>
				<tr>
					<th className={estilos.reto}>{TEXTOS.columnaReto}</th>
					<th className={estilos.formato}>{TEXTOS.columnaFormato}</th>
					<th className={estilos.dificultad}>{TEXTOS.columnaDificultad}</th>
					<th className={estilos.estado}>{TEXTOS.columnaEstado}</th>
					<th className={estilos.accion} />
				</tr>
			</thead>
			<tbody>
				{retos.map((reto) => (
					<tr key={reto.id} className={estilos.fila}>
						<td className={estilos.celdaReto}>
							<p className={estilos.enunciado}>{reto.enunciado}</p>
						</td>
						<td>
							<p>{TEXTOS.formatos[reto.formato]}</p>
							<p className={estilos.modalidad}>{TEXTOS.modalidades[reto.modalidad]}</p>
						</td>
						<td>
							<IndicadorDificultad dificultad={reto.dificultad} />
						</td>
						<td>
							<Etiqueta esVerde={reto.estado === 'revisado'}>{TEXTOS.estados[reto.estado]}</Etiqueta>
						</td>
						<td className={estilos.accion}>
							<Link
								to={`${crearRutaRetosMateria(reto.materiaId)}/retos/${reto.id}/editar`}
								className={estilos.editar}
							>
								{TEXTOS.editar}
							</Link>
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
