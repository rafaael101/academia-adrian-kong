/**
 * @file ExtractoRanking.tsx
 * @description Primeros lugares del ranking de la semana en Inicio.
 * @requerimientos RF-27, RC-04, RC-05, RC-06 | HU-25
 */
import { Link } from 'react-router';

import { TablaRanking } from '../../componentes/dominio/TablaRanking';
import { FILAS_EXTRACTO } from '../../constantes/reglasJuego';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { RankingSemanal } from '../../tipos/ranking';

import estilos from './ExtractoRanking.module.css';

const TEXTOS = TEXTOS_INTERFAZ.extractoRanking;

interface PropsExtractoRanking {
	ranking: RankingSemanal;
}

export function ExtractoRanking({ ranking }: PropsExtractoRanking) {
	const { posicion, top } = ranking;
	const estaVacio = top.length === 0;
	const debeInvitar = !estaVacio && posicion.lugar === null;

	return (
		<section className={estilos.extracto}>
			<div className={estilos.encabezado}>
				<h2 className={estilos.titulo}>{TEXTOS.titulo}</h2>
				<p className={estilos.cierre}>{TEXTOS.cierre}</p>
			</div>
			{estaVacio && <p className={estilos.texto}>{TEXTOS.vacio}</p>}
			{!estaVacio && <TablaRanking filas={top.slice(0, FILAS_EXTRACTO)} lugarPropio={posicion.lugar} />}
			{debeInvitar && <p className={estilos.texto}>{TEXTOS.sinPuntos}</p>}
			<Link to={RUTAS.ranking} className={estilos.enlace}>
				{TEXTOS.verMejores}
			</Link>
		</section>
	);
}
