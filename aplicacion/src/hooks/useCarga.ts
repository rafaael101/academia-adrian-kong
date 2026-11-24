/**
 * @file useCarga.ts
 * @description Hook común de las pantallas que cargan datos: ejecuta la carga y guarda su estado y su resultado.
 * @requerimientos RI-05 | transversal
 */
import { useEffect, useState } from 'react';

import type { EstadoPantalla } from '../tipos/pantalla';

// D es el tipo de los datos que carga cada pantalla.
export interface Carga<D> {
	estado: EstadoPantalla;
	datos: D | null;
	reintentar: () => void;
}

/** La función cargar debe estar declarada fuera del componente; si cambia en cada dibujo, la carga no termina. */
export function useCarga<D>(cargar: (id: string) => Promise<D>, id = ''): Carga<D> {
	const [estado, setEstado] = useState<EstadoPantalla>('cargando');
	const [datos, setDatos] = useState<D | null>(null);
	const [intento, setIntento] = useState(1);

	useEffect(() => {
		// Si la pantalla se cierra o pide otra cosa antes de terminar, el resultado viejo se descarta.
		let estaVigente = true;

		async function ejecutarCarga() {
			setEstado('cargando');
			try {
				const resultado = await cargar(id);
				if (estaVigente) {
					setDatos(resultado);
					setEstado('con_datos');
				}
			} catch {
				if (estaVigente) {
					setEstado('error');
				}
			}
		}

		ejecutarCarga();

		return () => {
			estaVigente = false;
		};
	}, [cargar, id, intento]);

	function reintentar() {
		setIntento(intento + 1);
	}

	return { estado, datos, reintentar };
}
