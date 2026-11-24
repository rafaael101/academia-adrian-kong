/**
 * @file catalogo.ts
 * @description Lee de Firestore las materias y los temas del catálogo.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { collection, doc, getDoc, getDocsFromServer, query, where } from 'firebase/firestore';

import { baseDatos } from './firebase';

import type { QueryDocumentSnapshot } from 'firebase/firestore';
import type { Materia, Tema } from '../tipos/catalogo';

// Las listas usan getDocsFromServer porque, sin conexión, getDocs no falla: regresa solo lo que ya tenía en memoria
// y la pantalla mostraría un catálogo incompleto en lugar de su error.
export async function obtenerMaterias(): Promise<Materia[]> {
	const resultado = await getDocsFromServer(collection(baseDatos, 'materias'));
	return ordenarMaterias(resultado.docs.map(convertirMateria));
}

export async function obtenerMateriasSemestre(semestre: number): Promise<Materia[]> {
	const consulta = query(collection(baseDatos, 'materias'), where('semestre', '==', semestre));
	const resultado = await getDocsFromServer(consulta);
	return ordenarMaterias(resultado.docs.map(convertirMateria));
}

/** Regresa null si la materia no existe. */
export async function obtenerMateria(materiaId: string): Promise<Materia | null> {
	const documento = await getDoc(doc(baseDatos, 'materias', materiaId));
	if (!documento.exists()) {
		return null;
	}
	return convertirMateria(documento);
}

/** Regresa los temas en el orden de la materia: por unidad y, dentro de ella, por su orden. */
export async function obtenerTemas(materia: Materia): Promise<Tema[]> {
	const consulta = query(collection(baseDatos, 'temas'), where('materiaId', '==', materia.id));
	const resultado = await getDocsFromServer(consulta);
	const temas = resultado.docs.map(convertirTema);

	// Se ordena aquí y no en la consulta para no necesitar un índice compuesto.
	const temasOrdenados: Tema[] = [];
	for (const unidad of materia.unidades) {
		const temasUnidad = temas.filter((tema) => tema.unidadId === unidad.id);
		temasUnidad.sort((primero, segundo) => primero.orden - segundo.orden);
		temasOrdenados.push(...temasUnidad);
	}
	return temasOrdenados;
}

function ordenarMaterias(materias: Materia[]): Materia[] {
	return materias.sort((primera, segunda) => primera.orden - segunda.orden);
}

function convertirMateria(documento: QueryDocumentSnapshot): Materia {
	const campos = documento.data();
	return {
		id: documento.id,
		nombre: campos.nombre,
		semestre: campos.semestre,
		optativa: campos.optativa,
		areaId: campos.areaId,
		unidades: campos.unidades,
		totalTemas: campos.totalTemas,
		orden: campos.orden,
	};
}

function convertirTema(documento: QueryDocumentSnapshot): Tema {
	const campos = documento.data();
	return {
		id: documento.id,
		materiaId: campos.materiaId,
		unidadId: campos.unidadId,
		nombre: campos.nombre,
		orden: campos.orden,
		retosDisponibles: campos.retosDisponibles,
	};
}
