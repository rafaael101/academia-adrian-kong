/**
 * @file PlantillaEstudiante.tsx
 * @description Arma la barra superior del estudiante y envuelve a sus pantallas.
 * @requerimientos RF-03, RI-06 | HU-01, HU-05
 */
import { useLocation } from 'react-router';

import { Boton } from '../../componentes/base/Boton';
import { IndicadoresBarra } from '../../componentes/dominio/IndicadoresBarra';
import { MenuAvatar } from '../../componentes/dominio/MenuAvatar';
import { BarraSuperior } from '../../componentes/dominio/BarraSuperior';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useDatosJuego } from '../../hooks/useDatosJuego';
import { useSesion } from '../../hooks/useSesion';

import type { ReactNode } from 'react';

interface PropsPlantillaEstudiante {
	children?: ReactNode;
}

export function PlantillaEstudiante({ children }: PropsPlantillaEstudiante) {
	const { usuario, cerrarSesion } = useSesion();
	const { pathname } = useLocation();
	const juego = useDatosJuego();

	const estaEnMaterias = pathname.startsWith(RUTAS.materias);
	const pestanias = [
		{ texto: TEXTOS_INTERFAZ.barraEstudiante.inicio, ruta: RUTAS.inicio, estaActiva: estaEnMaterias },
		{ texto: TEXTOS_INTERFAZ.barraEstudiante.progreso, ruta: RUTAS.progreso },
		{ texto: TEXTOS_INTERFAZ.barraEstudiante.ranking, ruta: RUTAS.ranking },
	];

	return (
		<>
			<BarraSuperior destinoLogo={RUTAS.inicio} pestanias={pestanias}>
				{juego.estado === 'error' && (
					<Boton variante="texto" alPulsar={juego.reintentar}>
						{TEXTOS_INTERFAZ.barraEstudiante.reintentar}
					</Boton>
				)}
				{juego.estado === 'con_datos' && juego.datos !== null && <IndicadoresBarra datosJuego={juego.datos} />}
				{usuario !== null && (
					<MenuAvatar nombre={usuario.nombre} correo={usuario.correo} alCerrarSesion={cerrarSesion} />
				)}
			</BarraSuperior>
			<main>{children}</main>
		</>
	);
}
