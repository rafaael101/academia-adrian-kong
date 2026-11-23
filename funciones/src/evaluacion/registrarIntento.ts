/**
 * @file registrarIntento.ts
 * @description Registra el intento de una entrega y actualiza el tema, los datos de juego y el ranking del estudiante.
 * @requerimientos RF-07, RF-09, RF-11, RF-14, RF-15, RF-22, RF-27, RF-28, RF-29, RF-50, RNF-07 | HU-09, HU-10, HU-11, HU-18, HU-19,
 * HU-21, HU-25
 */
import { baseDatos } from '../comun/firestore';
import { sumarRanking } from '../ranking/sumarRanking';
import { actualizarJuego } from '../reglas-negocio/actualizarJuego';
import { actualizarTemaUsuario } from '../reglas-negocio/actualizarTemaUsuario';
import { calcularTiempoEmpleado } from '../reglas-negocio/calcularTiempoEmpleado';

import type { Timestamp, Transaction } from 'firebase-admin/firestore';
import type { LecturaRanking } from '../ranking/sumarRanking';
import type { Intento, ResultadoIntento, TemaUsuario } from '../tipos/intento';
import type { JuegoActualizado, UsuarioEstudiante } from '../tipos/juego';
import type { Entrega, Reto } from '../tipos/reto';

interface DatosIntento {
	entrega: Entrega;
	reto: Reto;
	tema: TemaUsuario | null;
	usuario: UsuarioEstudiante;
	akPoints: number;
	opcionElegida: number | null;
	resultado: ResultadoIntento;
	// null si el intento no da AK Points.
	ranking: LecturaRanking | null;
	ahora: Timestamp;
}

interface IntentoRegistrado {
	intento: Intento;
	// En entrenamiento son los datos de juego actuales, sin cambios.
	juego: JuegoActualizado;
}

/** Solo escribe: quien la llama ya leyó todo, porque en una transacción las lecturas van antes. */
export function registrarIntento(transaccion: Transaction, datos: DatosIntento): IntentoRegistrado {
	const { entrega, reto, tema, usuario, akPoints, opcionElegida, resultado, ranking, ahora } = datos;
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
	// RF-11: El entrenamiento no cambia el tema ni los datos de juego.
	if (temaNuevo === null) {
		return { intento, juego: { usuario, subioNivel: false } };
	}
	const referenciaTema = baseDatos.doc(`usuarios/${entrega.uid}/temas/${entrega.temaId}`);
	transaccion.set(referenciaTema, { ...temaNuevo, actualizadoEn: ahora });

	const juego = actualizarJuego(usuario, akPoints, resultado, ahora.toMillis());
	transaccion.update(baseDatos.doc(`usuarios/${entrega.uid}`), { ...juego.usuario });
	if (ranking !== null) {
		sumarRanking(transaccion, ranking, usuario, akPoints, ahora);
	}
	return { intento, juego };
}
