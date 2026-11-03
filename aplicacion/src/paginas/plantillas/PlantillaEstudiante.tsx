/**
 * @file PlantillaEstudiante.tsx
 * @description Arma la barra superior del estudiante y envuelve a sus pantallas.
 * @requerimientos RF-03, RI-06 | HU-01
 */
import { MenuAvatar } from '../../componentes/dominio/MenuAvatar';
import { BarraSuperior } from '../../componentes/dominio/BarraSuperior';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useSesion } from '../../hooks/useSesion';

import type { ReactNode } from 'react';

interface PropsPlantillaEstudiante {
	children?: ReactNode;
}

const PESTANIAS = [
	{ texto: TEXTOS_INTERFAZ.barraEstudiante.inicio, ruta: RUTAS.inicio },
	{ texto: TEXTOS_INTERFAZ.barraEstudiante.progreso, ruta: RUTAS.progreso },
	{ texto: TEXTOS_INTERFAZ.barraEstudiante.ranking, ruta: RUTAS.ranking },
];

export function PlantillaEstudiante({ children }: PropsPlantillaEstudiante) {
	const { usuario, cerrarSesion } = useSesion();

	return (
		<>
			<BarraSuperior destinoLogo={RUTAS.inicio} pestanias={PESTANIAS}>
				{usuario !== null && (
					<MenuAvatar nombre={usuario.nombre} correo={usuario.correo} alCerrarSesion={cerrarSesion} />
				)}
			</BarraSuperior>
			<main>{children}</main>
		</>
	);
}
