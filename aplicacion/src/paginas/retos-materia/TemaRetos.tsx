/**
 * @file TemaRetos.tsx
 * @description Tema de una unidad con su conteo. Al abrirlo muestra la tabla de sus retos que pasan el filtro o, si no
 * hay ninguno, el texto que corresponde.
 * @requerimientos RF-43 | HU-29
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { contarRetos } from '../../logica/contarRetos';
import { escribirConteoRetos } from '../../logica/escribirConteoRetos';
import { filtrarRetos } from '../../logica/filtrarRetos';
import { TablaRetos } from './TablaRetos';

import type { Tema } from '../../tipos/catalogo';
import type { FiltroEstados, RetoDocente } from '../../tipos/docente';

import estilos from './TemaRetos.module.css';

const TEXTOS = TEXTOS_INTERFAZ.retosMateria;

interface PropsTemaRetos {
	tema: Tema;
	retos: RetoDocente[];
	filtro: FiltroEstados;
	estaAbierto: boolean;
	alPulsar: () => void;
}

export function TemaRetos({ tema, retos, filtro, estaAbierto, alPulsar }: PropsTemaRetos) {
	const visibles = filtrarRetos(retos, filtro);

	return (
		<div>
			<button
				type="button"
				className={estaAbierto ? estilos.barraAbierta : estilos.barra}
				aria-expanded={estaAbierto}
				onClick={alPulsar}
			>
				<span className={estaAbierto ? estilos.flechaAbajo : estilos.flechaDerecha} />
				<span className={estilos.nombre}>{tema.nombre}</span>
				<span className={estilos.conteo}>{escribirConteoRetos(contarRetos(retos))}</span>
			</button>
			{estaAbierto && retos.length === 0 && <p className={estilos.mensaje}>{TEXTOS.temaSinRetos}</p>}
			{estaAbierto && retos.length > 0 && visibles.length === 0 && (
				<p className={estilos.mensaje}>{TEXTOS.temaSinCoincidencias}</p>
			)}
			{estaAbierto && visibles.length > 0 && <TablaRetos retos={visibles} />}
		</div>
	);
}
