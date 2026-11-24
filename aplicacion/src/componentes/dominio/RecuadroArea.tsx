/**
 * @file RecuadroArea.tsx
 * @description Recuadro del color de un área. Llena el espacio que le da quien lo usa.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { obtenerClaseArea } from './obtenerClaseArea';

import estilos from './RecuadroArea.module.css';

interface PropsRecuadroArea {
	areaId: string;
}

export function RecuadroArea({ areaId }: PropsRecuadroArea) {
	return <div className={`${estilos.recuadro} ${obtenerClaseArea(areaId)}`} />;
}
