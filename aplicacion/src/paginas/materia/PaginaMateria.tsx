/**
 * @file PaginaMateria.tsx
 * @description Pantalla de una materia con sus unidades, sus temas y el panel para configurar la práctica. Si la
 * materia no existe, lleva a Inicio.
 * @requerimientos RF-05, RF-06, RF-44, RC-10, RI-06 | HU-05, HU-06, HU-07
 */
import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router';

import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useMateria } from '../../hooks/useMateria';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { ContenidoMateria } from './ContenidoMateria';

export function PaginaMateria() {
	const { materiaId = '' } = useParams();
	const { state } = useLocation();
	const navegar = useNavigate();

	const tieneMarca = state !== null && state.debePrecargar === true;
	// Se recuerda aquí porque la marca se borra en cuanto se abre la pantalla.
	const [debePrecargar] = useState(tieneMarca);
	const { estado, datos, reintentar } = useMateria(materiaId, debePrecargar);

	// La marca de "Jugar" se usa una sola vez: sin borrarla, al recargar la página se volvería a precargar.
	useEffect(() => {
		if (tieneMarca) {
			navegar(`${RUTAS.materias}/${materiaId}`, { replace: true });
		}
	}, [tieneMarca, materiaId, navegar]);

	// Con replace, "Atrás" no regresa a la dirección de la materia que no existe.
	if (estado === 'con_datos' && datos !== null && datos.materia === null) {
		return <Navigate to={RUTAS.inicio} replace />;
	}

	return (
		<PlantillaEstudiante>
			{estado === 'cargando' && <IndicadorCarga />}
			{estado === 'error' && <ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.materia} alReintentar={reintentar} />}
			{estado === 'con_datos' && datos !== null && datos.materia !== null && (
				<ContenidoMateria
					materia={datos.materia}
					temas={datos.temas}
					practica={datos.practica}
					temasUsuario={datos.temasUsuario}
				/>
			)}
		</PlantillaEstudiante>
	);
}
