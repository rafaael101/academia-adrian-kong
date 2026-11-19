/**
 * @file useReto.ts
 * @description Pide los retos de la práctica, uno por uno, envía sus respuestas y guarda el estado de la pantalla.
 * @requerimientos RF-08, RF-09, RF-10, RF-22, RF-50 | HU-08, HU-09, HU-11
 */
import { useEffect, useState } from 'react';

import { obtenerUltimaPractica } from '../servicios/practica';
import { enviarRespuesta, esErrorSinPractica, pedirSiguienteReto } from '../servicios/retos';

import type { EstadoPractica, RespuestaEnviarRespuesta, RespuestaPedirSiguienteReto } from '../tipos/retos';

interface PracticaReto {
	estado: EstadoPractica;
	entrega: RespuestaPedirSiguienteReto | null;
	// null mientras no hay resultado.
	respuesta: RespuestaEnviarRespuesta | null;
	materiaId: string;
	// Cambia con cada petición: sirve para que la pantalla empiece de nuevo con cada reto.
	numeroPedido: number;
	pedirSiguiente: () => void;
	enviar: (opcionElegida: number | null) => Promise<void>;
	reintentarEnvio: () => Promise<void>;
}

export function useReto(): PracticaReto {
	const [estado, setEstado] = useState<EstadoPractica>('cargando');
	const [entrega, setEntrega] = useState<RespuestaPedirSiguienteReto | null>(null);
	const [respuesta, setRespuesta] = useState<RespuestaEnviarRespuesta | null>(null);
	// Lo que se envió, para reintentar lo mismo aunque sea sin opción.
	const [opcionEnviada, setOpcionEnviada] = useState<number | null>(null);
	const [materiaId, setMateriaId] = useState('');
	const [numeroPedido, setNumeroPedido] = useState(1);

	useEffect(() => {
		// Si la pantalla se cierra o pide otro reto antes de terminar, el resultado viejo se descarta.
		let estaVigente = true;

		async function pedirReto() {
			setEstado('cargando');
			setRespuesta(null);
			try {
				const practica = await obtenerUltimaPractica();
				// En desarrollo React ejecuta el efecto dos veces: sin esta revisión se entregarían dos retos.
				if (!estaVigente) {
					return;
				}
				if (practica === null) {
					setEstado('sin_practica');
					return;
				}
				setMateriaId(practica.materiaId);

				const siguiente = await pedirSiguienteReto();
				if (estaVigente) {
					setEntrega(siguiente);
					setEstado(siguiente.reto === null ? 'vacio' : 'pregunta');
				}
			} catch (error) {
				if (estaVigente) {
					setEstado(esErrorSinPractica(error) ? 'sin_practica' : 'error');
				}
			}
		}

		pedirReto();

		return () => {
			estaVigente = false;
		};
	}, [numeroPedido]);

	function pedirSiguiente() {
		setNumeroPedido(numeroPedido + 1);
	}

	// Sin opción avisa que se agotó el tiempo.
	async function enviar(opcionElegida: number | null): Promise<void> {
		setOpcionEnviada(opcionElegida);
		setEstado('enviando');
		try {
			setRespuesta(await enviarRespuesta(opcionElegida));
			setEstado('resultado');
		} catch {
			setEstado('error_envio');
		}
	}

	// El Servidor registra un solo intento aunque la respuesta se envíe dos veces.
	async function reintentarEnvio(): Promise<void> {
		await enviar(opcionEnviada);
	}

	return { estado, entrega, respuesta, materiaId, numeroPedido, pedirSiguiente, enviar, reintentarEnvio };
}
