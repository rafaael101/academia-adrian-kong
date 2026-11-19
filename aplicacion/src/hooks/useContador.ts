/**
 * @file useContador.ts
 * @description Sube un segundo a la vez mientras está corriendo.
 * @requerimientos RF-51 | HU-11
 */
import { useEffect, useState } from 'react';

// RF-51: Solo informa; este tiempo no se envía al Servidor.
export function useContador(estaCorriendo: boolean): number {
	const [segundos, setSegundos] = useState(0);

	useEffect(() => {
		if (!estaCorriendo) {
			return;
		}
		const intervalo = setInterval(() => setSegundos((anterior) => anterior + 1), 1000);
		return () => clearInterval(intervalo);
	}, [estaCorriendo]);

	return segundos;
}
