/**
 * @file Aviso.tsx
 * @description Aviso de error dentro de la pantalla.
 * @requerimientos RI-05 | transversal
 */
import estilos from './Aviso.module.css';

interface PropsAviso {
	texto: string;
}

export function Aviso({ texto }: PropsAviso) {
	return (
		<div className={estilos.aviso} role="alert">
			<img className={estilos.icono} src="/iconos/aviso.svg" alt="" />
			<p>{texto}</p>
		</div>
	);
}
