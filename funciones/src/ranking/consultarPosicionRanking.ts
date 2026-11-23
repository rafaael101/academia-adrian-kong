/**
 * @file consultarPosicionRanking.ts
 * @description Responde al estudiante su lugar de la semana y los AK Points que le faltan.
 * @requerimientos RF-27, RC-06, RI-04 | HU-25
 */
import { onCall } from 'firebase-functions/https';

import { convertirError } from '../comun/convertirError';
import { baseDatos } from '../comun/firestore';
import { validarEstudiante } from '../comun/validarEstudiante';
import { REGION_FUNCIONES } from '../constantes/region';
import { LIMITE_TOP_RANKING } from '../constantes/reglasJuego';
import { calcularFaltantes } from '../reglas-negocio/calcularFaltantes';
import { calcularSemana } from '../reglas-negocio/calcularSemana';

import type { Transaction } from 'firebase-admin/firestore';
import type { FilaRanking, RespuestaConsultarPosicion } from '../tipos/ranking';

export const consultarPosicionRanking = onCall({ region: REGION_FUNCIONES }, async (solicitud) => {
	const uid = validarEstudiante(solicitud);
	const semanaId = calcularSemana(Date.now());
	try {
		// La transacción de solo lectura hace que el lugar y el top sean del mismo momento.
		return await baseDatos.runTransaction((transaccion) => consultar(transaccion, uid, semanaId), {
			readOnly: true,
		});
	} catch (error) {
		throw convertirError(error, 'consultarPosicionRanking');
	}
});

async function consultar(transaccion: Transaction, uid: string, semanaId: string): Promise<RespuestaConsultarPosicion> {
	const participantes = baseDatos.collection(`rankingSemanal/${semanaId}/participantes`);
	const participante = await transaccion.get(participantes.doc(uid));
	if (!participante.exists) {
		return { semanaId, akPointsSemana: 0, lugar: null, faltan: null };
	}

	const akPoints: number = participante.get('akPoints');
	const conMas = await transaccion.get(participantes.where('akPoints', '>', akPoints).count());
	const empatados = participantes.where('akPoints', '==', akPoints);
	const llegaronAntes = await transaccion.get(
		empatados.where('alcanzadoEn', '<', participante.get('alcanzadoEn')).count(),
	);
	const lugar = 1 + conMas.data().count + llegaronAntes.data().count;

	const rankingPublico = await transaccion.get(baseDatos.doc(`rankingPublico/${semanaId}`));
	const top: FilaRanking[] = rankingPublico.get('top');
	// RC-06: Nunca se responde el total de participantes.
	return { semanaId, akPointsSemana: akPoints, lugar, faltan: calcularFaltan(lugar, akPoints, top) };
}

function calcularFaltan(lugar: number, akPoints: number, top: FilaRanking[]): number | null {
	if (lugar === 1) {
		return null;
	}
	// Dentro del top se compara con el lugar de arriba; fuera, con el último lugar del top.
	const lugarReferencia = Math.min(lugar - 1, LIMITE_TOP_RANKING);
	return calcularFaltantes(lugar, akPoints, top[lugarReferencia - 1].akPoints);
}
