/**
 * @file BarraSuperior.tsx
 * @description Barra superior con el logo, las pestañas del rol y, a la derecha, lo que reciba como contenido.
 * @requerimientos RI-06 | HU-01, HU-05
 */
import { Link, NavLink } from 'react-router';

import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import estilos from './BarraSuperior.module.css';

import type { ReactNode } from 'react';

interface Pestania {
	texto: string;
	ruta: string;
	// Para marcar la pestaña también en otras rutas, como Inicio en las materias.
	estaActiva?: boolean;
}

interface PropsBarraSuperior {
	destinoLogo: string;
	pestanias?: Pestania[];
	children: ReactNode;
}

export function BarraSuperior({ destinoLogo, pestanias = [], children }: PropsBarraSuperior) {
	return (
		<header className={estilos.barra}>
			<Link to={destinoLogo} className={estilos.logo}>
				<img className={estilos.platano} src="/imagenes/platano-chocolate.png" alt="" />
				<span className={estilos.marca}>
					<span className={estilos.academia}>{TEXTOS_INTERFAZ.marca.academia}</span>
					<span className={estilos.nombre}>{TEXTOS_INTERFAZ.marca.nombre}</span>
				</span>
			</Link>
			<nav className={estilos.pestanias}>
				{pestanias.map((pestania) => (
					<NavLink
						key={pestania.ruta}
						to={pestania.ruta}
						className={(enlace) =>
							enlace.isActive || pestania.estaActiva ? estilos.pestaniaActiva : estilos.pestania
						}
					>
						{pestania.texto}
					</NavLink>
				))}
			</nav>
			<div className={estilos.derecha}>{children}</div>
		</header>
	);
}
