/**
 * @file CampoEdicion.tsx
 * @description Título de un campo de Editar reto, con una nota opcional a la derecha, y el campo debajo.
 * @requerimientos RF-18 | HU-29
 */
import estilos from './CampoEdicion.module.css';

import type { ReactNode } from 'react';

interface PropsCampoEdicion {
	titulo: string;
	nota?: string;
	children: ReactNode;
}

export function CampoEdicion({ titulo, nota = '', children }: PropsCampoEdicion) {
	return (
		<section className={estilos.campo}>
			<div className={estilos.encabezado}>
				<h2 className={estilos.titulo}>{titulo}</h2>
				<span className={estilos.nota}>{nota}</span>
			</div>
			{children}
		</section>
	);
}
