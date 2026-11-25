/**
 * @file PaginaRetosMateria.tsx
 * @description Pantalla con los retos de una materia del docente, por unidad y tema. Si la materia no existe o no está
 * asignada, lleva a Mis materias.
 * @requerimientos RF-43, RI-06 | HU-29
 */
import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router';

import { AvisoFlotante } from '../../componentes/base/AvisoFlotante';
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { DURACION_AVISO_MS } from '../../constantes/reglasJuego';
import { crearRutaRetosMateria, RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useRetosMateria } from '../../hooks/useRetosMateria';
import { PlantillaDocente } from '../plantillas/PlantillaDocente';
import { ContenidoRetosMateria } from './ContenidoRetosMateria';

export function PaginaRetosMateria() {
	const { materiaId = '' } = useParams();
	const { state } = useLocation();
	const navegar = useNavigate();

	// Al volver de Editar reto llegan el aviso y el tema que se abre. Se recuerdan aquí porque se borran enseguida.
	const tieneAvisoGuardado = state !== null && state.retoGuardado === true;
	const [temaGuardado] = useState<string | null>(tieneAvisoGuardado ? state.temaId : null);
	const [debeMostrarAviso, setDebeMostrarAviso] = useState(tieneAvisoGuardado);
	const { estado, datos, reintentar } = useRetosMateria(materiaId);

	// Sin borrarlas, al recargar la página se volverían a usar.
	useEffect(() => {
		if (tieneAvisoGuardado) {
			navegar(crearRutaRetosMateria(materiaId), { replace: true });
		}
	}, [tieneAvisoGuardado, materiaId, navegar]);

	useEffect(() => {
		if (!debeMostrarAviso) {
			return;
		}
		const temporizador = setTimeout(() => setDebeMostrarAviso(false), DURACION_AVISO_MS);
		return () => clearTimeout(temporizador);
	}, [debeMostrarAviso]);

	// Con replace, "Atrás" no regresa a la dirección de una materia que no existe o no está asignada.
	if (estado === 'con_datos' && datos !== null && datos.materia === null) {
		return <Navigate to={RUTAS.misMaterias} replace />;
	}

	return (
		<PlantillaDocente>
			{estado === 'cargando' && <IndicadorCarga />}
			{estado === 'error' && (
				<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.retosMateria} alReintentar={reintentar} />
			)}
			{estado === 'con_datos' && datos !== null && datos.materia !== null && (
				<ContenidoRetosMateria
					materia={datos.materia}
					temas={datos.temas}
					retos={datos.retos}
					temaGuardado={temaGuardado}
				/>
			)}
			{debeMostrarAviso && <AvisoFlotante texto={TEXTOS_INTERFAZ.retosMateria.retoGuardado} />}
		</PlantillaDocente>
	);
}
