/**
 * @file Interruptor.tsx
 * @description Interruptor de encendido y apagado.
 * @requerimientos RI-05 | HU-26
 */
import estilos from './Interruptor.module.css';

interface PropsInterruptor {
	nombre: string;
	estaEncendido: boolean;
	estaDeshabilitado: boolean;
	alCambiar: () => void;
}

export function Interruptor({ nombre, estaEncendido, estaDeshabilitado, alCambiar }: PropsInterruptor) {
	return (
		<button
			type="button"
			role="switch"
			aria-checked={estaEncendido}
			aria-label={nombre}
			className={estaEncendido ? estilos.encendido : estilos.apagado}
			disabled={estaDeshabilitado}
			onClick={alCambiar}
		>
			<span className={estilos.perilla} />
		</button>
	);
}
