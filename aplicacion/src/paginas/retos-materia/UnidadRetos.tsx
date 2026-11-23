/**
 * @file UnidadRetos.tsx
 * @description Unidad de la materia con sus conteos. Al pulsarla se abren o se cierran sus temas.
 * @requerimientos RF-43 | HU-29
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { escribirConteo } from '../../logica/escribirConteo';
import { escribirConteoRetos } from '../../logica/escribirConteoRetos';

import type { ReactNode } from 'react';
import type { Unidad } from '../../tipos/catalogo';
import type { ConteoRetos } from '../../tipos/docente';

import estilos from './UnidadRetos.module.css';

const TEXTOS = TEXTOS_INTERFAZ.retosMateria;

interface PropsUnidadRetos {
	unidad: Unidad;
	totalTemas: number;
	conteo: ConteoRetos;
	estaAbierta: boolean;
	alPulsar: () => void;
	children: ReactNode;
}

export function UnidadRetos({ unidad, totalTemas, conteo, estaAbierta, alPulsar, children }: PropsUnidadRetos) {
	const temas = escribirConteo(totalTemas, TEXTOS.tema, TEXTOS.temas);

	return (
		<section>
			<button
				type="button"
				className={estaAbierta ? estilos.barraAbierta : estilos.barra}
				aria-expanded={estaAbierta}
				onClick={alPulsar}
			>
				<span className={estaAbierta ? estilos.flechaAbajo : estilos.flechaDerecha} />
				<span className={estilos.nombre}>{`${TEXTOS.prefijoUnidad} ${unidad.orden}. ${unidad.nombre}`}</span>
				<span className={estilos.temas}>{`${temas} · ${escribirConteoRetos(conteo)}`}</span>
			</button>
			{estaAbierta && <div className={estilos.contenido}>{children}</div>}
		</section>
	);
}
