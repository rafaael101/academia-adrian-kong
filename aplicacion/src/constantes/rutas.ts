/**
 * @file rutas.ts
 * @description Rutas de la aplicación.
 * @requerimientos RI-06 | HU-01, HU-02, HU-05, HU-06, HU-29
 */
export const RUTAS = {
	iniciarSesion: '/iniciar-sesion',
	creaTuPerfil: '/crea-tu-perfil',
	inicio: '/inicio',
	materias: '/materias',
	materia: '/materias/:materiaId',
	practica: '/practica',
	progreso: '/progreso',
	ranking: '/ranking',
	misMaterias: '/mis-materias',
	retosMateria: '/mis-materias/:materiaId',
	editarReto: '/mis-materias/:materiaId/retos/:retoId/editar',
};

export function crearRutaRetosMateria(materiaId: string): string {
	return `${RUTAS.misMaterias}/${materiaId}`;
}
