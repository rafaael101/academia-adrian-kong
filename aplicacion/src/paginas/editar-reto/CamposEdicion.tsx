/**
 * @file CamposEdicion.tsx
 * @description Campos editables de un reto, cada uno con su error. El fragmento de código solo aparece en Encuentra el
 * error y Completa el código. El contexto laboral no se muestra.
 * @requerimientos RF-18, RF-55 | HU-29
 */
import { AreaTexto } from '../../componentes/base/AreaTexto';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { contarPalabras } from '../../logica/validarEdicionReto';
import { CampoEdicion } from './CampoEdicion';
import { CampoOpciones } from './CampoOpciones';

import type { EdicionReto, ErroresEdicion } from '../../tipos/docente';
import type { Formato } from '../../tipos/retos';

import estilos from './CamposEdicion.module.css';

const TEXTOS = TEXTOS_INTERFAZ.editarReto;

interface PropsCamposEdicion {
	edicion: EdicionReto;
	// null mientras no se deban mostrar los errores.
	errores: ErroresEdicion | null;
	formato: Formato;
	alCambiar: (edicion: EdicionReto) => void;
}

export function CamposEdicion({ edicion, errores, formato, alCambiar }: PropsCamposEdicion) {
	const palabras = contarPalabras(edicion.argumentacion);

	function cambiarOpcion(indice: number, texto: string) {
		const opciones = [...edicion.opciones];
		opciones[indice] = texto;
		alCambiar({ ...edicion, opciones });
	}

	return (
		<div className={estilos.columnas}>
			<div className={estilos.columna}>
				<CampoEdicion titulo={TEXTOS.enunciado}>
					<AreaTexto
						nombre={TEXTOS.enunciado}
						valor={edicion.enunciado}
						indicacion={TEXTOS.escribeAqui}
						error={errores !== null && errores.enunciado !== null ? TEXTOS.enunciadoVacio : null}
						filas={2}
						alCambiar={(enunciado) => alCambiar({ ...edicion, enunciado })}
					/>
				</CampoEdicion>
				{formato !== 'opcion_multiple' && (
					<CampoEdicion titulo={TEXTOS.fragmento} nota={TEXTOS.notaFragmento}>
						<AreaTexto
							nombre={TEXTOS.fragmento}
							valor={edicion.fragmentoCodigo === null ? '' : edicion.fragmentoCodigo}
							indicacion={TEXTOS.escribeAqui}
							error={errores !== null && errores.fragmentoCodigo !== null ? TEXTOS.fragmentoVacio : null}
							filas={8}
							esCodigo
							alCambiar={(fragmentoCodigo) => alCambiar({ ...edicion, fragmentoCodigo })}
						/>
					</CampoEdicion>
				)}
				<CampoEdicion titulo={TEXTOS.opciones} nota={TEXTOS.notaOpciones}>
					<CampoOpciones
						edicion={edicion}
						errores={errores === null ? null : errores.opciones}
						esCodigo={formato === 'completa_codigo'}
						alCambiarOpcion={cambiarOpcion}
						alElegirCorrecta={(indiceCorrecto) => alCambiar({ ...edicion, indiceCorrecto })}
					/>
				</CampoEdicion>
			</div>
			<div className={estilos.columna}>
				<CampoEdicion titulo={TEXTOS.argumentacion} nota={`${palabras} ${TEXTOS.de120Palabras}`}>
					<AreaTexto
						nombre={TEXTOS.argumentacion}
						valor={edicion.argumentacion}
						indicacion={TEXTOS.escribeAqui}
						error={escribirErrorArgumentacion(errores, palabras)}
						filas={6}
						alCambiar={(argumentacion) => alCambiar({ ...edicion, argumentacion })}
					/>
				</CampoEdicion>
				<CampoEdicion titulo={TEXTOS.concepto}>
					<AreaTexto
						nombre={TEXTOS.concepto}
						valor={edicion.concepto}
						indicacion={TEXTOS.escribeAqui}
						error={errores !== null && errores.concepto !== null ? TEXTOS.conceptoVacio : null}
						filas={1}
						alCambiar={(concepto) => alCambiar({ ...edicion, concepto })}
					/>
				</CampoEdicion>
			</div>
		</div>
	);
}

function escribirErrorArgumentacion(errores: ErroresEdicion | null, palabras: number): string | null {
	if (errores === null || errores.argumentacion === null) {
		return null;
	}
	if (errores.argumentacion === 'vacia') {
		return TEXTOS.argumentacionVacia;
	}
	return `${TEXTOS.argumentacionTiene} ${palabras} ${TEXTOS.dejala120}`;
}
