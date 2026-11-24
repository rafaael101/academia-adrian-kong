/**
 * @file FilaMateriaDocente.tsx
 * @description Fila de una materia del docente con su área y los conteos de sus retos; lleva a sus retos.
 * @requerimientos RF-43 | HU-29
 */
import { Link } from 'react-router';

import { NombreArea } from '../../componentes/dominio/NombreArea';
import { RecuadroArea } from '../../componentes/dominio/RecuadroArea';
import { crearRutaRetosMateria } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { escribirConteo } from '../../logica/escribirConteo';

import type { MateriaDocente } from '../../tipos/docente';

import estilos from './FilaMateriaDocente.module.css';

const TEXTOS = TEXTOS_INTERFAZ.misMaterias;

interface PropsFilaMateriaDocente {
	materiaDocente: MateriaDocente;
}

export function FilaMateriaDocente({ materiaDocente }: PropsFilaMateriaDocente) {
	const { materia, conteo } = materiaDocente;
	const semestre = materia.optativa ? TEXTOS.optativa : `${materia.semestre}${TEXTOS.sufijoSemestre}`;
	const temas = escribirConteo(materia.totalTemas, TEXTOS.tema, TEXTOS.temas);

	return (
		<Link to={crearRutaRetosMateria(materia.id)} className={estilos.fila}>
			<div className={estilos.recuadro}>
				<RecuadroArea areaId={materia.areaId} materiaId={materia.id} />
			</div>
			<div className={estilos.datos}>
				<h2 className={estilos.nombre}>{materia.nombre}</h2>
				<NombreArea areaId={materia.areaId} detalle={` · ${semestre} · ${temas}`} />
			</div>
			<p className={estilos.conteo}>
				<span className={estilos.numero}>{conteo.total}</span>
				<span className={estilos.leyenda}>{TEXTOS.publicados}</span>
			</p>
			<p className={estilos.conteo}>
				<span className={estilos.revisados}>{conteo.revisados}</span>
				<span className={estilos.leyenda}>{TEXTOS.revisados}</span>
			</p>
			<p className={estilos.conteo}>
				<span className={estilos.numero}>{conteo.sinRevisar}</span>
				<span className={estilos.leyenda}>{TEXTOS.sinRevisar}</span>
			</p>
			<img className={estilos.flecha} src="/iconos/flecha-derecha.svg" alt="" />
		</Link>
	);
}
