/**
 * @file RecuadroArea.tsx
 * @description Recuadro del color de un área con el ícono de la materia encima. Llena el espacio que le da quien lo usa.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { useState } from 'react';

import { obtenerClaseArea } from './obtenerClaseArea';

import estilos from './RecuadroArea.module.css';

interface PropsRecuadroArea {
	areaId: string;
	materiaId: string;
}

export function RecuadroArea({ areaId, materiaId }: PropsRecuadroArea) {
	const [tieneIcono, setTieneIcono] = useState(true);

	function manejarError() {
		setTieneIcono(false);
	}

	// El ícono es decorativo: el nombre de la materia siempre está junto al recuadro.
	return (
		<div className={`${estilos.recuadro} ${obtenerClaseArea(areaId)}`}>
			{tieneIcono && (
				<img
					className={estilos.icono}
					src={`/iconos/materias/${materiaId}.svg`}
					alt=""
					onError={manejarError}
				/>
			)}
		</div>
	);
}
