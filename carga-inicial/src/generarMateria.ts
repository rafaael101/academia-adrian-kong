/**
 * @file generarMateria.ts
 * @description Genera los retos que le faltan a cada tema de una materia y guarda su archivo al terminar cada tema.
 * @requerimientos RC-11, RF-13 | T-03
 */
import { calcularEnunciadoHash } from '../../funciones/src/reglas-negocio/calcularEnunciadoHash';

import { guardarDescartados, guardarRetos, leerRetos } from './archivosBanco';
import { calcularGasto } from './corrida';
import { generarCombinacion } from './generarCombinacion';

import type { Dificultad, Modalidad } from '../../funciones/src/tipos/reto';
import type { RetoBanco } from './archivosBanco';
import type { MateriaCatalogo, TemaCatalogo, UnidadCatalogo } from './catalogo';
import type { Corrida } from './corrida';

export const MODALIDADES: Modalidad[] = ['teoria', 'practica'];
export const DIFICULTADES: Dificultad[] = ['facil', 'media', 'dificil'];

interface TemaPendiente {
	unidad: UnidadCatalogo;
	tema: TemaCatalogo;
}

export async function generarMateria(corrida: Corrida, materia: MateriaCatalogo): Promise<void> {
	const retos = leerRetos(materia.id);
	const pendientes: TemaPendiente[] = [];
	for (const unidad of materia.unidades) {
		for (const tema of unidad.temas) {
			pendientes.push({ unidad, tema });
		}
	}

	// Dos temas a la vez, con sus dos modalidades, son 4 solicitudes simultáneas.
	await Promise.all([
		generarTemas(corrida, materia, pendientes, retos),
		generarTemas(corrida, materia, pendientes, retos),
	]);
}

// Toma el siguiente tema de la lista hasta que no quede ninguno.
async function generarTemas(
	corrida: Corrida,
	materia: MateriaCatalogo,
	pendientes: TemaPendiente[],
	retos: RetoBanco[],
): Promise<void> {
	while (corrida.detenidaPor === null) {
		const pendiente = pendientes.shift();
		if (pendiente === undefined) {
			return;
		}
		await generarTema(corrida, materia, pendiente, retos);
	}
}

async function generarTema(
	corrida: Corrida,
	materia: MateriaCatalogo,
	pendiente: TemaPendiente,
	retos: RetoBanco[],
): Promise<void> {
	const temaId = pendiente.tema.id;
	const deTema = retos.filter((reto) => reto.temaId === temaId);
	const hashes = new Set(deTema.map((reto) => calcularEnunciadoHash(reto.enunciado)));

	// Las dos modalidades del tema van a la vez.
	const modalidades = MODALIDADES.map(async (modalidad) => {
		const deModalidad = deTema.filter((reto) => reto.modalidad === modalidad);
		const enunciados = deModalidad.map((reto) => reto.enunciado);
		// Una dificultad después de otra, para que cada lote conozca los enunciados anteriores.
		for (const dificultad of DIFICULTADES) {
			const combinacion = { materia, ...pendiente, modalidad, dificultad, hashes, enunciados };
			await generarCombinacion(corrida, combinacion, retos);
		}
	});
	await Promise.all(modalidades);

	guardarRetos(materia.id, retos);
	guardarDescartados([...corrida.descartadosPrevios, ...corrida.descartados]);
	const totalTema = retos.filter((reto) => reto.temaId === temaId).length;
	const gasto = calcularGasto(corrida.generacion) + calcularGasto(corrida.verificacion);
	process.stdout.write(`${temaId}: ${totalTema} retos. Gasto: ${gasto.toFixed(2)} USD.\n`);
}
