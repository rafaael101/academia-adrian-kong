/**
 * @file PaginaInicio.tsx
 * @description Pantalla de llegada del estudiante con perfil. Por ahora muestra las materias de su semestre.
 * @requerimientos RF-05, RC-10, RI-06 | HU-01, HU-05
 */
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useMateriasSemestre } from '../../hooks/useMateriasSemestre';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { TusMaterias } from './TusMaterias';

import estilos from './PaginaInicio.module.css';

export function PaginaInicio() {
	const { estado, datos, reintentar } = useMateriasSemestre();

	return (
		<PlantillaEstudiante>
			{estado === 'cargando' && <IndicadorCarga />}
			{estado === 'error' && <ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.inicio} alReintentar={reintentar} />}
			{estado === 'con_datos' && datos !== null && (
				<div className={estilos.pagina}>
					<div className={estilos.principal}>
						<TusMaterias semestre={datos.semestre} materias={datos.materias} />
					</div>
				</div>
			)}
		</PlantillaEstudiante>
	);
}
