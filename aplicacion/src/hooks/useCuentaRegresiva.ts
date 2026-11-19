/**
 * @file useCuentaRegresiva.ts
 * @description Baja un segundo a la vez y avisa al llegar a 0.
 * @requerimientos RF-22 | HU-11
 */
import { useEffect, useState } from 'react';

// RF-22: El tiempo lo mide el Servidor; esta cuenta solo se muestra.
export function useCuentaRegresiva(segundos: number, estaCorriendo: boolean, alTerminar: () => void): number {
	const [restante, setRestante] = useState(segundos);

	useEffect(() => {
		if (!estaCorriendo) {
			return;
		}
		const intervalo = setInterval(() => setRestante((anterior) => Math.max(anterior - 1, 0)), 1000);
		return () => clearInterval(intervalo);
	}, [estaCorriendo]);

	// Al terminar se envía la respuesta, la cuenta deja de correr y por eso no vuelve a avisar.
	useEffect(() => {
		if (restante === 0 && estaCorriendo) {
			alTerminar();
		}
	}, [restante, estaCorriendo, alTerminar]);

	return restante;
}
