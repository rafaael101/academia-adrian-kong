/**
 * @file registrarIntento.ts
 * @description Registra el intento de una entrega y actualiza el progreso del estudiante en el tema.
 * @requerimientos RF-07, RF-09, RF-11, RF-14, RF-22, RF-50, RNF-07 | HU-09, HU-10, HU-11
 */
import { baseDatos } from '../comun/firestore';
import { actualizarTemaUsuario } from '../reglas-negocio/actualizarTemaUsuario';
import { calcularAkPoints } from '../reglas-negocio/calcularAkPoints';
import { calcularTiempoEmpleado } from '../reglas-negocio/calcularTiempoEmpleado';

import type { Timestamp, Transaction } from 'firebase-admin/firestore';
import type { Intento, ResultadoIntento, TemaUsuario } from '../tipos/intento';
import type { Entrega, Reto } from '../tipos/reto';

interface DatosIntento {
	entrega: Entrega;
	reto: Reto;
	tema: TemaUsuario | null;
	opcionElegida: number | null;
	resultado: ResultadoIntento;
	ahora: Timestamp;
}

/** Solo escribe: quien la llama ya leyó todo, porque en una transacción las lecturas van antes. */
export function registrarIntento(transaccion: Transaction, datos: DatosIntento): Intento {
	const { entrega, reto, tema, opcionElegida, resultado, ahora } = datos;
	const akPoints = calcularAkPoints(resultado, entrega.modo, entrega.dificultad);
	const tiempoEmpleadoSeg = calcularTiempoEmpleado(
		entrega.horaEntrega.toMillis(),
		ahora.toMillis(),
		entrega.tiempoLimiteSeg,
		resultado,
	);
	const intento: Intento = {
		retoId: entrega.retoId,
		temaId: entrega.temaId,
		materiaId: entrega.materiaId,
		modo: entrega.modo,
		modalidad: entrega.modalidad,
		dificultad: entrega.dificultad,
		opcionElegida,
		resultado,
		tiempoEmpleadoSeg,
		akPoints,
		concepto: reto.concepto,
		creadoEn: ahora,
	};

	// RNF-07: El intento usa el ID de la entrega, así que nunca hay dos intentos de la misma entrega.
	transaccion.create(baseDatos.doc(`usuarios/${entrega.uid}/intentos/${entrega.id}`), intento);
	transaccion.update(baseDatos.doc(`entregas/${entrega.id}`), { intentoRegistrado: true });

	const temaNuevo = actualizarTemaUsuario(tema, reto.materiaId, resultado, akPoints, entrega.modo);
	if (temaNuevo !== null) {
		const referenciaTema = baseDatos.doc(`usuarios/${entrega.uid}/temas/${entrega.temaId}`);
		transaccion.set(referenciaTema, { ...temaNuevo, actualizadoEn: ahora });
		// Aquí se agregan, en esta misma transacción, los AK Points totales, el nivel, las rachas y el ranking.
	}

	return intento;
}
