/**
 * @file useCambiarAnonimato.ts
 * @description Guarda el cambio de la participación anónima.
 * @requerimientos RF-31, RNF-08 | HU-26
 */
import { useState } from 'react';

import { cambiarAnonimato } from '../servicios/ranking';

interface CambioAnonimato {
	// null mientras no se ha guardado un cambio.
	esAnonimoGuardado: boolean | null;
	estaGuardando: boolean;
	tieneError: boolean;
	cambiar: (esAnonimo: boolean) => Promise<void>;
}

export function useCambiarAnonimato(alGuardar: () => void): CambioAnonimato {
	const [esAnonimoGuardado, setAnonimoGuardado] = useState<boolean | null>(null);
	const [estaGuardando, setEstaGuardando] = useState(false);
	const [tieneError, setTieneError] = useState(false);

	async function cambiar(esAnonimo: boolean): Promise<void> {
		setEstaGuardando(true);
		setTieneError(false);
		try {
			const respuesta = await cambiarAnonimato(esAnonimo);
			setAnonimoGuardado(respuesta.anonimo);
			alGuardar();
		} catch {
			// RF-31: El interruptor conserva el valor que tenía.
			setTieneError(true);
		}
		setEstaGuardando(false);
	}

	return { esAnonimoGuardado, estaGuardando, tieneError, cambiar };
}
