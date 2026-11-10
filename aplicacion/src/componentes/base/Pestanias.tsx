/**
 * @file Pestanias.tsx
 * @description Pestañas que cambian lo que se ve en la pantalla sin cambiar la ruta.
 * @requerimientos RI-05 | transversal
 */
import estilos from './Pestanias.module.css';

interface OpcionPestania {
	id: string;
	texto: string;
}

interface PropsPestanias {
	opciones: OpcionPestania[];
	elegida: string;
	alElegir: (id: string) => void;
}

export function Pestanias({ opciones, elegida, alElegir }: PropsPestanias) {
	return (
		<div className={estilos.pestanias}>
			{opciones.map((opcion) => (
				<button
					key={opcion.id}
					type="button"
					className={opcion.id === elegida ? estilos.pestaniaElegida : estilos.pestania}
					aria-pressed={opcion.id === elegida}
					onClick={() => alElegir(opcion.id)}
				>
					{opcion.texto}
				</button>
			))}
		</div>
	);
}
