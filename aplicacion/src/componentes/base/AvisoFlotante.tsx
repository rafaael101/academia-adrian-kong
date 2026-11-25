/**
 * @file AvisoFlotante.tsx
 * @description Aviso temporal que flota en la esquina inferior izquierda, como "Reto guardado". Quien lo usa decide
 * cuándo quitarlo.
 * @requerimientos RI-05 | transversal
 */
import estilos from './AvisoFlotante.module.css';

interface PropsAvisoFlotante {
	texto: string;
}

export function AvisoFlotante({ texto }: PropsAvisoFlotante) {
	return (
		<div className={estilos.aviso} role="status">
			<img className={estilos.icono} src="/iconos/palomita-clara.svg" alt="" />
			<p>{texto}</p>
		</div>
	);
}
