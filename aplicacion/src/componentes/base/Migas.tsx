/**
 * @file Migas.tsx
 * @description Enlace a la pantalla anterior, con una flecha y su nombre.
 * @requerimientos RI-05, RI-06 | transversal
 */
import { Link } from 'react-router';

import estilos from './Migas.module.css';

interface PropsMigas {
	texto: string;
	destino: string;
}

export function Migas({ texto, destino }: PropsMigas) {
	return (
		<Link to={destino} className={estilos.migas}>
			<img className={estilos.flecha} src="/iconos/flecha-izquierda.svg" alt="" />
			{texto}
		</Link>
	);
}
