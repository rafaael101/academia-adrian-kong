/**
 * @file useSalidaEdicion.ts
 * @description Detiene la salida de Editar reto mientras hay cambios sin guardar y espera la confirmación. También
 * detiene "Cerrar sesión".
 * @requerimientos RF-57 | HU-29
 */
import { useEffect, useState } from 'react';
import { useBlocker } from 'react-router';

import { useSesion } from './useSesion';

interface SalidaEdicion {
	debePreguntar: boolean;
	seguir: () => void;
	salir: () => void;
	pedirCerrarSesion: () => void;
}

export function useSalidaEdicion(debeConfirmar: boolean): SalidaEdicion {
	const { cerrarSesion } = useSesion();
	// Detiene las migas, la barra, "Cancelar" y "Atrás" dentro de la aplicación.
	const bloqueo = useBlocker(debeConfirmar);
	// Cerrar sesión no cambia la ruta, así que el bloqueo no lo detiene: se pregunta aparte.
	const [debeCerrarSesion, setDebeCerrarSesion] = useState(false);

	useEffect(() => {
		// Recargar o cerrar la pestaña no pasa por el enrutador: lo pregunta el navegador.
		function manejarCierre(evento: BeforeUnloadEvent) {
			evento.preventDefault();
		}

		if (!debeConfirmar) {
			return;
		}
		window.addEventListener('beforeunload', manejarCierre);
		return () => window.removeEventListener('beforeunload', manejarCierre);
	}, [debeConfirmar]);

	// Si ya no hay cambios con el diálogo abierto, la salida se cancela.
	useEffect(() => {
		if (!debeConfirmar && bloqueo.state === 'blocked') {
			bloqueo.reset();
		}
	}, [debeConfirmar, bloqueo]);

	function pedirCerrarSesion() {
		if (!debeConfirmar) {
			cerrarSesion();
			return;
		}
		setDebeCerrarSesion(true);
	}

	function seguir() {
		setDebeCerrarSesion(false);
		if (bloqueo.state === 'blocked') {
			bloqueo.reset();
		}
	}

	function salir() {
		if (debeCerrarSesion) {
			cerrarSesion();
			return;
		}
		if (bloqueo.state === 'blocked') {
			bloqueo.proceed();
		}
	}

	return { debePreguntar: bloqueo.state === 'blocked' || debeCerrarSesion, seguir, salir, pedirCerrarSesion };
}
