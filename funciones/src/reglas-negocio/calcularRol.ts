/**
 * @file calcularRol.ts
 * @description Decide el rol de una cuenta según si su correo está en la lista de docentes autorizados.
 * @requerimientos RF-02, RF-48 | HU-02
 */
import type { Rol } from '../tipos/cuenta';

export function calcularRol(estaEnLista: boolean): Rol {
	if (estaEnLista) {
		return 'docente';
	}
	return 'estudiante';
}
