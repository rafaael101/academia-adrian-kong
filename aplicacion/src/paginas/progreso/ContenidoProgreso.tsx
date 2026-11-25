/**
 * @file ContenidoProgreso.tsx
 * @description Pestañas de Progreso: por tema y por área.
 * @requerimientos RF-17 | HU-23
 */
import { useState } from 'react';

import { Pestanias } from '../../componentes/base/Pestanias';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { ProgresoPorArea } from './ProgresoPorArea';
import { ProgresoPorTema } from './ProgresoPorTema';

import type { DatosProgreso } from '../../hooks/useProgreso';

import estilos from './ContenidoProgreso.module.css';

const TEXTOS = TEXTOS_INTERFAZ.progreso;
const ID_TEMA = 'tema';
const ID_AREA = 'area';
const OPCIONES = [
	{ id: ID_TEMA, texto: TEXTOS.porTema },
	{ id: ID_AREA, texto: TEXTOS.porArea },
];

interface PropsContenidoProgreso {
	datosProgreso: DatosProgreso;
}

export function ContenidoProgreso({ datosProgreso }: PropsContenidoProgreso) {
	const [pestania, setPestania] = useState(ID_TEMA);

	return (
		<section>
			<Pestanias opciones={OPCIONES} elegida={pestania} alElegir={setPestania} />
			<h1 className={estilos.titulo}>{pestania === ID_TEMA ? TEXTOS.tituloMateria : TEXTOS.tituloArea}</h1>
			{pestania === ID_TEMA && <ProgresoPorTema datosProgreso={datosProgreso} />}
			{pestania === ID_AREA && <ProgresoPorArea datosProgreso={datosProgreso} />}
		</section>
	);
}
