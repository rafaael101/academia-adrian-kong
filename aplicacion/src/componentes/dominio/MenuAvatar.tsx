/**
 * @file MenuAvatar.tsx
 * @description Avatar de la barra superior; al pulsarlo abre un menú con el nombre, el correo y Cerrar sesión.
 * @requerimientos RF-03, RI-06 | HU-01
 */
import { useState } from 'react';

import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import estilos from './MenuAvatar.module.css';

interface PropsMenuAvatar {
	nombre: string;
	correo: string;
	alCerrarSesion: () => void;
}

export function MenuAvatar({ nombre, correo, alCerrarSesion }: PropsMenuAvatar) {
	const [estaAbierto, setEstaAbierto] = useState(false);

	function manejarPulsacion() {
		setEstaAbierto(!estaAbierto);
	}

	return (
		<div className={estilos.contenedor}>
			<button
				type="button"
				className={estilos.avatar}
				aria-label={nombre}
				aria-expanded={estaAbierto}
				onClick={manejarPulsacion}
			>
				<img className={estilos.imagenAvatar} src="/iconos/usuario.svg" alt="" />
			</button>
			{estaAbierto && (
				<div className={estilos.menu}>
					<div className={estilos.datos}>
						<p className={estilos.nombre}>{nombre}</p>
						<p className={estilos.correo}>{correo}</p>
					</div>
					<button type="button" className={estilos.opcion} onClick={alCerrarSesion}>
						<img className={estilos.icono} src="/iconos/cerrar-sesion.svg" alt="" />
						{TEXTOS_INTERFAZ.sesion.cerrarSesion}
					</button>
				</div>
			)}
		</div>
	);
}
