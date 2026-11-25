/**
 * @file ContenidoMateria.tsx
 * @description Encabezado de la materia, sus unidades en acordeón con las casillas de los temas y el panel de la
 * práctica. Empiezan abiertas la primera unidad y las de los temas precargados.
 * @requerimientos RF-05, RF-06, RF-44, RC-10 | HU-05, HU-06, HU-07
 */
import { useState } from 'react';

import { Migas } from '../../componentes/base/Migas';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { alternarTema, crearSeleccion } from '../../logica/configurarPractica';
import { EncabezadoMateria } from './EncabezadoMateria';
import { PanelPractica } from './PanelPractica';
import { UnidadMateria } from './UnidadMateria';

import type { Materia, Tema } from '../../tipos/catalogo';
import type { UltimaPractica } from '../../tipos/practica';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './ContenidoMateria.module.css';

interface PropsContenidoMateria {
	materia: Materia;
	temas: Tema[];
	practica: UltimaPractica | null;
	temasUsuario: TemaUsuario[];
}

export function ContenidoMateria({ materia, temas, practica, temasUsuario }: PropsContenidoMateria) {
	const seleccionInicial = crearSeleccion(temas, practica);
	const [temaIds, setTemaIds] = useState(seleccionInicial.temaIds);
	const [unidadesAbiertas, setUnidadesAbiertas] = useState(obtenerUnidadesIniciales(materia, temas, temaIds));
	const [debeElegirTema, setDebeElegirTema] = useState(false);

	function manejarUnidad(unidadId: string) {
		if (unidadesAbiertas.includes(unidadId)) {
			setUnidadesAbiertas(unidadesAbiertas.filter((abierta) => abierta !== unidadId));
			return;
		}
		setUnidadesAbiertas([...unidadesAbiertas, unidadId]);
	}

	function manejarTema(tema: Tema) {
		setTemaIds(alternarTema(temas, temaIds, tema));
		setDebeElegirTema(false);
	}

	return (
		<div className={estilos.pagina}>
			<div className={estilos.principal}>
				<Migas texto={TEXTOS_INTERFAZ.materia.migas} destino={RUTAS.materias} />
				<EncabezadoMateria materia={materia} temasUsuario={temasUsuario} />
				<div className={estilos.unidades}>
					{materia.unidades.map((unidad) => (
						<UnidadMateria
							key={unidad.id}
							unidad={unidad}
							temas={temas.filter((tema) => tema.unidadId === unidad.id)}
							temaIds={temaIds}
							temasUsuario={temasUsuario}
							estaAbierta={unidadesAbiertas.includes(unidad.id)}
							alPulsar={() => manejarUnidad(unidad.id)}
							alPulsarTema={manejarTema}
						/>
					))}
				</div>
			</div>
			<PanelPractica
				materiaId={materia.id}
				temasElegidos={temas.filter((tema) => temaIds.includes(tema.id))}
				seleccionInicial={seleccionInicial}
				debeElegirTema={debeElegirTema}
				alFaltarTema={() => setDebeElegirTema(true)}
			/>
		</div>
	);
}

function obtenerUnidadesIniciales(materia: Materia, temas: Tema[], temaIds: string[]): string[] {
	const unidades = [materia.unidades[0].id];
	for (const tema of temas) {
		if (temaIds.includes(tema.id) && !unidades.includes(tema.unidadId)) {
			unidades.push(tema.unidadId);
		}
	}
	return unidades;
}
