/**
 * @file guardarEdicionReto.ts
 * @description Guarda la edición de un reto que hizo el docente y lo marca como revisado. Guardar sin cambios también
 * lo marca: es la forma de confirmarlo.
 * @requerimientos RF-18, RF-55, RF-56, RNF-12, RI-04 | HU-29
 */
import { FieldValue } from 'firebase-admin/firestore';
import { HttpsError, onCall } from 'firebase-functions/https';

import { convertirError } from '../comun/convertirError';
import { baseDatos } from '../comun/firestore';
import { validarDocente } from '../comun/validarDocente';
import { MENSAJES } from '../constantes/mensajes';
import { REGION_FUNCIONES } from '../constantes/region';
import { OPCIONES_POR_RETO } from '../constantes/reglasJuego';
import { calcularEnunciadoHash } from '../reglas-negocio/calcularEnunciadoHash';
import { contarErrores, validarEdicionReto } from '../reglas-negocio/validarEdicionReto';

import type { SolicitudGuardarEdicionReto } from '../tipos/reto';

export const guardarEdicionReto = onCall<SolicitudGuardarEdicionReto | null>(
	{ region: REGION_FUNCIONES },
	async (solicitud) => {
		const { correo } = validarDocente(solicitud);
		const edicion = revisarForma(solicitud.data);
		try {
			await guardar(edicion, correo);
		} catch (error) {
			throw convertirError(error, 'guardarEdicionReto');
		}
	},
);

async function guardar(solicitud: SolicitudGuardarEdicionReto, correo: string): Promise<void> {
	const { retoId, ...edicion } = solicitud;
	const referencia = baseDatos.doc(`retos/${retoId}`);
	const reto = await referencia.get();
	if (!reto.exists) {
		throw new HttpsError('not-found', MENSAJES.retoNoEncontrado);
	}

	// RF-18: El docente solo edita retos de las materias que tiene asignadas.
	const docente = await baseDatos.doc(`docentesAutorizados/${correo}`).get();
	if (!docente.exists || !docente.get('materiaIds').includes(reto.get('materiaId'))) {
		throw new HttpsError('permission-denied', MENSAJES.materiaNoAsignada);
	}

	// RF-55: La interfaz ya valida, pero esa validación se puede saltar. Si falla, no se escribe nada.
	const formato = reto.get('formato');
	const tieneErrores = contarErrores(validarEdicionReto(edicion, formato)) > 0;
	const tieneFragmentoDeMas = formato === 'opcion_multiple' && edicion.fragmentoCodigo !== null;
	if (tieneErrores || tieneFragmentoDeMas) {
		throw new HttpsError('invalid-argument', MENSAJES.edicionNoValida);
	}

	// RNF-12: El Servidor lee el reto al entregarlo y al evaluarlo, así que el siguiente estudiante ya ve este cambio.
	// No se toca la dificultad, el tiempo, el formato ni la modalidad, y los intentos pasados no se vuelven a evaluar.
	await referencia.update({
		enunciado: edicion.enunciado,
		fragmentoCodigo: edicion.fragmentoCodigo,
		opciones: edicion.opciones,
		indiceCorrecto: edicion.indiceCorrecto,
		argumentacion: edicion.argumentacion,
		concepto: edicion.concepto,
		estado: 'revisado',
		revisadoEn: FieldValue.serverTimestamp(),
		enunciadoHash: calcularEnunciadoHash(edicion.enunciado),
	});
}

// Los datos llegan del navegador, así que pueden ser cualquier cosa aunque el tipo diga otra.
function revisarForma(datos: SolicitudGuardarEdicionReto | null): SolicitudGuardarEdicionReto {
	if (datos === null || typeof datos !== 'object') {
		throw new HttpsError('invalid-argument', MENSAJES.edicionNoValida);
	}
	const textos = [datos.enunciado, datos.argumentacion, datos.concepto];
	const esFormaValida =
		esRetoIdValido(datos.retoId) &&
		textos.every((texto) => typeof texto === 'string') &&
		(datos.fragmentoCodigo === null || typeof datos.fragmentoCodigo === 'string') &&
		esListaOpciones(datos.opciones) &&
		Number.isInteger(datos.indiceCorrecto) &&
		datos.indiceCorrecto >= 0 &&
		datos.indiceCorrecto < OPCIONES_POR_RETO;
	if (!esFormaValida) {
		throw new HttpsError('invalid-argument', MENSAJES.edicionNoValida);
	}
	return {
		retoId: datos.retoId,
		enunciado: datos.enunciado,
		fragmentoCodigo: datos.fragmentoCodigo,
		opciones: datos.opciones,
		indiceCorrecto: datos.indiceCorrecto,
		argumentacion: datos.argumentacion,
		concepto: datos.concepto,
	};
}

// RNF-02: Un ID con "/" apuntaría a otro documento, fuera de la colección retos.
function esRetoIdValido(retoId: unknown): boolean {
	return typeof retoId === 'string' && retoId !== '' && !retoId.includes('/');
}

function esListaOpciones(opciones: unknown): boolean {
	if (!Array.isArray(opciones) || opciones.length !== OPCIONES_POR_RETO) {
		return false;
	}
	return opciones.every((opcion) => typeof opcion === 'string');
}
