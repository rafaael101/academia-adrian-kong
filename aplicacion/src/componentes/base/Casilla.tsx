/**
 * @file Casilla.tsx
 * @description Casilla de verificación.
 * @requerimientos RI-05 | transversal
 */
import estilos from './Casilla.module.css';

interface PropsCasilla {
	nombre: string;
	estaMarcada: boolean;
	estaDeshabilitada: boolean;
	alCambiar: () => void;
}

export function Casilla({ nombre, estaMarcada, estaDeshabilitada, alCambiar }: PropsCasilla) {
	return (
		<input
			type="checkbox"
			className={estilos.casilla}
			aria-label={nombre}
			checked={estaMarcada}
			disabled={estaDeshabilitada}
			onChange={alCambiar}
		/>
	);
}
