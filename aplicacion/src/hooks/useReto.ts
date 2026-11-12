/**
 * @file useReto.ts
 * @description Pide los retos de la práctica, uno por uno, y guarda el estado de la pantalla del reto.
 * @requerimientos RF-08 | HU-08
 */
import { useEffect, useState } from 'react';

import { obtenerUltimaPractica } from '../servicios/practica';
import { esErrorSinPractica, pedirSiguienteReto } from '../servicios/retos';

import type { RespuestaPedirSiguienteReto } from '../tipos/retos';

type EstadoPractica = 'cargando' | 'error' | 'vacio' | 'sin_practica' | 'pregunta';

interface PracticaReto {
	estado: EstadoPractica;
	entrega: RespuestaPedirSiguienteReto | null;
	materiaId: string;
	// Cambia con cada petición: sirve para que la pantalla empiece de nuevo con cada reto.
	numeroPedido: number;
	pedirSiguiente: () => void;
}

export function useReto(): PracticaReto {
	const [estado, setEstado] = useState<EstadoPractica>('cargando');
	const [entrega, setEntrega] = useState<RespuestaPedirSiguienteReto | null>(null);
	const [materiaId, setMateriaId] = useState('');
	const [numeroPedido, setNumeroPedido] = useState(1);

	useEffect(() => {
		// Si la pantalla se cierra o pide otro reto antes de terminar, el resultado viejo se descarta.
		let estaVigente = true;

		async function pedirReto() {
			setEstado('cargando');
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

				const respuesta = await pedirSiguienteReto();
				if (estaVigente) {
					setEntrega(respuesta);
					setEstado(respuesta.reto === null ? 'vacio' : 'pregunta');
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

	return { estado, entrega, materiaId, numeroPedido, pedirSiguiente };
}
