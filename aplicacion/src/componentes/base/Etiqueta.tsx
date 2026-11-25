/**
 * @file Etiqueta.tsx
 * @description Etiqueta corta de un reto: su estado, formato, modalidad, dificultad o tiempo. "Revisado" va en verde.
 * @requerimientos RI-05 | transversal
 */
import estilos from './Etiqueta.module.css';

import type { ReactNode } from 'react';

interface PropsEtiqueta {
	esVerde?: boolean;
	children: ReactNode;
}

export function Etiqueta({ esVerde = false, children }: PropsEtiqueta) {
	return <span className={esVerde ? estilos.verde : estilos.etiqueta}>{children}</span>;
}
