/**
 * @file crearAlias.ts
 * @description Da al estudiante con perfil un alias que no se repite y sus datos iniciales de juego.
 * @requerimientos RF-04, RF-31 | HU-03
 */
import { FieldValue } from 'firebase-admin/firestore';

import { baseDatos } from '../comun/firestore';
import {
	ALIAS_MAXIMO,
	ALIAS_MINIMO,
	MAXIMO_SORTEOS_ALIAS,
	NIVEL_INICIAL,
	PREFIJO_ALIAS,
} from '../constantes/reglasJuego';

import type { Transaction } from 'firebase-admin/firestore';

/** Si el estudiante ya tiene alias, no cambia nada. @throws Error si no encuentra un número libre. */
export async function crearAlias(uid: string): Promise<void> {
	const referenciaUsuario = baseDatos.doc(`usuarios/${uid}`);

	// RF-31: La transacción revisa que el número esté libre y lo aparta en un solo paso, para que no se repita.
	await baseDatos.runTransaction(async (transaccion) => {
		const usuario = await transaccion.get(referenciaUsuario);
		if (usuario.get('alias') !== undefined) {
			return;
		}

		const numero = await buscarNumeroLibre(transaccion);

		transaccion.create(baseDatos.doc(`aliases/${numero}`), { uid, creadoEn: FieldValue.serverTimestamp() });
		transaccion.update(referenciaUsuario, {
			alias: `${PREFIJO_ALIAS} ${numero}`,
			anonimo: false,
			akPointsTotal: 0,
			nivel: NIVEL_INICIAL,
			rachaDiaria: 0,
			ultimoDiaRespondido: null,
			rachaAciertos: 0,
		});
	});
}

// En una transacción todas las lecturas van antes de las escrituras: por eso el número se busca primero.
async function buscarNumeroLibre(transaccion: Transaction): Promise<number> {
	for (let sorteo = 1; sorteo <= MAXIMO_SORTEOS_ALIAS; sorteo++) {
		const numero = sortearNumero();
		const alias = await transaccion.get(baseDatos.doc(`aliases/${numero}`));
		if (!alias.exists) {
			return numero;
		}
	}
	throw new Error('No se encontró un número de alias libre');
}

function sortearNumero(): number {
	const cantidadNumeros = ALIAS_MAXIMO - ALIAS_MINIMO + 1;
	return ALIAS_MINIMO + Math.floor(Math.random() * cantidadNumeros);
}
