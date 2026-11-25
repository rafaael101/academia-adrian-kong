/**
 * @file AcordeonRetos.tsx
 * @description Unidades y temas de la materia con sus conteos. Empieza abierta la primera unidad o, al volver de
 * guardar, la unidad y el tema del reto guardado.
 * @requerimientos RF-43 | HU-29
 */
import { useState } from 'react';

import { contarRetos } from '../../logica/contarRetos';
import { TemaRetos } from './TemaRetos';
import { UnidadRetos } from './UnidadRetos';

import type { Materia, Tema } from '../../tipos/catalogo';
import type { FiltroEstados, RetoDocente } from '../../tipos/docente';

import estilos from './AcordeonRetos.module.css';

interface PropsAcordeonRetos {
	materia: Materia;
	temas: Tema[];
	retos: RetoDocente[];
	filtro: FiltroEstados;
	temaGuardado: string | null;
}

export function AcordeonRetos({ materia, temas, retos, filtro, temaGuardado }: PropsAcordeonRetos) {
	const [unidadesAbiertas, setUnidadesAbiertas] = useState([obtenerUnidadInicial(materia, temas, temaGuardado)]);
	const [temasAbiertos, setTemasAbiertos] = useState<string[]>(temaGuardado === null ? [] : [temaGuardado]);

	return (
		<div className={estilos.unidades}>
			{materia.unidades.map((unidad) => {
				const temasUnidad = temas.filter((tema) => tema.unidadId === unidad.id);
				const retosUnidad = retos.filter((reto) => reto.unidadId === unidad.id);
				return (
					<UnidadRetos
						key={unidad.id}
						unidad={unidad}
						totalTemas={temasUnidad.length}
						conteo={contarRetos(retosUnidad)}
						estaAbierta={unidadesAbiertas.includes(unidad.id)}
						alPulsar={() => setUnidadesAbiertas(alternar(unidadesAbiertas, unidad.id))}
					>
						{temasUnidad.map((tema) => (
							<TemaRetos
								key={tema.id}
								tema={tema}
								retos={retosUnidad.filter((reto) => reto.temaId === tema.id)}
								filtro={filtro}
								estaAbierto={temasAbiertos.includes(tema.id)}
								alPulsar={() => setTemasAbiertos(alternar(temasAbiertos, tema.id))}
							/>
						))}
					</UnidadRetos>
				);
			})}
		</div>
	);
}

function obtenerUnidadInicial(materia: Materia, temas: Tema[], temaGuardado: string | null): string {
	const tema = temas.find((opcion) => opcion.id === temaGuardado);
	if (tema === undefined) {
		return materia.unidades[0].id;
	}
	return tema.unidadId;
}

// Quita el ID si ya está en la lista y lo agrega si no está: así se abre o se cierra.
function alternar(abiertos: string[], id: string): string[] {
	if (abiertos.includes(id)) {
		return abiertos.filter((abierto) => abierto !== id);
	}
	return [...abiertos, id];
}
