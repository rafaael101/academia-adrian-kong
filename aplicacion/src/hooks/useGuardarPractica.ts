/**
 * @file useGuardarPractica.ts
 * @description Guarda la configuración de la práctica y después lleva a la pantalla del reto.
 * @requerimientos RF-06 | HU-06
 */
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { RUTAS } from '../constantes/rutas';
import { guardarUltimaPractica } from '../servicios/practica';

import type { UltimaPractica } from '../tipos/practica';

interface GuardadoPractica {
	estaGuardando: boolean;
	tieneError: boolean;
	guardar: (practica: UltimaPractica) => Promise<void>;
}

export function useGuardarPractica(): GuardadoPractica {
	const navegar = useNavigate();
	const [estaGuardando, setEstaGuardando] = useState(false);
	const [tieneError, setTieneError] = useState(false);

	async function guardar(practica: UltimaPractica): Promise<void> {
		setEstaGuardando(true);
		setTieneError(false);

		try {
			await guardarUltimaPractica(practica);
		} catch {
			setTieneError(true);
			setEstaGuardando(false);
			return;
		}

		navegar(RUTAS.practica);
	}

	return { estaGuardando, tieneError, guardar };
}
