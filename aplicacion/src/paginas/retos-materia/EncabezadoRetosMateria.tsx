/**
 * @file EncabezadoRetosMateria.tsx
 * @description Encabezado de Retos de la materia: el recuadro del área, el semestre, el nombre y los conteos de retos.
 * @requerimientos RF-43 | HU-29
 */
import { NombreArea } from '../../componentes/dominio/NombreArea';
import { RecuadroArea } from '../../componentes/dominio/RecuadroArea';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { escribirConteo } from '../../logica/escribirConteo';

import type { Materia } from '../../tipos/catalogo';
import type { ConteoRetos } from '../../tipos/docente';

import estilos from './EncabezadoRetosMateria.module.css';

const TEXTOS = TEXTOS_INTERFAZ.retosMateria;
const TEXTOS_MATERIA = TEXTOS_INTERFAZ.misMaterias;

interface PropsEncabezadoRetosMateria {
	materia: Materia;
	conteo: ConteoRetos;
}

export function EncabezadoRetosMateria({ materia, conteo }: PropsEncabezadoRetosMateria) {
	const semestre = materia.optativa ? TEXTOS_MATERIA.optativa : `${materia.semestre}${TEXTOS_MATERIA.sufijoSemestre}`;
	const retos = escribirConteo(conteo.total, TEXTOS.reto, TEXTOS.retos);
	const revisados = escribirConteo(conteo.revisados, TEXTOS.revisado, TEXTOS.revisados);
	const conteos = `${retos} · ${revisados} · ${conteo.sinRevisar} ${TEXTOS.sinRevisar}`;

	return (
		<header className={estilos.encabezado}>
			<div className={estilos.recuadro}>
				<RecuadroArea areaId={materia.areaId} materiaId={materia.id} />
			</div>
			<div className={estilos.textos}>
				<NombreArea areaId={materia.areaId} detalle={` · ${semestre}`} />
				<h1 className={estilos.nombre}>{materia.nombre}</h1>
				<p className={estilos.conteos}>{conteos}</p>
			</div>
		</header>
	);
}
