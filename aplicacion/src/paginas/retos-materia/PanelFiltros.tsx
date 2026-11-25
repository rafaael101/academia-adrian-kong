/**
 * @file PanelFiltros.tsx
 * @description Panel "Mostrar retos" con las casillas "Sin revisar" y "Revisados" y sus conteos. No cambia la ruta.
 * @requerimientos RF-43 | HU-29
 */
import { Casilla } from '../../componentes/base/Casilla';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { ConteoRetos, FiltroEstados } from '../../tipos/docente';

import estilos from './PanelFiltros.module.css';

const TEXTOS = TEXTOS_INTERFAZ.retosMateria;

interface PropsPanelFiltros {
	filtro: FiltroEstados;
	conteo: ConteoRetos;
	alCambiar: (filtro: FiltroEstados) => void;
}

export function PanelFiltros({ filtro, conteo, alCambiar }: PropsPanelFiltros) {
	function manejarSinRevisar() {
		alCambiar({ ...filtro, sinRevisar: !filtro.sinRevisar });
	}

	function manejarRevisados() {
		alCambiar({ ...filtro, revisados: !filtro.revisados });
	}

	return (
		<aside className={estilos.panel}>
			<h2 className={estilos.titulo}>{TEXTOS.mostrarRetos}</h2>
			<label className={estilos.opcion}>
				<Casilla
					nombre={TEXTOS.casillaSinRevisar}
					estaMarcada={filtro.sinRevisar}
					estaDeshabilitada={false}
					alCambiar={manejarSinRevisar}
				/>
				<span className={estilos.nombre}>{TEXTOS.casillaSinRevisar}</span>
				<span className={estilos.conteo}>{conteo.sinRevisar}</span>
			</label>
			<label className={estilos.opcion}>
				<Casilla
					nombre={TEXTOS.casillaRevisados}
					estaMarcada={filtro.revisados}
					estaDeshabilitada={false}
					alCambiar={manejarRevisados}
				/>
				<span className={estilos.nombre}>{TEXTOS.casillaRevisados}</span>
				<span className={estilos.conteo}>{conteo.revisados}</span>
			</label>
			<p className={estilos.nota}>{TEXTOS.nota}</p>
		</aside>
	);
}
