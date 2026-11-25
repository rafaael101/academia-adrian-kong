/**
 * @file FilaMateria.tsx
 * @description Fila de una materia con su área y su número de temas; lleva a la pantalla Materia.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { Link } from 'react-router';

import { NombreArea } from '../../componentes/dominio/NombreArea';
import { RecuadroArea } from '../../componentes/dominio/RecuadroArea';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularProgresoMateria } from '../../logica/calcularProgresoMateria';
import { escribirConteo } from '../../logica/escribirConteo';

import type { Materia } from '../../tipos/catalogo';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './FilaMateria.module.css';

const TEXTOS = TEXTOS_INTERFAZ.catalogo;

interface PropsFilaMateria {
	materia: Materia;
	temasUsuario: TemaUsuario[];
}

export function FilaMateria({ materia, temasUsuario }: PropsFilaMateria) {
	const progreso = calcularProgresoMateria(temasUsuario, materia);
	const tienePractica = progreso.temasPracticados > 0;
	const totalTemas = escribirConteo(materia.totalTemas, TEXTOS.tema, TEXTOS.temas);
	const temasDificil = `${progreso.temasDificil} ${TEXTOS.de} ${progreso.totalTemas} ${TEXTOS.temasDificil}`;

	return (
		<Link to={`${RUTAS.materias}/${materia.id}`} className={estilos.fila}>
			<div className={estilos.recuadro}>
				<RecuadroArea areaId={materia.areaId} materiaId={materia.id} />
			</div>
			<div className={estilos.datos}>
				<h2 className={estilos.nombre}>{materia.nombre}</h2>
				<NombreArea areaId={materia.areaId} />
			</div>
			<p className={estilos.temas}>{tienePractica ? temasDificil : totalTemas}</p>
			<p className={estilos.practica}>
				{tienePractica ? `${progreso.akPoints} ${TEXTOS.akPoints}` : TEXTOS.sinPractica}
			</p>
			<img className={estilos.flecha} src="/iconos/flecha-derecha.svg" alt="" />
		</Link>
	);
}
