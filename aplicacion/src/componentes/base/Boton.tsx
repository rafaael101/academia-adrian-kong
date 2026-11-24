/**
 * @file Boton.tsx
 * @description Botón de la guía de estilo, con sus variantes secundario (borde) y texto (enlace).
 * @requerimientos RI-05 | transversal
 */
import estilos from './Boton.module.css';

import type { ReactNode } from 'react';

interface PropsBoton {
	variante: 'secundario' | 'texto';
	alPulsar: () => void;
	children: ReactNode;
}

export function Boton({ variante, alPulsar, children }: PropsBoton) {
	return (
		<button type="button" className={estilos[variante]} onClick={alPulsar}>
			{children}
		</button>
	);
}
