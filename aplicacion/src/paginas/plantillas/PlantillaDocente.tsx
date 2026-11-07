/**
 * @file PlantillaDocente.tsx
 * @description Arma la barra superior del docente y envuelve a sus pantallas.
 * @requerimientos RF-03, RI-06 | HU-02
 */
import { MenuAvatar } from '../../componentes/dominio/MenuAvatar';
import { BarraSuperior } from '../../componentes/dominio/BarraSuperior';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useSesion } from '../../hooks/useSesion';

import type { ReactNode } from 'react';

interface PropsPlantillaDocente {
	children?: ReactNode;
}

const PESTANIAS = [{ texto: TEXTOS_INTERFAZ.barraDocente.materias, ruta: RUTAS.misMaterias }];

export function PlantillaDocente({ children }: PropsPlantillaDocente) {
	const { usuario, cerrarSesion } = useSesion();

	return (
		<>
			<BarraSuperior destinoLogo={RUTAS.misMaterias} pestanias={PESTANIAS}>
				{usuario !== null && (
					<MenuAvatar nombre={usuario.nombre} correo={usuario.correo} alCerrarSesion={cerrarSesion} />
				)}
			</BarraSuperior>
			<main>{children}</main>
		</>
	);
}
