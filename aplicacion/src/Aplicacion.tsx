/**
 * @file Aplicacion.tsx
 * @description Enrutador de la aplicación: decide qué pantalla ve cada estado de la cuenta.
 * @requerimientos RF-01, RF-02, RF-05, RF-06, RF-43, RI-06 | HU-01, HU-02, HU-05, HU-06, HU-08, HU-29
 */
import { createBrowserRouter, Navigate, Route, RouterProvider, Routes } from 'react-router';

import { RUTAS } from './constantes/rutas';
import { ProveedorSesion } from './contextos/ContextoSesion';
import { useSesion } from './hooks/useSesion';
import { PaginaCreaTuPerfil } from './paginas/crea-tu-perfil/PaginaCreaTuPerfil';
import { PaginaEditarReto } from './paginas/editar-reto/PaginaEditarReto';
import { PaginaInicio } from './paginas/inicio/PaginaInicio';
import { PaginaIniciarSesion } from './paginas/iniciar-sesion/PaginaIniciarSesion';
import { PaginaMateria } from './paginas/materia/PaginaMateria';
import { PaginaMaterias } from './paginas/materias/PaginaMaterias';
import { PaginaMisMaterias } from './paginas/mis-materias/PaginaMisMaterias';
import { PaginaPractica } from './paginas/practica/PaginaPractica';
import { PaginaProgreso } from './paginas/progreso/PaginaProgreso';
import { PaginaRanking } from './paginas/ranking/PaginaRanking';
import { PaginaRetosMateria } from './paginas/retos-materia/PaginaRetosMateria';

// Este tipo de enrutador permite detener "Atrás" en la pantalla del reto. Su única ruta cubre todas las direcciones;
// RutasPorEstado decide la pantalla.
const ENRUTADOR = createBrowserRouter([
	{
		path: '*',
		element: (
			<ProveedorSesion>
				<RutasPorEstado />
			</ProveedorSesion>
		),
	},
]);

export function Aplicacion() {
	return <RouterProvider router={ENRUTADOR} />;
}

// Una ruta que no existe o no corresponde al estado lleva a la pantalla de llegada, sin pantalla 404.
// Navigate usa replace para que "Atrás" no regrese a la ruta rechazada.
function RutasPorEstado() {
	const { estado } = useSesion();

	// Estos dos estados no cambian la dirección, para poder respetarla al terminar la verificación.
	if (estado === 'verificando' || estado === 'no_verificada') {
		return <PaginaIniciarSesion />;
	}

	if (estado === 'estudiante_sin_perfil') {
		return (
			<Routes>
				<Route path={RUTAS.creaTuPerfil} element={<PaginaCreaTuPerfil />} />
				<Route path="*" element={<Navigate to={RUTAS.creaTuPerfil} replace />} />
			</Routes>
		);
	}

	if (estado === 'estudiante_con_perfil') {
		return (
			<Routes>
				<Route path={RUTAS.inicio} element={<PaginaInicio />} />
				<Route path={RUTAS.materias} element={<PaginaMaterias />} />
				<Route path={RUTAS.materia} element={<PaginaMateria />} />
				<Route path={RUTAS.practica} element={<PaginaPractica />} />
				<Route path={RUTAS.progreso} element={<PaginaProgreso />} />
				<Route path={RUTAS.ranking} element={<PaginaRanking />} />
				<Route path="*" element={<Navigate to={RUTAS.inicio} replace />} />
			</Routes>
		);
	}

	if (estado === 'docente') {
		return (
			<Routes>
				<Route path={RUTAS.misMaterias} element={<PaginaMisMaterias />} />
				{/* Un docente sin materias que abre estas direcciones va a Mis materias: lo deciden las pantallas. */}
				<Route path={RUTAS.retosMateria} element={<PaginaRetosMateria />} />
				<Route path={RUTAS.editarReto} element={<PaginaEditarReto />} />
				<Route path="*" element={<Navigate to={RUTAS.misMaterias} replace />} />
			</Routes>
		);
	}

	return (
		<Routes>
			<Route path={RUTAS.iniciarSesion} element={<PaginaIniciarSesion />} />
			<Route path="*" element={<Navigate to={RUTAS.iniciarSesion} replace />} />
		</Routes>
	);
}
