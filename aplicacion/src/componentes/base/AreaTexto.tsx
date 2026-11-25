/**
 * @file AreaTexto.tsx
 * @description Campo de texto de varias líneas, con su error debajo. Con letra de ancho fijo sirve para código.
 * @requerimientos RI-05 | transversal
 */
import estilos from './AreaTexto.module.css';

interface PropsAreaTexto {
	nombre: string;
	valor: string;
	indicacion: string;
	// null si el campo no tiene error.
	error: string | null;
	filas: number;
	esCodigo?: boolean;
	alCambiar: (valor: string) => void;
}

export function AreaTexto({ nombre, valor, indicacion, error, filas, esCodigo = false, alCambiar }: PropsAreaTexto) {
	const clases = [estilos.campo];
	if (esCodigo) {
		clases.push(estilos.codigo);
	}
	if (error !== null) {
		clases.push(estilos.conError);
	}

	return (
		<div className={estilos.contenedor}>
			<textarea
				className={clases.join(' ')}
				aria-label={nombre}
				aria-invalid={error !== null}
				value={valor}
				placeholder={indicacion}
				rows={filas}
				spellCheck={!esCodigo}
				onChange={(evento) => alCambiar(evento.target.value)}
			/>
			{error !== null && <p className={estilos.error}>{error}</p>}
		</div>
	);
}
