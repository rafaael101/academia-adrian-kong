/**
 * @file generarBancoBase.ts
 * @description Genera con el LLM los retos del banco base de todas las materias del catálogo y los guarda en archivos
 * JSON, sin cargarlos.
 * @requerimientos RC-11, RF-13, RF-23, RNF-03 | T-02, T-03
 */
import { parseArgs } from 'node:util';

import { leerDescartados } from './archivosBanco';
import { leerCatalogo } from './catalogo';
import { escribirResumen } from './escribirResumen';
import { leerFormatos } from './formatos';
import { generarMateria } from './generarMateria';

import type { MateriaCatalogo } from './catalogo';
import type { Corrida } from './corrida';

const TOPE_USD = '10';
const OPCION_TOPE = 'tope-usd';

async function generarBancoBase(): Promise<void> {
	const opciones = { materias: { type: 'string' }, [OPCION_TOPE]: { type: 'string', default: TOPE_USD } } as const;
	const { values } = parseArgs({ options: opciones });

	// RNF-03: La llave solo se lee de la terminal; nunca se escribe en la consola ni en un archivo.
	const llave = process.env.ANTHROPIC_API_KEY;
	if (llave === undefined || llave === '') {
		terminarConError('Define ANTHROPIC_API_KEY en esta terminal antes de generar.');
		return;
	}
	const topeUsd = Number(values[OPCION_TOPE]);
	if (!(topeUsd > 0)) {
		terminarConError('El tope de gasto debe ser un número mayor que 0.');
		return;
	}
	const materias = elegirMaterias(values.materias);
	if (materias === null) {
		return;
	}

	const corrida: Corrida = {
		llave,
		topeUsd,
		formatos: leerFormatos(),
		generacion: { tokensEntrada: 0, tokensSalida: 0 },
		verificacion: { tokensEntrada: 0, tokensSalida: 0 },
		generados: 0,
		aceptados: 0,
		sinVerificar: 0,
		descartados: [],
		descartadosPrevios: leerDescartados(),
		detenidaPor: null,
	};
	await correr(corrida, materias);
}

async function correr(corrida: Corrida, materias: MateriaCatalogo[]): Promise<void> {
	const inicio = Date.now();
	for (const materia of materias) {
		if (corrida.detenidaPor === null) {
			await generarMateria(corrida, materia);
		}
	}
	escribirResumen(corrida, materias, Date.now() - inicio);
	if (corrida.detenidaPor !== null) {
		terminarConError(corrida.detenidaPor);
	}
}

// Regresa null si alguno de los IDs no es de una materia del catálogo.
function elegirMaterias(lista: string | undefined): MateriaCatalogo[] | null {
	const materias = leerCatalogo().materias;
	if (lista === undefined) {
		return materias;
	}

	const idsValidos = materias.map((materia) => materia.id);
	const ids = lista.split(',');
	for (const id of ids) {
		if (!idsValidos.includes(id)) {
			terminarConError(`La materia "${id}" no está en el catálogo. IDs válidos:\n${idsValidos.join('\n')}`);
			return null;
		}
	}
	return materias.filter((materia) => ids.includes(materia.id));
}

function terminarConError(mensaje: string): void {
	process.stderr.write(`${mensaje}\n`);
	process.exitCode = 1;
}

generarBancoBase();
