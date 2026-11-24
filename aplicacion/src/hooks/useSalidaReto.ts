/**
 * @file useSalidaReto.ts
 * @description Detiene la salida de la pantalla mientras hay un reto sin responder y espera la confirmación.
 * @requerimientos RF-22 | HU-08, HU-11
 */
import { useEffect } from 'react';
import { useBlocker } from 'react-router';

interface SalidaReto {
	debePreguntar: boolean;
	seguir: () => void;
	salir: () => void;
}

export function useSalidaReto(debeConfirmar: boolean): SalidaReto {
	// Detiene tanto "Salir" como "Atrás" dentro de la aplicación.
	const bloqueo = useBlocker(debeConfirmar);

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

	// Si el reto deja de estar sin responder con el diálogo abierto, la salida se cancela.
	useEffect(() => {
		if (!debeConfirmar && bloqueo.state === 'blocked') {
			bloqueo.reset();
		}
	}, [debeConfirmar, bloqueo]);

	function seguir() {
		if (bloqueo.state === 'blocked') {
			bloqueo.reset();
		}
	}

	function salir() {
		if (bloqueo.state === 'blocked') {
			bloqueo.proceed();
		}
	}

	return { debePreguntar: bloqueo.state === 'blocked', seguir, salir };
}
