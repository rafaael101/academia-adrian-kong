/**
 * @file alCrearLote.ts
 * @description Genera en segundo plano el lote que se reservó al pedir un reto: llama al LLM, publica los retos que
 * pasan las revisiones y registra el resultado, el costo y el gasto del mes.
 * @requerimientos RC-03, RF-08, RF-12, RF-13, RF-53, RI-02, RNF-01, RNF-03, RNF-05 | HU-16, HU-17
 */
import { FieldValue } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';
import { onDocumentCreated } from 'firebase-functions/firestore';

import { baseDatos } from '../comun/firestore';
import formatosMateria from '../constantes/formatosMateria.json';
import { llaveLlm, RETOS_POR_LOTE } from '../constantes/llm';
import { REGION_FUNCIONES } from '../constantes/region';
import { generarLote } from '../llm/generarLote';
import { llamarLlm } from '../llm/llamarLlm';
import { llamarLlmSimulado } from '../llm/llmSimulado';
import { calcularMes } from '../reglas-negocio/calcularDia';

import type { DocumentReference, DocumentSnapshot, Transaction, WriteBatch } from 'firebase-admin/firestore';
import type { ResultadoLote } from '../llm/generarLote';
import type { SolicitudLote } from '../tipos/llm';

// Materias sin código en la práctica y tipo de fragmento de algunas otras: lo mismo que usa el banco base.
const FORMATOS: { sinCodigo: string[]; tipoDeCodigo: Record<string, string> } = formatosMateria;

interface DatosTema {
	temaId: string;
	materiaId: string;
	unidadId: string;
	solicitud: SolicitudLote;
	// Lo que se guarda en el lote: la solicitud sin los enunciados existentes, que ya están en retos.
	registro: Record<string, unknown>;
	// Los enunciadoHash de todos los retos del tema, en las dos modalidades.
	hashes: Set<string>;
}

export const alCrearLote = onDocumentCreated(
	// Sin reintentos automáticos: un lote fallido no se repite solo, para no gastar de más.
	{ document: 'lotes/{loteId}', region: REGION_FUNCIONES, secrets: [llaveLlm], timeoutSeconds: 540, retry: false },
	async (evento) => {
		// El tipo de la librería permite undefined, aunque al crear un documento siempre hay datos.
		if (evento.data === undefined) {
			return;
		}
		const referencia = evento.data.ref;
		// Firestore puede entregar el evento más de una vez: solo sigue quien cambia el lote de pendiente a generando.
		const esNuevo = await baseDatos.runTransaction((transaccion) => tomarLote(transaccion, referencia));
		if (!esNuevo) {
			return;
		}

		// En el emulador nunca se llama a la API real ni se lee la llave.
		const esEmulador = process.env.FUNCTIONS_EMULATOR === 'true';
		try {
			const datos = await leerTema(evento.data);
			const resultado = await generarLote({
				// RNF-03: La llave solo se lee aquí y solo se pasa al adaptador; nunca va a un documento ni al log.
				llave: esEmulador ? '' : llaveLlm.value(),
				solicitud: datos.solicitud,
				hashes: datos.hashes,
				llamar: esEmulador ? llamarLlmSimulado : llamarLlm,
				sortear,
			});
			await publicarLote(referencia, datos, resultado);
		} catch (error) {
			const mensaje = error instanceof Error ? error.message : String(error);
			logger.error('Falló alCrearLote', { loteId: referencia.id });
			await cerrarConError(referencia, mensaje);
		}
	},
);

async function tomarLote(transaccion: Transaction, referencia: DocumentReference): Promise<boolean> {
	const lote = await transaccion.get(referencia);
	if (lote.get('estado') !== 'pendiente') {
		return false;
	}
	transaccion.update(referencia, { estado: 'generando', actualizadoEn: FieldValue.serverTimestamp() });
	return true;
}

