/**
 * @file CampoOpciones.tsx
 * @description Las 4 opciones de un reto. La correcta se marca pulsando su letra y se ve en verde con "Correcta"; solo
 * puede haber una.
 * @requerimientos RF-18, RF-55 | HU-29
 */
import { AreaTexto } from '../../componentes/base/AreaTexto';
import { LETRAS_OPCIONES } from '../../constantes/reglasJuego';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { EdicionReto, ErrorOpcion } from '../../tipos/docente';

import estilos from './CampoOpciones.module.css';

const TEXTOS = TEXTOS_INTERFAZ.editarReto;

interface PropsCampoOpciones {
	edicion: EdicionReto;
	// null mientras no se deban mostrar los errores.
	errores: (ErrorOpcion | null)[] | null;
	esCodigo: boolean;
	alCambiarOpcion: (indice: number, texto: string) => void;
	alElegirCorrecta: (indice: number) => void;
}

export function CampoOpciones({ edicion, errores, esCodigo, alCambiarOpcion, alElegirCorrecta }: PropsCampoOpciones) {
	return (
		<ul className={estilos.lista}>
			{LETRAS_OPCIONES.map((letra, indice) => {
				const esCorrecta = indice === edicion.indiceCorrecto;
				return (
					<li key={letra} className={esCorrecta ? estilos.correcta : estilos.opcion}>
						<button
							type="button"
							className={estilos.letra}
							aria-label={`${TEXTOS.opcion} ${letra}`}
							aria-pressed={esCorrecta}
							onClick={() => alElegirCorrecta(indice)}
						>
							{letra}
						</button>
						<AreaTexto
							nombre={`${TEXTOS.opcion} ${letra}`}
							valor={edicion.opciones[indice]}
							indicacion={TEXTOS.escribeOpcion}
							error={escribirError(errores, indice)}
							filas={1}
							esCodigo={esCodigo}
							alCambiar={(texto) => alCambiarOpcion(indice, texto)}
						/>
						{esCorrecta && <span className={estilos.marca}>{TEXTOS.correcta}</span>}
					</li>
				);
			})}
		</ul>
	);
}

function escribirError(errores: (ErrorOpcion | null)[] | null, indice: number): string | null {
	if (errores === null) {
		return null;
	}
	const error = errores[indice];
	if (error === null) {
		return null;
	}
	const letra = LETRAS_OPCIONES[indice];
	if (error.tipo === 'vacia' || error.igualA === null) {
		return `${TEXTOS.laOpcion} ${letra} ${TEXTOS.estaVacia}`;
	}
	const letraIgual = LETRAS_OPCIONES[error.igualA];
	return `${TEXTOS.laOpcion} ${letra} ${TEXTOS.esIgualA} ${letraIgual}. ${TEXTOS.debeSerDistinta}`;
}
