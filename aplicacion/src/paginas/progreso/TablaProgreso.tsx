/**
 * @file TablaProgreso.tsx
 * @description Temas practicados de una materia con su dificultad, sus aciertos y sus retos.
 * @requerimientos RF-17 | HU-23
 */
import { IndicadorDificultad } from '../../componentes/base/IndicadorDificultad';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { describirTema } from '../../logica/describirTema';
import { escribirAciertos } from '../../logica/escribirAciertos';

import type { Tema } from '../../tipos/catalogo';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './TablaProgreso.module.css';

const TEXTOS = TEXTOS_INTERFAZ.progreso;

interface PropsTablaProgreso {
	// En el orden de la materia.
	temas: Tema[];
	temasUsuario: TemaUsuario[];
}

export function TablaProgreso({ temas, temasUsuario }: PropsTablaProgreso) {
	return (
		<table className={estilos.tabla}>
			<thead>
				<tr>
					<th>{TEXTOS.columnaTema}</th>
					<th>{TEXTOS.columnaDificultad}</th>
					<th className={estilos.numero}>{TEXTOS.columnaAciertos}</th>
					<th className={estilos.numero}>{TEXTOS.columnaRetos}</th>
				</tr>
			</thead>
			<tbody>
				{temas.map((tema) => (
					<FilaProgreso
						key={tema.id}
						nombre={tema.nombre}
						temaUsuario={temasUsuario.find((practicado) => practicado.temaId === tema.id)}
					/>
				))}
			</tbody>
		</table>
	);
}

interface PropsFilaProgreso {
	nombre: string;
	temaUsuario?: TemaUsuario;
}

function FilaProgreso({ nombre, temaUsuario }: PropsFilaProgreso) {
	// Los temas sin práctica solo se cuentan debajo de la tabla.
	if (temaUsuario === undefined) {
		return null;
	}

	const descripcion = describirTema(temaUsuario);
	return (
		<tr className={estilos.fila}>
			<td>{nombre}</td>
			<td>
				<IndicadorDificultad dificultad={descripcion.dificultad} />
			</td>
			<td className={estilos.numero}>{escribirAciertos(descripcion)}</td>
			<td className={estilos.numero}>{descripcion.retos}</td>
		</tr>
	);
}
