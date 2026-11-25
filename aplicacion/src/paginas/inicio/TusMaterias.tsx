/**
 * @file TusMaterias.tsx
 * @description Sección de Inicio con las materias del semestre del estudiante.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { Link } from 'react-router';

import { TarjetaMateria } from '../../componentes/dominio/TarjetaMateria';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { Materia } from '../../tipos/catalogo';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './TusMaterias.module.css';

const TEXTOS = TEXTOS_INTERFAZ.inicio;

interface PropsTusMaterias {
	semestre: number;
	materias: Materia[];
	temasUsuario: TemaUsuario[];
}

export function TusMaterias({ semestre, materias, temasUsuario }: PropsTusMaterias) {
	return (
		<section>
			<div className={estilos.encabezado}>
				<h2 className={estilos.titulo}>{`${TEXTOS.tusMaterias} ${semestre}${TEXTOS.sufijoSemestre}`}</h2>
				<Link to={RUTAS.materias}>{TEXTOS.verTodas}</Link>
			</div>
			<div className={estilos.tarjetas}>
				{materias.map((materia) => (
					<TarjetaMateria key={materia.id} materia={materia} temasUsuario={temasUsuario} />
				))}
			</div>
		</section>
	);
}
