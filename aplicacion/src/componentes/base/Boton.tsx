/**
 * @file Boton.tsx
 * @description Botón de la guía de estilo: primario (acento), secundario (borde) y texto (enlace).
 * @requerimientos RI-05 | transversal
 */
import estilos from './Boton.module.css';

import type { ReactNode } from 'react';

interface PropsBoton {
	variante: 'primario' | 'secundario' | 'texto';
	alPulsar: () => void;
	estaDeshabilitado?: boolean;
	children: ReactNode;
}

export function Boton({ variante, alPulsar, estaDeshabilitado = false, children }: PropsBoton) {
	return (
		<button type="button" className={estilos[variante]} disabled={estaDeshabilitado} onClick={alPulsar}>
			{children}
		</button>
	);
}
