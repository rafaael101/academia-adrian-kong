/**
 * @file generarLote.ts
 * @description Pide un lote de retos al LLM, descarta los que no cumplen, verifica la clave de los demás y calcula el
 * costo. No lee ni escribe Firestore: eso lo hace el trigger que la llama.
 * @requerimientos RC-03, RF-12, RF-13, RF-53, RI-02, RNF-05 | HU-16, HU-17
 */
import { armarSolicitudLote } from './armarSolicitudLote';
import { armarVerificacion } from './armarVerificacion';
import { calcularCostoLlm } from './calcularCostoLlm';
import { interpretarRespuestaLote } from './interpretarRespuestaLote';
import { confirmaClave, interpretarVerificacion } from './interpretarVerificacion';
import { prepararRetos } from './prepararRetos';

import type { LlamadaLlm, SolicitudLote } from '../tipos/llm';
import type { EstadoLote, RetoDescartado, RetoPreparado } from '../tipos/lote';

interface DatosGeneracion {
	llave: string;
	solicitud: SolicitudLote;
	// Los enunciadoHash de todos los retos del tema, en las dos modalidades.
	hashes: Set<string>;
	// La API real o el LLM simulado.
	llamar: LlamadaLlm;
	sortear: (cantidad: number) => number;
}

export interface ResultadoLote {
	estado: EstadoLote;
	confirmados: RetoPreparado[];
	descartados: RetoDescartado[];
	reintentos: number;
	error: string | null;
	costo: number;
}

export async function generarLote(datos: DatosGeneracion): Promise<ResultadoLote> {
	const { llave, solicitud, llamar } = datos;

	// RF-53: llamar reintenta hasta 2 veces si no hay respuesta a tiempo o el formato no es válido.
	const generacion = await llamar(llave, armarSolicitudLote(solicitud), interpretarRespuestaLote);
	const fallido: ResultadoLote = {
		estado: 'fallido',
		confirmados: [],
		descartados: [],
		reintentos: generacion.reintentos,
		error: null,
		// También se cobran los tokens de los intentos fallidos.
		costo: calcularCostoLlm(generacion.tokensEntrada, generacion.tokensSalida),
	};
	if (generacion.estado !== 'correcta') {
		return { ...fallido, error: generacion.motivo };
	}

	// Es una sola solicitud: el LLM puede mandar más retos de los pedidos, y si se descartan algunos no se piden más.
	const propuestos = interpretarRespuestaLote(generacion.contenido).slice(0, solicitud.cantidad);
	const { validos, descartados } = prepararRetos(propuestos, {
		modalidad: solicitud.modalidad,
		dificultad: solicitud.dificultad,
		esSinCodigo: solicitud.esSinCodigo,
		hashes: datos.hashes,
		sortear: datos.sortear,
	});
	if (validos.length === 0) {
		return { ...fallido, descartados };
	}

	// RF-13: El LLM resuelve los retos sin conocer la respuesta; si no llega a la misma opción, la clave es dudosa.
	const cuerpo = armarVerificacion({ materia: solicitud.materia, tema: solicitud.tema, retos: validos });
	const verificacion = await llamar(llave, cuerpo, interpretarVerificacion);
	const tokensEntrada = generacion.tokensEntrada + verificacion.tokensEntrada;
	const tokensSalida = generacion.tokensSalida + verificacion.tokensSalida;
	const costo = calcularCostoLlm(tokensEntrada, tokensSalida);
	// Si la verificación falla, no se publica ningún reto del lote.
	if (verificacion.estado !== 'correcta') {
		return { ...fallido, descartados, costo, error: `verificación: ${verificacion.motivo}` };
	}

	const respuestas = interpretarVerificacion(verificacion.contenido);
	const confirmados: RetoPreparado[] = [];
	for (const [indice, reto] of validos.entries()) {
		if (confirmaClave(respuestas, indice + 1, reto)) {
			confirmados.push(reto);
		} else {
			descartados.push({ motivo: 'clave dudosa', contenido: reto });
		}
	}
	return {
		...fallido,
		estado: elegirEstado(confirmados.length, solicitud.cantidad),
		confirmados,
		descartados,
		costo,
	};
}

function elegirEstado(publicados: number, cantidad: number): EstadoLote {
	if (publicados === 0) {
		return 'fallido';
	}
	if (publicados < cantidad) {
		return 'parcial';
	}
	return 'publicado';
}
