/**
 * @file generarCombinacion.ts
 * @description Genera los retos que le faltan a un tema en una modalidad y dificultad, los valida y verifica su clave.
 * @requerimientos RC-11, RF-13, RF-23 | T-03
 */
import { armarSolicitudLote } from '../../funciones/src/llm/armarSolicitudLote';
import { armarVerificacion } from '../../funciones/src/llm/armarVerificacion';
import { elegirOpciones } from '../../funciones/src/llm/elegirOpciones';
import { interpretarRespuestaLote } from '../../funciones/src/llm/interpretarRespuestaLote';
import { confirmaClave, interpretarVerificacion } from '../../funciones/src/llm/interpretarVerificacion';
import { revisarCalidad } from '../../funciones/src/llm/revisarCalidad';
import { calcularEnunciadoHash } from '../../funciones/src/reglas-negocio/calcularEnunciadoHash';
import { revolverOpciones } from '../../funciones/src/reglas-negocio/revolverOpciones';
import { tieneFormatoPermitido } from '../../funciones/src/reglas-negocio/tieneFormatoPermitido';
import { validarReto } from '../../funciones/src/reglas-negocio/validarReto';

import { pedirContenido, revisarTope } from './corrida';
import { buscarTipoCodigo } from './formatos';

import type { RespuestaVerificacion, RetoGenerado, RetoPropuesto } from '../../funciones/src/tipos/llm';
import type { Dificultad, Modalidad } from '../../funciones/src/tipos/reto';
import type { RetoBanco } from './archivosBanco';
import type { MateriaCatalogo, TemaCatalogo, UnidadCatalogo } from './catalogo';
import type { Corrida } from './corrida';

export const RETOS_POR_COMBINACION = 5;
const MAXIMO_LOTES = 3;

export interface Combinacion {
	materia: MateriaCatalogo;
	unidad: UnidadCatalogo;
	tema: TemaCatalogo;
	modalidad: Modalidad;
	dificultad: Dificultad;
	// Los comparten las combinaciones del mismo tema, para no repetir enunciados.
	hashes: Set<string>;
	enunciados: string[];
}

/** Agrega los retos válidos a la lista de la materia. */
export async function generarCombinacion(
	corrida: Corrida,
	combinacion: Combinacion,
	retos: RetoBanco[],
): Promise<void> {
	const { tema, modalidad, dificultad } = combinacion;
	let faltantes = RETOS_POR_COMBINACION - contarRetos(retos, tema.id, modalidad, dificultad);

	for (let lote = 1; lote <= MAXIMO_LOTES && faltantes > 0; lote += 1) {
		revisarTope(corrida);
		if (corrida.detenidaPor !== null) {
			return;
		}
		const generados = await pedirLote(corrida, combinacion, faltantes);
		if (generados === null) {
			return;
		}
		corrida.generados += generados.length;
		const validos = validarLote(corrida, combinacion, generados);
		const confirmados = await verificarLote(corrida, combinacion, validos);
		corrida.aceptados += confirmados.length;
		retos.push(...confirmados);
		faltantes -= confirmados.length;
	}
}

export function contarRetos(retos: RetoBanco[], temaId: string, modalidad: Modalidad, dificultad: Dificultad): number {
	const deTema = retos.filter((reto) => reto.temaId === temaId);
	return deTema.filter((reto) => reto.modalidad === modalidad && reto.dificultad === dificultad).length;
}

async function pedirLote(
	corrida: Corrida,
	combinacion: Combinacion,
	cantidad: number,
): Promise<RetoPropuesto[] | null> {
	const { materia, unidad, tema, modalidad, dificultad } = combinacion;
	const cuerpo = armarSolicitudLote({
		materia: materia.nombre,
		semestre: materia.semestre,
		unidad: unidad.nombre,
		tema: tema.nombre,
		textoPua: tema.textoPua,
		modalidad,
		esSinCodigo: corrida.formatos.sinCodigo.includes(materia.id),
		tipoCodigo: buscarTipoCodigo(corrida.formatos, materia.id),
		dificultad,
		cantidad,
		enunciadosExistentes: combinacion.enunciados,
		areasInteres: [],
		conceptosConErrores: [],
	});
	const descripcion = `la generación de ${tema.id}, ${modalidad}, ${dificultad}`;
	const contenido = await pedirContenido(corrida, corrida.generacion, cuerpo, interpretarRespuestaLote, descripcion);
	if (contenido === null) {
		return null;
	}
	// El LLM puede mandar más retos de los que se pidieron.
	return interpretarRespuestaLote(contenido).slice(0, cantidad);
}

