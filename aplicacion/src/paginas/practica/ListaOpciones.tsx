/**
 * @file ListaOpciones.tsx
 * @description Las cuatro opciones de un reto, con su letra.
 * @requerimientos RF-23 | HU-08, HU-15
 */
import { LETRAS_OPCIONES } from '../../constantes/reglasJuego';

import type { RetoPublico } from '../../tipos/retos';

import estilos from './ListaOpciones.module.css';

interface PropsListaOpciones {
	reto: RetoPublico;
	opcionElegida: number | null;
	alElegir: (indice: number) => void;
}

export function ListaOpciones({ reto, opcionElegida, alElegir }: PropsListaOpciones) {
	// En "Completa el código" las opciones son código.
	const claseTexto = reto.formato === 'completa_codigo' ? estilos.codigo : estilos.texto;

	return (
		<ul className={estilos.lista}>
			{LETRAS_OPCIONES.map((letra, indice) => (
				<li key={letra}>
					<button
						type="button"
						className={indice === opcionElegida ? estilos.opcionElegida : estilos.opcion}
						aria-pressed={indice === opcionElegida}
						onClick={() => alElegir(indice)}
					>
						<span className={estilos.letra}>{letra}</span>
						<span className={claseTexto}>{reto.opciones[indice]}</span>
					</button>
				</li>
			))}
		</ul>
	);
}
