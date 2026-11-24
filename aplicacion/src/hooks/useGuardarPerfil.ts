/**
 * @file useGuardarPerfil.ts
 * @description Guarda el perfil inicial y después vuelve a verificar la cuenta para pasar a Inicio.
 * @requerimientos RF-04, RF-49 | HU-03
 */
import { useState } from 'react';

import { crearPerfil } from '../servicios/perfil';
import { useSesion } from './useSesion';

interface GuardadoPerfil {
	estaGuardando: boolean;
	tieneError: boolean;
	guardar: (semestre: number, areasInteres: string[]) => Promise<void>;
}

export function useGuardarPerfil(): GuardadoPerfil {
	const { confirmarPerfil } = useSesion();
	const [estaGuardando, setEstaGuardando] = useState(false);
	const [tieneError, setTieneError] = useState(false);

	async function guardar(semestre: number, areasInteres: string[]): Promise<void> {
		setEstaGuardando(true);
		setTieneError(false);

		try {
			await crearPerfil(semestre, areasInteres);
		} catch {
			setTieneError(true);
			setEstaGuardando(false);
			return;
		}

		// El perfil ya se guardó. Si esta verificación falla, el contexto muestra el aviso de cuenta no
		// verificada con "Reintentar"; no es un error de guardado y el perfil no se vuelve a escribir.
		await confirmarPerfil();
	}

	return { estaGuardando, tieneError, guardar };
}
