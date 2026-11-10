/**
 * @file IndicadorCarga.tsx
 * @description Indica que algo se está cargando, con el texto que se le pase o, sin texto, con tres cuadros.
 * @requerimientos RI-05 | transversal
 */
import estilos from './IndicadorCarga.module.css';

interface PropsIndicadorCarga {
	texto?: string;
}

export function IndicadorCarga({ texto = '' }: PropsIndicadorCarga) {
	if (texto === '') {
		return (
			<div className={estilos.cuadros} role="status">
				<span className={estilos.cuadro} />
				<span className={estilos.cuadro} />
				<span className={estilos.cuadro} />
			</div>
		);
	}

	return (
		<p className={estilos.indicador} role="status">
			{texto}
		</p>
	);
}
