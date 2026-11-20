/**
 * @file useSesion.ts
 * @description Da acceso al estado de la cuenta guardado en el contexto de sesión.
 * @requerimientos RF-01, RF-03 | HU-01
 */
import { useContext } from 'react';

import { ContextoSesion } from '../contextos/ContextoSesion';

import type { ValorSesion } from '../contextos/ContextoSesion';

export function useSesion(): ValorSesion {
	const sesion = useContext(ContextoSesion);
	if (sesion === null) {
		throw new Error('useSesion se debe usar dentro de ProveedorSesion');
	}
	return sesion;
}
