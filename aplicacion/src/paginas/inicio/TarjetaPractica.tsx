/**
 * @file TarjetaPractica.tsx
 * @description Tarjeta con los temas, la materia, la modalidad y el modo de la última práctica.
 * @requerimientos RF-44 | HU-07
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { unirNombres } from '../../logica/unirNombres';

import type { ResumenPractica } from '../../hooks/useUltimaPractica';

import estilos from './TarjetaPractica.module.css';

const TEXTOS = TEXTOS_INTERFAZ.inicio;

interface PropsTarjetaPractica {
	resumen: ResumenPractica;
}

export function TarjetaPractica({ resumen }: PropsTarjetaPractica) {
	const { practica, materia, nombresTemas } = resumen;

	const modalidad = practica.modalidad === 'teoria' ? TEXTOS.teoria : TEXTOS.practica;
	const modo = practica.modo === 'normal' ? TEXTOS.modoNormal : TEXTOS.modoEntrenamiento;

	return (
		<div className={estilos.tarjeta}>
			<p className={estilos.etiqueta}>{TEXTOS.ultimaPractica}</p>
			<h1 className={estilos.temas}>{unirNombres(nombresTemas)}</h1>
			<p className={estilos.detalle}>
				{materia !== null && `${materia.nombre} · `}
				{`${modalidad} · ${modo}`}
			</p>
		</div>
	);
}
