/**
 * @file EstadoVacio.tsx
 * @description Pantalla sin datos: la mascota, un título y un texto.
 * @requerimientos RI-05 | transversal
 */
import estilos from './EstadoVacio.module.css';

interface PropsEstadoVacio {
	titulo: string;
	texto: string;
}

export function EstadoVacio({ titulo, texto }: PropsEstadoVacio) {
	return (
		<div className={estilos.vacio}>
			<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
			<h2 className={estilos.titulo}>{titulo}</h2>
			<p className={estilos.texto}>{texto}</p>
		</div>
	);
}
