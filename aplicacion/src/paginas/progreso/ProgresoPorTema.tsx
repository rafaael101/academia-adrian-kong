/**
 * @file ProgresoPorTema.tsx
 * @description Materias del estudiante en acordeón, con el progreso de sus temas.
 * @requerimientos RF-17 | HU-23
 */
import { useState } from 'react';

import { MateriaProgreso } from './MateriaProgreso';

import type { DatosProgreso } from '../../hooks/useProgreso';

import estilos from './ProgresoPorTema.module.css';

interface PropsProgresoPorTema {
	datosProgreso: DatosProgreso;
}

export function ProgresoPorTema({ datosProgreso }: PropsProgresoPorTema) {
	const { materiasPorTema, temasUsuario, temas } = datosProgreso;
	const [materiasAbiertas, setMateriasAbiertas] = useState(obtenerPrimeraAbierta(datosProgreso));

	function manejarMateria(materiaId: string) {
		if (materiasAbiertas.includes(materiaId)) {
			setMateriasAbiertas(materiasAbiertas.filter((abierta) => abierta !== materiaId));
			return;
		}
		setMateriasAbiertas([...materiasAbiertas, materiaId]);
	}

	return (
		<div className={estilos.materias}>
			{materiasPorTema.map((materia) => (
				<MateriaProgreso
					key={materia.id}
					materia={materia}
					temas={temas.filter((tema) => tema.materiaId === materia.id)}
					temasUsuario={temasUsuario.filter((tema) => tema.materiaId === materia.id)}
					estaAbierta={materiasAbiertas.includes(materia.id)}
					alPulsar={() => manejarMateria(materia.id)}
				/>
			))}
		</div>
	);
}

// La primera materia con práctica empieza abierta.
function obtenerPrimeraAbierta(datosProgreso: DatosProgreso): string[] {
	for (const materia of datosProgreso.materiasPorTema) {
		const tienePractica = datosProgreso.temasUsuario.some((tema) => tema.materiaId === materia.id);
		if (tienePractica) {
			return [materia.id];
		}
	}
	return [];
}
