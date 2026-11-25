/**
 * @file ContenidoRanking.tsx
 * @description Contenido del ranking: la tabla y, a la derecha, la semana propia y las notas.
 * @requerimientos RF-27, RC-04, RC-05, RC-06 | HU-25
 */
import { TablaRanking } from '../../componentes/dominio/TablaRanking';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { formatearSemana } from '../../logica/formatearSemana';
import { TarjetaSemana } from './TarjetaSemana';

import type { ReactNode } from 'react';
import type { RankingSemanal } from '../../tipos/ranking';

import estilos from './ContenidoRanking.module.css';

const TEXTOS = TEXTOS_INTERFAZ.ranking;

interface PropsContenidoRanking {
	ranking: RankingSemanal;
	// La tarjeta de la participación anónima.
	children: ReactNode;
}

export function ContenidoRanking({ ranking, children }: PropsContenidoRanking) {
	const { posicion, top } = ranking;
	const estaVacio = top.length === 0;

	return (
		<div className={estilos.pagina}>
			<section>
				<h1 className={estilos.titulo}>{TEXTOS.titulo}</h1>
				<p className={estilos.rango}>{formatearSemana(posicion.semanaId)}</p>
				{estaVacio && <p className={estilos.vacio}>{TEXTOS.vacio}</p>}
				{!estaVacio && <TablaRanking filas={top} lugarPropio={posicion.lugar} />}
			</section>
			<aside className={estilos.lateral}>
				{!estaVacio && <TarjetaSemana posicion={posicion} />}
				{children}
				<div className={estilos.mascota}>
					<img src="/imagenes/mascota-platanos.png" alt="" />
					<p>{TEXTOS.reinicio}</p>
				</div>
				<p className={estilos.nota}>{TEXTOS.nota}</p>
			</aside>
		</div>
	);
}
