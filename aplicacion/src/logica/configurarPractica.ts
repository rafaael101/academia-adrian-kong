/**
 * @file configurarPractica.ts
 * @description Calcula los temas elegidos de una práctica y la selección con la que empieza el panel.
 * @requerimientos RF-06, RF-44 | HU-06, HU-07
 */
import { tieneRetos } from './tieneRetos';

import type { Tema } from '../tipos/catalogo';
import type { SeleccionPractica, UltimaPractica } from '../tipos/practica';

/** Marca el tema pulsado o lo desmarca si ya estaba. Un tema sin retos no se puede elegir. */
export function alternarTema(temas: Tema[], temaIds: string[], temaPulsado: Tema): string[] {
	if (temaIds.includes(temaPulsado.id)) {
		return temaIds.filter((temaId) => temaId !== temaPulsado.id);
	}
	if (!tieneRetos(temaPulsado)) {
		return temaIds;
	}
	return ordenarTemaIds(temas, [...temaIds, temaPulsado.id]);
}

/** Ordena los temas elegidos como aparecen en la materia. Los que no son de la materia se quitan. */
export function ordenarTemaIds(temas: Tema[], temaIds: string[]): string[] {
	const temasElegidos = temas.filter((tema) => temaIds.includes(tema.id));
	return temasElegidos.map((tema) => tema.id);
}

/** Sin práctica para precargar, empieza sin temas, en Práctica y Normal. Los temas sin retos no se precargan. */
export function crearSeleccion(temas: Tema[], practica: UltimaPractica | null): SeleccionPractica {
	if (practica === null) {
		return { temaIds: [], modalidad: 'practica', modo: 'normal' };
	}
	const temasConRetos = temas.filter(tieneRetos);
	const temaIds = ordenarTemaIds(temasConRetos, practica.temaIds);
	return { temaIds, modalidad: practica.modalidad, modo: practica.modo };
}
