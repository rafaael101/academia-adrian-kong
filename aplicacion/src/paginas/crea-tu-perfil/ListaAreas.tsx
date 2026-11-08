/**
 * @file ListaAreas.tsx
 * @description Las 9 áreas de interés y la opción "Aún no lo sé", cada una con su estado.
 * @requerimientos RF-04, RF-49 | HU-03
 */
import { AREAS } from '../../constantes/areas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { OpcionPerfil } from './OpcionPerfil';

import type { Area } from '../../tipos/perfil';

import estilos from './ListaAreas.module.css';

interface PropsListaAreas {
	areasElegidas: string[];
	areaRechazada: Area | null;
	estaIndeciso: boolean;
	alPulsarArea: (area: Area) => void;
	alPulsarAunNoSe: () => void;
}

export function ListaAreas({
	areasElegidas,
	areaRechazada,
	estaIndeciso,
	alPulsarArea,
	alPulsarAunNoSe,
}: PropsListaAreas) {
	function obtenerEstado(area: Area): 'normal' | 'elegida' | 'rechazada' {
		if (areasElegidas.includes(area.id)) {
			return 'elegida';
		}
		if (areaRechazada !== null && areaRechazada.id === area.id) {
			return 'rechazada';
		}
		return 'normal';
	}

	return (
		<div className={estilos.lista}>
			{AREAS.map((area) => (
				<OpcionPerfil
					key={area.id}
					forma="area"
					texto={area.nombre}
					estado={obtenerEstado(area)}
					alPulsar={() => alPulsarArea(area)}
				/>
			))}
			<OpcionPerfil
				forma="area"
				texto={TEXTOS_INTERFAZ.creaTuPerfil.aunNoSe}
				estado={estaIndeciso ? 'elegida' : 'normal'}
				alPulsar={alPulsarAunNoSe}
			/>
		</div>
	);
}