async function leerTema(lote: DocumentSnapshot): Promise<DatosTema> {
	const temaId: string = lote.get('temaId');
	const modalidad = lote.get('modalidad');
	const tema = await baseDatos.doc(`temas/${temaId}`).get();
	const materiaId: string = tema.get('materiaId');
	const unidadId: string = tema.get('unidadId');
	const materia = await baseDatos.doc(`materias/${materiaId}`).get();
	const temaPua = await baseDatos.doc(`temasPua/${temaId}`).get();
	const retos = await baseDatos.collection('retos').where('temaId', '==', temaId).get();

	// RF-13: El enunciado no se repite en el tema, en ninguna modalidad. Al LLM solo se le muestran los de la suya.
	const hashes = new Set<string>();
	const enunciadosExistentes: string[] = [];
	for (const reto of retos.docs) {
		hashes.add(reto.get('enunciadoHash'));
		if (reto.get('modalidad') === modalidad) {
			enunciadosExistentes.push(reto.get('enunciado'));
		}
	}

	let unidad = '';
	for (const unidadMateria of materia.get('unidades')) {
		if (unidadMateria.id === unidadId) {
			unidad = unidadMateria.nombre;
		}
	}
	// RNF-05: La personalización que guardó la reserva solo tiene nombres de áreas y de conceptos.
	const personalizacion = lote.get('solicitud');
	const registro = {
		materia: materia.get('nombre'),
		semestre: materia.get('semestre'),
		unidad,
		tema: tema.get('nombre'),
		textoPua: temaPua.get('textoPua'),
		modalidad,
		esSinCodigo: FORMATOS.sinCodigo.includes(materiaId),
		tipoCodigo: buscarTipoCodigo(materiaId),
		dificultad: lote.get('dificultad'),
		cantidad: RETOS_POR_LOTE,
		areasInteres: personalizacion.areasInteres,
		conceptosConErrores: personalizacion.conceptosConErrores,
	};
	const solicitud: SolicitudLote = { ...registro, enunciadosExistentes };
	return { temaId, materiaId, unidadId, solicitud, registro, hashes };
}

// Un solo batch: los retos, el resultado del lote y el gasto del mes se guardan juntos o no se guarda nada.
async function publicarLote(referencia: DocumentReference, datos: DatosTema, resultado: ResultadoLote): Promise<void> {
	const { solicitud } = datos;
	const escritura = baseDatos.batch();
	const retosPublicados: string[] = [];
	for (const reto of resultado.confirmados) {
		const referenciaReto = baseDatos.collection('retos').doc();
		retosPublicados.push(referenciaReto.id);
		// El trigger de retos suma cada uno a los retos disponibles del tema.
		escritura.create(referenciaReto, {
			materiaId: datos.materiaId,
			unidadId: datos.unidadId,
			temaId: datos.temaId,
			formato: reto.formato,
			modalidad: solicitud.modalidad,
			dificultad: solicitud.dificultad,
			tiempoEstimadoSeg: reto.tiempoEstimadoSeg,
			enunciado: reto.enunciado,
			fragmentoCodigo: reto.fragmentoCodigo,
			opciones: reto.opciones,
			indiceCorrecto: reto.indiceCorrecto,
			argumentacion: reto.argumentacion,
			concepto: reto.concepto,
			contextoLaboral: null,
			estado: 'sin_revisar',
			origen: 'llm',
			loteId: referencia.id,
			enunciadoHash: reto.enunciadoHash,
			creadoEn: FieldValue.serverTimestamp(),
			revisadoEn: null,
		});
	}

	escritura.update(referencia, {
		estado: resultado.estado,
		solicitud: datos.registro,
		retosPublicados,
		descartados: resultado.descartados,
		reintentos: resultado.reintentos,
		error: resultado.error,
		costo: resultado.costo,
		actualizadoEn: FieldValue.serverTimestamp(),
	});
	// RC-08: También se suma el costo de un lote fallido, porque los tokens se cobran.
	sumarUso(escritura, resultado.costo);
	await escritura.commit();
}

async function cerrarConError(referencia: DocumentReference, mensaje: string): Promise<void> {
	const escritura = baseDatos.batch();
	// RNF-05: El mensaje es de nuestro código o de la librería; el lote no tiene datos del estudiante.
	escritura.update(referencia, {
		estado: 'fallido',
		error: `error interno: ${mensaje}`,
		actualizadoEn: FieldValue.serverTimestamp(),
	});
	// No se conocen los tokens que ya se usaron: solo se cuenta el lote.
	sumarUso(escritura, 0);
	await escritura.commit();
}

function sumarUso(escritura: WriteBatch, costo: number): void {
	const mes = calcularMes(Date.now());
	// El incremento es atómico: varios lotes que terminan a la vez no se pisan.
	const uso = {
		gasto: FieldValue.increment(costo),
		lotes: FieldValue.increment(1),
		actualizadoEn: FieldValue.serverTimestamp(),
	};
	escritura.set(baseDatos.doc(`usoLlm/${mes}`), uso, { merge: true });
}

function buscarTipoCodigo(materiaId: string): string | null {
	if (!(materiaId in FORMATOS.tipoDeCodigo)) {
		return null;
	}
	return FORMATOS.tipoDeCodigo[materiaId];
}

function sortear(cantidad: number): number {
	return Math.floor(Math.random() * cantidad);
}
