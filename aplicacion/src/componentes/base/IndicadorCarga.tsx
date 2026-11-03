/**
 * @file IndicadorCarga.tsx
 * @description Indica que algo se está cargando, con el texto que se le pase.
 * @requerimientos RI-05 | transversal
 */
import estilos from './IndicadorCarga.module.css';

interface PropsIndicadorCarga {
	texto: string;
}

export function IndicadorCarga({ texto }: PropsIndicadorCarga) {
	return (
		<p className={estilos.indicador} role="status">
			{texto}
		</p>
	);
}
