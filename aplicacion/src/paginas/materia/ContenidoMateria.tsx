/**
 * @file ContenidoMateria.tsx
 * @description Encabezado de la materia y sus unidades en acordeón. Empieza con la primera unidad abierta.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { useState } from 'react';

import { Migas } from '../../componentes/base/Migas';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { EncabezadoMateria } from './EncabezadoMateria';
import { UnidadMateria } from './UnidadMateria';

import type { Materia, Tema } from '../../tipos/catalogo';

import estilos from './ContenidoMateria.module.css';

interface PropsContenidoMateria {
	materia: Materia;
	temas: Tema[];
}

export function ContenidoMateria({ materia, temas }: PropsContenidoMateria) {
	const [unidadesAbiertas, setUnidadesAbiertas] = useState([materia.unidades[0].id]);

	function manejarUnidad(unidadId: string) {
		if (unidadesAbiertas.includes(unidadId)) {
			setUnidadesAbiertas(unidadesAbiertas.filter((abierta) => abierta !== unidadId));
			return;
		}
		setUnidadesAbiertas([...unidadesAbiertas, unidadId]);
	}

	return (
		<div className={estilos.pagina}>
			<div className={estilos.principal}>
				<Migas texto={TEXTOS_INTERFAZ.materia.migas} destino={RUTAS.materias} />
				<EncabezadoMateria materia={materia} />
				<div className={estilos.unidades}>
					{materia.unidades.map((unidad) => (
						<UnidadMateria
							key={unidad.id}
							unidad={unidad}
							temas={temas.filter((tema) => tema.unidadId === unidad.id)}
							estaAbierta={unidadesAbiertas.includes(unidad.id)}
							alPulsar={() => manejarUnidad(unidad.id)}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
