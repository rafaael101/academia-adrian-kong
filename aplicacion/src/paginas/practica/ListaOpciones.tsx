/**
 * @file ListaOpciones.tsx
 * @description Las cuatro opciones de un reto, con su letra. Con el resultado, marca la elegida y la correcta.
 * @requerimientos RF-10, RF-23 | HU-08, HU-09, HU-15
 */
import { LETRAS_OPCIONES } from '../../constantes/reglasJuego';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { RespuestaEnviarRespuesta, RetoPublico } from '../../tipos/retos';

import estilos from './ListaOpciones.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsListaOpciones {
	reto: RetoPublico;
	opcionElegida: number | null;
	respuesta: RespuestaEnviarRespuesta | null;
	estaBloqueada: boolean;
	alElegir: (indice: number) => void;
}

export function ListaOpciones({ reto, opcionElegida, respuesta, estaBloqueada, alElegir }: PropsListaOpciones) {
	// En "Completa el código" las opciones son código.
	const claseTexto = reto.formato === 'completa_codigo' ? estilos.codigo : estilos.texto;

	return (
		<ul className={estilos.lista}>
			{LETRAS_OPCIONES.map((letra, indice) => (
				<li key={letra}>
					<button
						type="button"
						className={`${estilos.opcion} ${obtenerClase(indice, opcionElegida, respuesta)}`}
						aria-pressed={indice === opcionElegida}
						disabled={estaBloqueada}
						onClick={() => alElegir(indice)}
					>
						<span className={estilos.letra}>{letra}</span>
						<span className={claseTexto}>{reto.opciones[indice]}</span>
						{respuesta !== null && <MarcaOpcion indice={indice} respuesta={respuesta} />}
					</button>
				</li>
			))}
		</ul>
	);
}

interface PropsMarcaOpcion {
	indice: number;
	respuesta: RespuestaEnviarRespuesta;
}

function MarcaOpcion({ indice, respuesta }: PropsMarcaOpcion) {
	const esCorrecta = indice === respuesta.indiceCorrecto;
	const esElegida = indice === respuesta.opcionElegida;
	if (!esCorrecta && !esElegida) {
		return null;
	}
	return (
		<span className={estilos.marca}>
			{esCorrecta && <img src="/iconos/palomita.svg" alt="" />}
			{esElegida ? TEXTOS.tuRespuesta : TEXTOS.correcta}
		</span>
	);
}

function obtenerClase(
	indice: number,
	opcionElegida: number | null,
	respuesta: RespuestaEnviarRespuesta | null,
): string {
	if (respuesta === null) {
		return indice === opcionElegida ? estilos.elegida : '';
	}
	if (indice === respuesta.indiceCorrecto) {
		return estilos.correcta;
	}
	return indice === respuesta.opcionElegida ? estilos.incorrecta : estilos.atenuada;
}
