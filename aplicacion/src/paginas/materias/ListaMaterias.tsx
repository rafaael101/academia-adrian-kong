/**
 * @file ListaMaterias.tsx
 * @description Pestañas de semestre y las filas de la pestaña elegida. Abre en la pestaña del semestre del estudiante.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { useState } from 'react';

import { Migas } from '../../componentes/base/Migas';
import { Pestanias } from '../../componentes/base/Pestanias';
import { SEMESTRES } from '../../constantes/reglasJuego';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { FilaMateria } from './FilaMateria';

import type { Materia } from '../../tipos/catalogo';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './ListaMaterias.module.css';

const TEXTOS = TEXTOS_INTERFAZ.materias;
const ID_OPTATIVAS = 'optativas';

const OPCIONES = SEMESTRES.map((semestre) => ({ id: String(semestre), texto: `${semestre}${TEXTOS.sufijoPestania}` }));
OPCIONES.push({ id: ID_OPTATIVAS, texto: TEXTOS.optativas });

interface PropsListaMaterias {
	semestre: number;
	materias: Materia[];
	temasUsuario: TemaUsuario[];
}

export function ListaMaterias({ semestre, materias, temasUsuario }: PropsListaMaterias) {
	const [pestania, setPestania] = useState(String(semestre));

	const materiasVisibles = materias.filter((materia) => obtenerPestania(materia) === pestania);

	return (
		<div className={estilos.pagina}>
			<Migas texto={TEXTOS.migas} destino={RUTAS.inicio} />
			<h1 className={estilos.titulo}>{TEXTOS.titulo}</h1>
			<p className={estilos.subtitulo}>{TEXTOS.subtitulo}</p>
			<Pestanias opciones={OPCIONES} elegida={pestania} alElegir={setPestania} />
			<div className={estilos.filas}>
				{materiasVisibles.map((materia) => (
					<FilaMateria key={materia.id} materia={materia} temasUsuario={temasUsuario} />
				))}
			</div>
		</div>
	);
}

function obtenerPestania(materia: Materia): string {
	if (materia.optativa) {
		return ID_OPTATIVAS;
	}
	return String(materia.semestre);
}
