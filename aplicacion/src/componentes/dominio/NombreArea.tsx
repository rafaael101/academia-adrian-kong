/**
 * @file NombreArea.tsx
 * @description Nombre de un área escrito con su color, con un detalle opcional a la derecha.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { AREAS } from '../../constantes/areas';
import { obtenerClaseArea } from './obtenerClaseArea';

import estilos from './NombreArea.module.css';

interface PropsNombreArea {
	areaId: string;
	detalle?: string;
}

export function NombreArea({ areaId, detalle = '' }: PropsNombreArea) {
	const area = AREAS.find((opcion) => opcion.id === areaId);

	return (
		<p className={`${estilos.nombre} ${obtenerClaseArea(areaId)}`}>
			{area?.nombre}
			{detalle}
		</p>
	);
}
