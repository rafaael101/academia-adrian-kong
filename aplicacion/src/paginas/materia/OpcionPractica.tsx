/**
 * @file OpcionPractica.tsx
 * @description Opción de la modalidad o del modo de la práctica.
 * @requerimientos RF-06 | HU-06
 */
import estilos from './OpcionPractica.module.css';

interface PropsOpcionPractica {
	titulo: string;
	detalle: string;
	estaElegida: boolean;
	alElegir: () => void;
}

export function OpcionPractica({ titulo, detalle, estaElegida, alElegir }: PropsOpcionPractica) {
	return (
		<button
			type="button"
			className={estaElegida ? estilos.opcionElegida : estilos.opcion}
			aria-pressed={estaElegida}
			onClick={alElegir}
		>
			<span className={estilos.titulo}>{titulo}</span>
			<span className={estilos.detalle}>{detalle}</span>
		</button>
	);
}