function validarLote(corrida: Corrida, combinacion: Combinacion, generados: RetoPropuesto[]): RetoBanco[] {
	const esSinCodigo = corrida.formatos.sinCodigo.includes(combinacion.materia.id);
	const validos: RetoBanco[] = [];
	for (const generado of generados) {
		// Primero se eligen las 3 incorrectas que se muestran; la revisión y la verificación usan las 4 finales.
		const conOpciones = elegirOpciones(generado);
		const reto = completarReto(combinacion, revolverOpciones(conOpciones, sortear));
		const motivos = validarReto({ ...reto });
		// La revisión de calidad necesita un reto con sus 4 opciones y una correcta válida.
		if (motivos.length === 0) {
			motivos.push(...revisarCalidad(reto));
		}
		if (!tieneFormatoPermitido(reto.modalidad, reto.formato, esSinCodigo)) {
			motivos.push('formato no corresponde a la modalidad');
		}
		const hash = calcularEnunciadoHash(reto.enunciado);
		if (combinacion.hashes.has(hash)) {
			motivos.push('enunciado repetido');
		}

		if (motivos.length > 0) {
			descartar(corrida, combinacion, motivos.join(', '), reto);
		} else {
			combinacion.hashes.add(hash);
			combinacion.enunciados.push(reto.enunciado);
			validos.push(reto);
		}
	}
	return validos;
}

function completarReto(combinacion: Combinacion, generado: RetoGenerado): RetoBanco {
	return {
		temaId: combinacion.tema.id,
		formato: generado.formato,
		modalidad: combinacion.modalidad,
		dificultad: combinacion.dificultad,
		tiempoEstimadoSeg: generado.tiempoEstimadoSeg,
		enunciado: generado.enunciado,
		fragmentoCodigo: generado.fragmentoCodigo,
		opciones: generado.opciones,
		indiceCorrecto: generado.indiceCorrecto,
		argumentacion: generado.argumentacion,
		concepto: generado.concepto,
		contextoLaboral: null,
		estado: 'sin_revisar',
	};
}

// Si la verificación falla, no se guarda ningún reto del lote.
async function verificarLote(corrida: Corrida, combinacion: Combinacion, retos: RetoBanco[]): Promise<RetoBanco[]> {
	if (retos.length === 0) {
		return [];
	}
	const { materia, tema, modalidad, dificultad } = combinacion;
	const cuerpo = armarVerificacion({ materia: materia.nombre, tema: tema.nombre, retos });
	const descripcion = `la verificación de ${tema.id}, ${modalidad}, ${dificultad}`;
	const contenido = await pedirContenido(corrida, corrida.verificacion, cuerpo, interpretarVerificacion, descripcion);
	if (contenido === null) {
		corrida.sinVerificar += retos.length;
		return [];
	}
	return separarConfirmados(corrida, combinacion, retos, interpretarVerificacion(contenido));
}

function separarConfirmados(
	corrida: Corrida,
	combinacion: Combinacion,
	retos: RetoBanco[],
	respuestas: RespuestaVerificacion[],
): RetoBanco[] {
	const confirmados: RetoBanco[] = [];
	for (const [indice, reto] of retos.entries()) {
		if (confirmaClave(respuestas, indice + 1, reto)) {
			confirmados.push(reto);
		} else {
			descartar(corrida, combinacion, 'clave dudosa', reto);
		}
	}
	return confirmados;
}

function descartar(corrida: Corrida, combinacion: Combinacion, motivo: string, reto: RetoGenerado): void {
	const { tema, modalidad, dificultad } = combinacion;
	corrida.descartados.push({ temaId: tema.id, modalidad, dificultad, motivo, reto });
}

function sortear(cantidad: number): number {
	return Math.floor(Math.random() * cantidad);
}
