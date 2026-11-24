/**
 * @file GloboMascota.tsx
 * @description La mascota con un globo de texto.
 * @requerimientos RF-10, RF-11 | HU-08
 */
import estilos from './GloboMascota.module.css';

interface PropsGloboMascota {
	texto: string;
}

export function GloboMascota({ texto }: PropsGloboMascota) {
	return (
		<div className={estilos.contenedor}>
			<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
			<p className={estilos.globo}>{texto}</p>
		</div>
	);
}
