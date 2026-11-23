/**
 * @file elegirNombreVisible.ts
 * @description Elige el nombre con el que un estudiante aparece en el ranking.
 * @requerimientos RF-31, RNF-08 | HU-26
 */
import type { UsuarioVisible } from '../tipos/ranking';

export function elegirNombreVisible(usuario: UsuarioVisible): string {
	// RNF-08: Con el anonimato activo, el nombre real no llega al ranking.
	if (usuario.anonimo) {
		return usuario.alias;
	}
	return usuario.nombre;
}
