/**
 * @file textosInterfaz.ts
 * @description Todos los textos que se muestran en la interfaz.
 * @requerimientos RF-01, RF-02, RF-03, RF-04, RF-05, RF-49, RI-06 | HU-01, HU-02, HU-03, HU-05
 */
export const TEXTOS_INTERFAZ = {
	marca: {
		academia: 'Academia',
		nombre: 'Adrian Kong',
	},
	inicioSesion: {
		lema: 'Repasa conocimientos a tu ritmo.',
		descripcion: 'Retos cortos de las materias de ISyTE. Sube de nivel, mantén tu racha y aprende de cada error.',
		continuarGoogle: 'Continuar con Google',
		verificando: 'Verificando tu cuenta…',
		noCompletado: 'No se completó el inicio de sesión. Se canceló la ventana de Google o el servicio no respondió.',
		cuentaRechazada: 'No se pudo iniciar sesión con esa cuenta. Entra con tu correo institucional @uabc.edu.mx.',
		noVerificado: 'No pudimos verificar tu cuenta. Revisa tu conexión e intenta de nuevo.',
		reintentar: 'Reintentar',
	},
	creaTuPerfil: {
		bienvenida: '¡Bienvenido(a)!',
		presentacion:
			'Soy Adrian Kong y esta es mi academia. Antes de empezar, cuéntame dos cosas: así te muestro primero tus materias y te preparo retos de lo que te interesa.',
		titulo: 'Crea tu perfil',
		preguntaSemestre: '1. ¿Qué semestre cursas?',
		obligatorio: 'Obligatorio',
		sufijoSemestre: '.º',
		preguntaAreas: '2. ¿Qué áreas te interesan?',
		contadorAreas: 'Elige hasta 3. Llevas',
		aunNoSe: 'Aún no lo sé',
		notaAunNoSe: '"Aún no lo sé" quita las áreas elegidas.',
		empezar: 'Empezar',
		faltaSemestre: 'Elige tu semestre para continuar. Es obligatorio.',
		maximoAreas: 'Ya elegiste 3 áreas, que es el máximo. Quita una para elegir',
		noGuardado: 'No pudimos guardar tu perfil. Revisa tu conexión e intenta de nuevo.',
		reintentar: 'Reintentar',
	},
	inicio: {
		tusMaterias: 'Tus materias de',
		sufijoSemestre: '.º semestre',
		verTodas: 'Ver todas las materias',
	},
	catalogo: {
		sinPractica: 'Sin práctica',
		tema: 'tema',
		temas: 'temas',
	},
	materias: {
		migas: 'Inicio',
		titulo: 'Materias',
		subtitulo: 'Ordenadas por semestre según el mapa curricular de ISyTE. Las optativas tienen su propia pestaña.',
		sufijoPestania: '.º',
		optativas: 'Optativas',
	},
	materia: {
		migas: 'Materias',
		sufijoSemestre: '.º semestre',
		optativa: 'Optativa',
		unidad: 'unidad',
		unidades: 'unidades',
		prefijoUnidad: 'Unidad',
		columnaTema: 'Tema',
		columnaDificultad: 'Dificultad',
		columnaAciertos: 'Aciertos',
		columnaRetos: 'Retos',
		sinDato: '—',
		sinRetos: 'No hay retos disponibles para este tema en este momento',
	},
	errorCarga: {
		inicio: 'No pudimos cargar tu inicio.',
		materias: 'No pudimos cargar las materias.',
		materia: 'No pudimos cargar la materia.',
		revisaConexion: 'Revisa tu conexión e intenta de nuevo.',
		reintentar: 'Reintentar',
	},
	sesion: {
		cerrarSesion: 'Cerrar sesión',
	},
	barraEstudiante: {
		inicio: 'Inicio',
		progreso: 'Progreso',
		ranking: 'Ranking',
	},
	barraDocente: {
		materias: 'Materias',
	},
};
