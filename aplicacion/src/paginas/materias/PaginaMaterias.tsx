/**
 * @file PaginaMaterias.tsx
 * @description Pantalla con todas las materias, separadas en pestañas por semestre y una de optativas.
 * @requerimientos RF-05, RC-10, RI-06 | HU-05
 */
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useMaterias } from '../../hooks/useMaterias';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { ListaMaterias } from './ListaMaterias';

export function PaginaMaterias() {
	const { estado, datos, reintentar } = useMaterias();

	return (
		<PlantillaEstudiante>
			{estado === 'cargando' && <IndicadorCarga />}
			{estado === 'error' && <ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.materias} alReintentar={reintentar} />}
			{estado === 'con_datos' && datos !== null && (
				<ListaMaterias semestre={datos.semestre} materias={datos.materias} temasUsuario={datos.temasUsuario} />
			)}
		</PlantillaEstudiante>
	);
}
