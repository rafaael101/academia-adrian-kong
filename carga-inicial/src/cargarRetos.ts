/**
 * @file cargarRetos.ts
 * @description Carga en Firestore los retos de un archivo JSON y descarta los que no son válidos o están repetidos.
 * @requerimientos RC-11, RF-13 | HU-08, T-03
 */
import { readFileSync } from 'node:fs';

import { FieldValue, getFirestore } from 'firebase-admin/firestore';

import { calcularEnunciadoHash } from '../../funciones/src/reglas-negocio/calcularEnunciadoHash';
import { validarReto } from '../../funciones/src/reglas-negocio/validarReto';

import type { Firestore } from 'firebase-admin/firestore';

interface ResultadoCarga {
	cargados: number;
	descartados: number;
}

/** Necesita que Firebase Admin ya esté inicializado. */
export async function cargarRetos(rutaArchivo: string): Promise<ResultadoCarga> {
	const baseDatos = getFirestore();
	const retos: Record<string, unknown>[] = JSON.parse(readFileSync(rutaArchivo, 'utf8'));

	let cargados = 0;
	const descartados = new Map<string, number>();
	for (const reto of retos) {
		const motivos = await guardarReto(baseDatos, reto);
		if (motivos.length === 0) {
			cargados += 1;
		}
		for (const motivo of motivos) {
			const cantidad = descartados.get(motivo) ?? 0;
			descartados.set(motivo, cantidad + 1);
		}
	}

	process.stdout.write(`Retos cargados: ${cargados} de ${retos.length}.\n`);
	for (const [motivo, cantidad] of descartados) {
		process.stdout.write(`Descartados por ${motivo}: ${cantidad}.\n`);
	}
	return { cargados, descartados: retos.length - cargados };
}

// Regresa los motivos por los que se descartó el reto; sin motivos, el reto se guardó.
async function guardarReto(baseDatos: Firestore, reto: Record<string, unknown>): Promise<string[]> {
	const tema = await baseDatos.doc(`temas/${reto.temaId}`).get();
	if (!tema.exists) {
		return ['tema inexistente'];
	}

	const motivos = validarReto(reto);
	if (motivos.length > 0) {
		return motivos;
	}

	const enunciadoHash = calcularEnunciadoHash(String(reto.enunciado));
	const consultaTema = baseDatos.collection('retos').where('temaId', '==', reto.temaId);
	const repetidos = await consultaTema.where('enunciadoHash', '==', enunciadoHash).get();
	if (!repetidos.empty) {
		return ['enunciado repetido'];
	}

	await baseDatos.collection('retos').add({
		temaId: reto.temaId,
		materiaId: tema.get('materiaId'),
		unidadId: tema.get('unidadId'),
		formato: reto.formato,
		modalidad: reto.modalidad,
		dificultad: reto.dificultad,
		tiempoEstimadoSeg: reto.tiempoEstimadoSeg,
		enunciado: reto.enunciado,
		fragmentoCodigo: reto.fragmentoCodigo,
		opciones: reto.opciones,
		indiceCorrecto: reto.indiceCorrecto,
		argumentacion: reto.argumentacion,
		concepto: reto.concepto,
		contextoLaboral: reto.contextoLaboral,
		estado: reto.estado,
		origen: 'banco_base',
		loteId: null,
		enunciadoHash,
		creadoEn: FieldValue.serverTimestamp(),
		revisadoEn: reto.estado === 'revisado' ? FieldValue.serverTimestamp() : null,
	});
	return [];
}
