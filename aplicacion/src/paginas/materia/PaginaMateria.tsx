/**
 * @file PaginaMateria.tsx
 * @description Pantalla de una materia con sus unidades y temas. Si la materia no existe, lleva a Inicio.
 * @requerimientos RF-05, RC-10, RI-06 | HU-05
 */
import { Navigate, useParams } from 'react-router';

import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useMateria } from '../../hooks/useMateria';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { ContenidoMateria } from './ContenidoMateria';

export function PaginaMateria() {
	const { materiaId = '' } = useParams();
	const { estado, datos, reintentar } = useMateria(materiaId);

	// Con replace, "Atrás" no regresa a la dirección de la materia que no existe.
	if (estado === 'con_datos' && datos !== null && datos.materia === null) {
		return <Navigate to={RUTAS.inicio} replace />;
	}

	return (
		<PlantillaEstudiante>
			{estado === 'cargando' && <IndicadorCarga />}
			{estado === 'error' && <ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.materia} alReintentar={reintentar} />}
			{estado === 'con_datos' && datos !== null && datos.materia !== null && (
				<ContenidoMateria materia={datos.materia} temas={datos.temas} />
			)}
		</PlantillaEstudiante>
	);
}
