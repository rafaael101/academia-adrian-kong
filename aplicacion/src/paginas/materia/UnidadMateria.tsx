/**
 * @file UnidadMateria.tsx
 * @description Unidad de una materia. Al pulsarla se abre o se cierra la tabla de sus temas.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { escribirConteo } from '../../logica/escribirConteo';
import { TablaTemas } from './TablaTemas';

import type { Tema, Unidad } from '../../tipos/catalogo';

import estilos from './UnidadMateria.module.css';

const TEXTOS = TEXTOS_INTERFAZ.catalogo;

interface PropsUnidadMateria {
	unidad: Unidad;
	temas: Tema[];
	estaAbierta: boolean;
	alPulsar: () => void;
}

export function UnidadMateria({ unidad, temas, estaAbierta, alPulsar }: PropsUnidadMateria) {
	return (
		<section>
			<button
				type="button"
				className={estaAbierta ? estilos.barraAbierta : estilos.barra}
				aria-expanded={estaAbierta}
				onClick={alPulsar}
			>
				<span className={estaAbierta ? estilos.flechaAbajo : estilos.flechaDerecha} />
				<span className={estilos.nombre}>
					{`${TEXTOS_INTERFAZ.materia.prefijoUnidad} ${unidad.orden}. ${unidad.nombre}`}
				</span>
				<span className={estilos.temas}>{escribirConteo(temas.length, TEXTOS.tema, TEXTOS.temas)}</span>
			</button>
			{estaAbierta && <TablaTemas temas={temas} />}
		</section>
	);
}
