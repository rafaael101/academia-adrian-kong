/**
 * @file FragmentoCodigo.tsx
 * @description Fragmento de código de un reto, con sus líneas numeradas. Se muestra como texto plano.
 * @requerimientos RF-23 | HU-15
 */
import estilos from './FragmentoCodigo.module.css';

interface PropsFragmentoCodigo {
	codigo: string;
}

export function FragmentoCodigo({ codigo }: PropsFragmentoCodigo) {
	const lineas = codigo.split('\n').map((texto, indice) => ({ numero: indice + 1, texto }));

	return (
		<div className={estilos.fragmento}>
			{lineas.map((linea) => (
				<div key={linea.numero} className={estilos.linea}>
					<span className={estilos.numero}>{linea.numero}</span>
					<code className={estilos.texto}>{linea.texto}</code>
				</div>
			))}
		</div>
	);
}
