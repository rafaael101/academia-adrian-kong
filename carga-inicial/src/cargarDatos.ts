/**
 * @file cargarDatos.ts
 * @description Carga en el emulador la configuración de la sesión, la lista de docentes de ejemplo y el catálogo de
 * las PUAs. El resto de la carga inicial se completa en T-03.
 * @requerimientos RF-02, RNF-10, RC-09 | HU-01, HU-02, HU-05, T-03
 */
import { readFileSync } from 'node:fs';

import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

import type { Firestore } from 'firebase-admin/firestore';

// Con esta variable, Firebase Admin solo se conecta al emulador: el script no puede tocar el proyecto real.
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';

const ID_PROYECTO = 'academia-adrian-kong-7d27c';

interface DocenteAutorizado {
	correo: string;
	materiaIds: string[];
}

interface TemaCatalogo {
	id: string;
	nombre: string;
	orden: number;
	textoPua: string;
}

interface UnidadCatalogo {
	id: string;
	nombre: string;
	orden: number;
	temas: TemaCatalogo[];
}

interface MateriaCatalogo {
	id: string;
	nombre: string;
	semestre: number | null;
	optativa: boolean;
	areaId: string;
	unidades: UnidadCatalogo[];
}

interface Catalogo {
	materias: MateriaCatalogo[];
}

async function cargarDatos(): Promise<void> {
	initializeApp({ projectId: ID_PROYECTO });

	const baseDatos = getFirestore();

	const configSesion = JSON.parse(readFileSync('datos/sesion.emulador.json', 'utf8'));
	await baseDatos.doc('config/sesion').set(configSesion);

	const docentes: DocenteAutorizado[] = JSON.parse(readFileSync('datos/docentes.ejemplo.json', 'utf8'));
	for (const docente of docentes) {
		await baseDatos.doc(`docentesAutorizados/${docente.correo}`).set({ materiaIds: docente.materiaIds });
	}

	await cargarCatalogo(baseDatos);

	process.stdout.write('Datos cargados en el emulador.\n');
}

async function cargarCatalogo(baseDatos: Firestore): Promise<void> {
	const catalogo: Catalogo = JSON.parse(readFileSync('datos/catalogo.json', 'utf8'));

	// El archivo ya viene por semestre y en orden alfabético: el orden es la posición dentro de cada semestre.
	let orden = 0;
	let semestreAnterior: number | null = null;

	for (const materia of catalogo.materias) {
		if (materia.semestre !== semestreAnterior) {
			orden = 0;
			semestreAnterior = materia.semestre;
		}
		orden += 1;

		const unidades = [];
		let totalTemas = 0;
		for (const unidad of materia.unidades) {
			unidades.push({ id: unidad.id, nombre: unidad.nombre, orden: unidad.orden });
			totalTemas += unidad.temas.length;
			await cargarTemas(baseDatos, materia.id, unidad);
		}

		await baseDatos.doc(`materias/${materia.id}`).set({
			nombre: materia.nombre,
			semestre: materia.semestre,
			optativa: materia.optativa,
			areaId: materia.areaId,
			unidades,
			totalTemas,
			orden,
		});
	}
}

async function cargarTemas(baseDatos: Firestore, materiaId: string, unidad: UnidadCatalogo): Promise<void> {
	for (const tema of unidad.temas) {
		const referencia = baseDatos.doc(`temas/${tema.id}`);
		const campos = { materiaId, unidadId: unidad.id, nombre: tema.nombre, orden: tema.orden };
		const documento = await referencia.get();
		// El contador solo se pone en 0 al crear el tema; después lo mantiene el Servidor.
		if (documento.exists) {
			await referencia.update(campos);
		} else {
			await referencia.set({ ...campos, retosDisponibles: { teoria: 0, practica: 0 } });
		}
		// Va aparte porque el catálogo lo lee cualquier cuenta con rol y el texto de la PUA solo el Servidor.
		await baseDatos.doc(`temasPua/${tema.id}`).set({ materiaId, textoPua: tema.textoPua });
	}
}

cargarDatos();
