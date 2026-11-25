import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { serverTimestamp } from 'firebase/firestore';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';

import type { RulesTestContext, RulesTestEnvironment, TokenOptions } from '@firebase/rules-unit-testing';

// Sin la opción rules, las pruebas usan las reglas que el emulador carga desde firebase.json.
const ID_PROYECTO = 'annular-strata-473818-m1';

// Lo que trae el token de una sesión de Google. Va también en las pruebas de rechazo, para que cada una falle por lo
// que dice su descripción.
const SESION_GOOGLE: TokenOptions = {
	email_verified: true,
	firebase: { sign_in_provider: 'google.com', identities: {} },
};

let entorno: RulesTestEnvironment;

beforeAll(async () => {
	entorno = await initializeTestEnvironment({ projectId: ID_PROYECTO });
});

afterAll(async () => {
	await entorno.cleanup();
});

async function comprobarRechazo(contexto: RulesTestContext): Promise<void> {
	const documento = contexto.firestore().doc('usuarios/cuenta-prueba');
	await assertFails(documento.get());
	await assertFails(documento.set({ rol: 'docente' }));
}

describe('condición base de acceso', () => {
	it('rechaza el acceso sin sesión', async () => {
		await comprobarRechazo(entorno.unauthenticatedContext());
	});

	it('rechaza un correo de otro dominio aunque traiga el claim rol', async () => {
		const contexto = entorno.authenticatedContext('cuenta-prueba', {
			...SESION_GOOGLE,
			email: 'ana.perez@gmail.com',
			rol: 'estudiante',
		});
		await comprobarRechazo(contexto);
	});

	it('rechaza un correo institucional sin el claim rol', async () => {
		const contexto = entorno.authenticatedContext('cuenta-prueba', {
			...SESION_GOOGLE,
			email: 'ana.perez@uabc.edu.mx',
		});
		await comprobarRechazo(contexto);
	});

	it('rechaza un correo sin arroba aunque traiga el claim rol', async () => {
		const contexto = entorno.authenticatedContext('cuenta-prueba', {
			...SESION_GOOGLE,
			email: 'uabc.edu.mx',
			rol: 'estudiante',
		});
		await comprobarRechazo(contexto);
	});
});

const UID_ESTUDIANTE = 'estudiante-prueba';
const TOKEN_ESTUDIANTE = { ...SESION_GOOGLE, email: 'ana.perez@uabc.edu.mx', rol: 'estudiante' };
const TOKEN_SIN_VERIFICAR = { ...TOKEN_ESTUDIANTE, email_verified: false };
const TOKEN_CONTRASENIA: TokenOptions = {
	...TOKEN_ESTUDIANTE,
	firebase: { sign_in_provider: 'password', identities: {} },
};
const TOKEN_DOCENTE = { ...SESION_GOOGLE, email: 'docente.uno@uabc.edu.mx', rol: 'docente' };

function crearPerfilValido(): Record<string, unknown> {
	return { semestre: 5, areasInteres: ['calidad-pruebas'], creadoEn: serverTimestamp() };
}

// Intenta crear el perfil del estudiante de prueba, con su propia sesión.
async function guardarPerfil(perfil: Record<string, unknown>): Promise<void> {
	const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
	await contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set(perfil);
}

describe('creación del perfil', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
	});

	it('permite al estudiante crear su propio perfil válido', async () => {
		await assertSucceeds(guardarPerfil(crearPerfilValido()));
	});

	it('permite un perfil sin áreas', async () => {
		await assertSucceeds(guardarPerfil({ ...crearPerfilValido(), areasInteres: [] }));
	});

	it('permite un perfil con 3 áreas', async () => {
		const areasInteres = ['calidad-pruebas', 'diseno-interfaces-ux', 'algoritmos-datos-ia'];
		await assertSucceeds(guardarPerfil({ ...crearPerfilValido(), areasInteres }));
	});

	it('rechaza crear el perfil de otro uid', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc('perfiles/otro-estudiante').set(crearPerfilValido()));
	});

	it('rechaza crear el perfil como docente', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, {
			...SESION_GOOGLE,
			email: 'docente.uno@uabc.edu.mx',
			rol: 'docente',
		});
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set(crearPerfilValido()));
	});

	it('rechaza crear el perfil sin sesión', async () => {
		const contexto = entorno.unauthenticatedContext();
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set(crearPerfilValido()));
	});

	it('rechaza crear el perfil con un correo de otro dominio', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, {
			...SESION_GOOGLE,
			email: 'ana.perez@gmail.com',
			rol: 'estudiante',
		});
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set(crearPerfilValido()));
	});

	it('rechaza crear el perfil sin el claim rol', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, {
			...SESION_GOOGLE,
			email: 'ana.perez@uabc.edu.mx',
		});
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set(crearPerfilValido()));
	});

	it('rechaza crear el perfil con un correo sin verificar', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_SIN_VERIFICAR);
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set(crearPerfilValido()));
	});

	it('rechaza crear el perfil con una sesión de correo y contraseña', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_CONTRASENIA);
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set(crearPerfilValido()));
	});

	it('rechaza el semestre 2', async () => {
		await assertFails(guardarPerfil({ ...crearPerfilValido(), semestre: 2 }));
	});

	it('rechaza el semestre 9', async () => {
		await assertFails(guardarPerfil({ ...crearPerfilValido(), semestre: 9 }));
	});

	it('rechaza el semestre escrito como texto', async () => {
		await assertFails(guardarPerfil({ ...crearPerfilValido(), semestre: '5' }));
	});

	it('rechaza 4 áreas', async () => {
		const areasInteres = [
			'calidad-pruebas',
			'diseno-interfaces-ux',
			'algoritmos-datos-ia',
			'fundamentos-programacion',
		];
		await assertFails(guardarPerfil({ ...crearPerfilValido(), areasInteres }));
	});

	it('rechaza un área que no está en la lista', async () => {
		await assertFails(guardarPerfil({ ...crearPerfilValido(), areasInteres: ['videojuegos'] }));
	});

	it('rechaza un área repetida', async () => {
		const areasInteres = ['calidad-pruebas', 'calidad-pruebas'];
		await assertFails(guardarPerfil({ ...crearPerfilValido(), areasInteres }));
	});

	it('rechaza un campo de más', async () => {
		await assertFails(guardarPerfil({ ...crearPerfilValido(), alias: 'Estudiante 1234' }));
	});

	it('rechaza un campo de menos', async () => {
		await assertFails(guardarPerfil({ semestre: 5, creadoEn: serverTimestamp() }));
	});

	it('rechaza creadoEn con una hora que no es la del servidor', async () => {
		const horaInventada = new Date('2026-01-01T00:00:00Z');
		await assertFails(guardarPerfil({ ...crearPerfilValido(), creadoEn: horaInventada }));
	});

	it('rechaza volver a escribir un perfil que ya existe', async () => {
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			await contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set({ semestre: 5 });
		});
		await assertFails(guardarPerfil(crearPerfilValido()));
	});

	it('rechaza borrar el perfil', async () => {
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			await contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set({ semestre: 5 });
		});
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).delete());
	});

	it('rechaza leer y escribir los alias', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		const alias = contexto.firestore().doc('aliases/1234');
		await assertFails(alias.get());
		await assertFails(alias.set({ uid: UID_ESTUDIANTE }));
	});
});

describe('lectura del perfil', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			await contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).set({ semestre: 5 });
		});
	});

	it('permite al estudiante leer su propio perfil', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertSucceeds(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).get());
	});

	it('rechaza leer el perfil de otro estudiante', async () => {
		const contexto = entorno.authenticatedContext('otro-estudiante', TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).get());
	});

	it('rechaza leer todos los perfiles', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().collection('perfiles').get());
	});

	it('rechaza que un docente lea un perfil', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_DOCENTE);
		await assertFails(contexto.firestore().doc(`perfiles/${UID_ESTUDIANTE}`).get());
	});
});

async function comprobarLecturaCatalogo(contexto: RulesTestContext): Promise<void> {
	await assertSucceeds(contexto.firestore().doc('materias/bases-datos').get());
	await assertSucceeds(contexto.firestore().collection('materias').get());
	await assertSucceeds(contexto.firestore().doc('temas/bases-datos-u1-t1').get());
	await assertSucceeds(contexto.firestore().collection('temas').where('materiaId', '==', 'bases-datos').get());
}

async function comprobarRechazoCatalogo(contexto: RulesTestContext): Promise<void> {
	await assertFails(contexto.firestore().doc('materias/bases-datos').get());
	await assertFails(contexto.firestore().collection('materias').get());
	await assertFails(contexto.firestore().doc('temas/bases-datos-u1-t1').get());
	await assertFails(contexto.firestore().collection('temas').get());
}

async function comprobarRechazoEscritura(contexto: RulesTestContext): Promise<void> {
	for (const ruta of ['materias/bases-datos', 'temas/bases-datos-u1-t1']) {
		await assertFails(contexto.firestore().doc(ruta).update({ nombre: 'Otro nombre' }));
		await assertFails(contexto.firestore().doc(ruta).delete());
	}
	await assertFails(contexto.firestore().doc('materias/nueva').set({ nombre: 'Nueva' }));
	await assertFails(contexto.firestore().doc('temas/nuevo').set({ nombre: 'Nuevo' }));
}

describe('catálogo', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			await contexto.firestore().doc('materias/bases-datos').set({ nombre: 'Bases de Datos' });
			await contexto.firestore().doc('temas/bases-datos-u1-t1').set({ materiaId: 'bases-datos' });
			await contexto.firestore().doc('temasPua/bases-datos-u1-t1').set({ textoPua: '1.1 Conceptos' });
		});
	});

	it('permite leer materias y temas a un estudiante', async () => {
		await comprobarLecturaCatalogo(entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE));
	});

	it('permite leer materias y temas a un docente', async () => {
		await comprobarLecturaCatalogo(entorno.authenticatedContext('docente-prueba', TOKEN_DOCENTE));
	});

	it('rechaza leer el catálogo sin sesión', async () => {
		await comprobarRechazoCatalogo(entorno.unauthenticatedContext());
	});

	it('rechaza leer el catálogo con un correo de otro dominio', async () => {
		const token = { ...SESION_GOOGLE, email: 'ana.perez@gmail.com', rol: 'estudiante' };
		await comprobarRechazoCatalogo(entorno.authenticatedContext(UID_ESTUDIANTE, token));
	});

	it('rechaza leer el catálogo sin el claim rol', async () => {
		const token = { ...SESION_GOOGLE, email: 'ana.perez@uabc.edu.mx' };
		await comprobarRechazoCatalogo(entorno.authenticatedContext(UID_ESTUDIANTE, token));
	});

	it('rechaza leer el catálogo con un correo sin verificar', async () => {
		await comprobarRechazoCatalogo(entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_SIN_VERIFICAR));
	});

	it('rechaza leer el catálogo a un estudiante con sesión de correo y contraseña', async () => {
		await comprobarRechazoCatalogo(entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_CONTRASENIA));
	});

	it('rechaza leer el catálogo a un docente con sesión de correo y contraseña', async () => {
		const token = { ...TOKEN_DOCENTE, firebase: TOKEN_CONTRASENIA.firebase };
		await comprobarRechazoCatalogo(entorno.authenticatedContext('docente-prueba', token));
	});

	it('rechaza que un estudiante escriba en materias o temas', async () => {
		await comprobarRechazoEscritura(entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE));
	});

	it('rechaza que un docente escriba en materias o temas', async () => {
		await comprobarRechazoEscritura(entorno.authenticatedContext('docente-prueba', TOKEN_DOCENTE));
	});

	it('rechaza leer el texto de la PUA a un estudiante', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc('temasPua/bases-datos-u1-t1').get());
	});

	it('rechaza leer el texto de la PUA a un docente', async () => {
		const contexto = entorno.authenticatedContext('docente-prueba', TOKEN_DOCENTE);
		await assertFails(contexto.firestore().doc('temasPua/bases-datos-u1-t1').get());
	});
});

function crearPracticaValida(): Record<string, unknown> {
	return {
		materiaId: 'bases-datos',
		temaIds: ['bases-datos-u1-t1', 'bases-datos-u1-t2'],
		modalidad: 'practica',
		modo: 'normal',
		actualizadoEn: serverTimestamp(),
	};
}

// Intenta guardar la última práctica del estudiante de prueba, con su propia sesión.
async function guardarPractica(practica: Record<string, unknown>): Promise<void> {
	const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
	await contexto.firestore().doc(`ultimasPracticas/${UID_ESTUDIANTE}`).set(practica);
}

async function comprobarRechazoPractica(contexto: RulesTestContext): Promise<void> {
	const documento = contexto.firestore().doc(`ultimasPracticas/${UID_ESTUDIANTE}`);
	await assertFails(documento.get());
	await assertFails(documento.set(crearPracticaValida()));
	await assertFails(documento.delete());
}

describe('última práctica', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			await contexto.firestore().doc('materias/bases-datos').set({ nombre: 'Bases de Datos' });
		});
	});

	it('permite al estudiante crear su última práctica válida', async () => {
		await assertSucceeds(guardarPractica(crearPracticaValida()));
	});

	it('permite al estudiante sobrescribir su última práctica', async () => {
		await assertSucceeds(guardarPractica(crearPracticaValida()));
		await assertSucceeds(guardarPractica({ ...crearPracticaValida(), modalidad: 'teoria', modo: 'entrenamiento' }));
	});

	it('permite al estudiante leer su última práctica', async () => {
		await assertSucceeds(guardarPractica(crearPracticaValida()));
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertSucceeds(contexto.firestore().doc(`ultimasPracticas/${UID_ESTUDIANTE}`).get());
	});

	it('permite al estudiante leer su última práctica aunque todavía no exista', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertSucceeds(contexto.firestore().doc(`ultimasPracticas/${UID_ESTUDIANTE}`).get());
	});

	it('rechaza leer y escribir la de otro estudiante', async () => {
		await comprobarRechazoPractica(entorno.authenticatedContext('otro-estudiante', TOKEN_ESTUDIANTE));
	});

	it('rechaza a un docente', async () => {
		await comprobarRechazoPractica(entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_DOCENTE));
	});

	it('rechaza el acceso sin sesión', async () => {
		await comprobarRechazoPractica(entorno.unauthenticatedContext());
	});

	it('rechaza un correo de otro dominio', async () => {
		const token = { ...SESION_GOOGLE, email: 'ana.perez@gmail.com', rol: 'estudiante' };
		await comprobarRechazoPractica(entorno.authenticatedContext(UID_ESTUDIANTE, token));
	});

	it('rechaza una sesión sin el claim rol', async () => {
		const token = { ...SESION_GOOGLE, email: 'ana.perez@uabc.edu.mx' };
		await comprobarRechazoPractica(entorno.authenticatedContext(UID_ESTUDIANTE, token));
	});

	it('rechaza un correo sin verificar', async () => {
		await comprobarRechazoPractica(entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_SIN_VERIFICAR));
	});

	it('rechaza una sesión de correo y contraseña', async () => {
		await comprobarRechazoPractica(entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_CONTRASENIA));
	});

	it('rechaza leer todas las últimas prácticas', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().collection('ultimasPracticas').get());
	});

	it('rechaza una lista de temas vacía', async () => {
		await assertFails(guardarPractica({ ...crearPracticaValida(), temaIds: [] }));
	});

	it('rechaza los temas escritos como texto', async () => {
		await assertFails(guardarPractica({ ...crearPracticaValida(), temaIds: 'bases-datos-u1-t1' }));
	});

	it('rechaza una modalidad que no existe', async () => {
		await assertFails(guardarPractica({ ...crearPracticaValida(), modalidad: 'examen' }));
	});

	it('rechaza un modo que no existe', async () => {
		await assertFails(guardarPractica({ ...crearPracticaValida(), modo: 'competencia' }));
	});

	it('rechaza una materia que no existe', async () => {
		await assertFails(guardarPractica({ ...crearPracticaValida(), materiaId: 'no-existe' }));
	});

	it('rechaza una materia que no es texto', async () => {
		await assertFails(guardarPractica({ ...crearPracticaValida(), materiaId: 5 }));
	});

	it('rechaza un campo de más', async () => {
		await assertFails(guardarPractica({ ...crearPracticaValida(), puntos: 100 }));
	});

	it('rechaza un campo de menos', async () => {
		const practica = crearPracticaValida();
		delete practica.modo;
		await assertFails(guardarPractica(practica));
	});

	it('rechaza actualizadoEn con una hora que no es la de la petición', async () => {
		const horaInventada = new Date('2026-01-01T00:00:00Z');
		await assertFails(guardarPractica({ ...crearPracticaValida(), actualizadoEn: horaInventada }));
	});

	it('rechaza sobrescribirla con datos no válidos', async () => {
		await assertSucceeds(guardarPractica(crearPracticaValida()));
		await assertFails(guardarPractica({ ...crearPracticaValida(), temaIds: [] }));
	});

	it('rechaza borrarla', async () => {
		await assertSucceeds(guardarPractica(crearPracticaValida()));
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc(`ultimasPracticas/${UID_ESTUDIANTE}`).delete());
	});
});

const RUTAS_RETOS = ['retos/reto-prueba', 'entregas/entrega-prueba'];

describe('retos y entregas', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			await contexto.firestore().doc('retos/reto-prueba').set({ enunciado: '¿Pregunta?', indiceCorrecto: 1 });
			await contexto.firestore().doc('entregas/entrega-prueba').set({ uid: UID_ESTUDIANTE, modo: 'normal' });
		});
	});

	it('rechaza que un estudiante lea retos o entregas, aunque la entrega sea suya', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		for (const ruta of RUTAS_RETOS) {
			await assertFails(contexto.firestore().doc(ruta).get());
		}
		await assertFails(contexto.firestore().collection('retos').get());
		await assertFails(contexto.firestore().collection('entregas').where('uid', '==', UID_ESTUDIANTE).get());
	});

	it('rechaza que un estudiante escriba retos o entregas', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		for (const ruta of RUTAS_RETOS) {
			await assertFails(contexto.firestore().doc(ruta).update({ modo: 'entrenamiento' }));
			await assertFails(contexto.firestore().doc(ruta).delete());
		}
		await assertFails(contexto.firestore().doc('retos/nuevo').set({ enunciado: 'Nuevo' }));
		await assertFails(contexto.firestore().doc('entregas/nueva').set({ uid: UID_ESTUDIANTE }));
	});

	it('rechaza que un estudiante escriba sus temas o sus intentos', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		const rutaUsuario = `usuarios/${UID_ESTUDIANTE}`;
		await assertFails(contexto.firestore().doc(`${rutaUsuario}/temas/tema`).set({ dificultadActual: 'facil' }));
		await assertFails(contexto.firestore().doc(`${rutaUsuario}/intentos/intento`).set({ resultado: 'error' }));
	});

	it('rechaza que un estudiante registre un acierto inventado en sus intentos', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		const intento = { retoId: 'reto-prueba', modo: 'normal', resultado: 'acierto', akPoints: 30 };
		await assertFails(contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/intentos/entrega-prueba`).set(intento));
	});

	it('rechaza que un estudiante escriba los retos disponibles de un tema', async () => {
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			const tema = { nombre: 'Tema', retosDisponibles: { teoria: 0, practica: 0 } };
			await contexto.firestore().doc('temas/tema-prueba').set(tema);
		});
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		const cambio = { retosDisponibles: { teoria: 5, practica: 5 } };
		await assertFails(contexto.firestore().doc('temas/tema-prueba').update(cambio));
	});
});

describe('datos de juego del usuario', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			const datosJuego = { akPointsTotal: 40, nivel: 1 };
			await contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}`).set(datosJuego);
			await contexto.firestore().doc('usuarios/otro-estudiante').set(datosJuego);
		});
	});

	it('permite al estudiante leer sus propios datos', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertSucceeds(contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}`).get());
	});

	it('permite al docente leer sus propios datos', async () => {
		const contexto = entorno.authenticatedContext('docente-prueba', TOKEN_DOCENTE);
		await assertSucceeds(contexto.firestore().doc('usuarios/docente-prueba').get());
	});

	it('rechaza leer los datos de otro usuario', async () => {
		const estudiante = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(estudiante.firestore().doc('usuarios/otro-estudiante').get());
		const docente = entorno.authenticatedContext('docente-prueba', TOKEN_DOCENTE);
		await assertFails(docente.firestore().doc(`usuarios/${UID_ESTUDIANTE}`).get());
	});

	it('rechaza leer todos los usuarios', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().collection('usuarios').get());
	});

	it('rechaza leer sin sesión o sin el claim rol', async () => {
		const sinSesion = entorno.unauthenticatedContext();
		await assertFails(sinSesion.firestore().doc(`usuarios/${UID_ESTUDIANTE}`).get());
		const sinRol = entorno.authenticatedContext(UID_ESTUDIANTE, {
			...SESION_GOOGLE,
			email: 'ana.perez@uabc.edu.mx',
		});
		await assertFails(sinRol.firestore().doc(`usuarios/${UID_ESTUDIANTE}`).get());
	});

	it('rechaza escribir los AK Points o el nivel propios', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		const documento = contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}`);
		await assertFails(documento.update({ akPointsTotal: 9999 }));
		await assertFails(documento.update({ nivel: 10 }));
		await assertFails(documento.delete());
	});
});

const RUTA_TOP = 'rankingPublico/2026-11-23';
const RUTA_PARTICIPANTES = 'rankingSemanal/2026-11-23/participantes';

describe('ranking semanal', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			const fila = { lugar: 1, nombre: 'Estudiante 3051', akPoints: 20, anonimo: true };
			await contexto
				.firestore()
				.doc(RUTA_TOP)
				.set({ top: [fila] });
			await contexto.firestore().doc(`${RUTA_PARTICIPANTES}/${UID_ESTUDIANTE}`).set({ akPoints: 20 });
			await contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}`).set({ anonimo: false });
		});
	});

	it('permite al estudiante leer el top, aunque la semana todavía no exista', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertSucceeds(contexto.firestore().doc(RUTA_TOP).get());
		await assertSucceeds(contexto.firestore().doc('rankingPublico/2026-11-30').get());
	});

	it('rechaza que un docente lea el top', async () => {
		const contexto = entorno.authenticatedContext('docente-prueba', TOKEN_DOCENTE);
		await assertFails(contexto.firestore().doc(RUTA_TOP).get());
	});

	it('rechaza leer el top sin sesión o sin el claim rol', async () => {
		await assertFails(entorno.unauthenticatedContext().firestore().doc(RUTA_TOP).get());
		const sinRol = entorno.authenticatedContext(UID_ESTUDIANTE, {
			...SESION_GOOGLE,
			email: 'ana.perez@uabc.edu.mx',
		});
		await assertFails(sinRol.firestore().doc(RUTA_TOP).get());
	});

	it('rechaza que un estudiante lea los participantes, aunque el documento sea suyo', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc(`${RUTA_PARTICIPANTES}/${UID_ESTUDIANTE}`).get());
		await assertFails(contexto.firestore().collection(RUTA_PARTICIPANTES).get());
	});

	it('rechaza que un estudiante escriba en el ranking', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc(RUTA_TOP).set({ top: [] }));
		await assertFails(contexto.firestore().doc(RUTA_TOP).delete());
		const participante = contexto.firestore().doc(`${RUTA_PARTICIPANTES}/${UID_ESTUDIANTE}`);
		await assertFails(participante.update({ akPoints: 9999 }));
	});

	it('rechaza que un estudiante cambie su participación anónima directamente', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}`).update({ anonimo: true }));
	});
});

describe('progreso por tema', () => {
	beforeEach(async () => {
		await entorno.clearFirestore();
		await entorno.withSecurityRulesDisabled(async (contexto) => {
			const tema = { materiaId: 'materia', dificultadActual: 'media', intentosNormal: 3 };
			await contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/temas/tema`).set(tema);
			await contexto.firestore().doc('usuarios/otro-estudiante/temas/tema').set(tema);
			const intento = { resultado: 'acierto' };
			await contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/intentos/intento`).set(intento);
		});
	});

	it('permite al estudiante leer sus temas', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertSucceeds(contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/temas/tema`).get());
		await assertSucceeds(contexto.firestore().collection(`usuarios/${UID_ESTUDIANTE}/temas`).get());
	});

	it('rechaza leer los temas de otro estudiante', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc('usuarios/otro-estudiante/temas/tema').get());
		await assertFails(contexto.firestore().collection('usuarios/otro-estudiante/temas').get());
		await assertFails(contexto.firestore().collectionGroup('temas').get());
	});

	it('rechaza que un docente lea los temas de un estudiante', async () => {
		const contexto = entorno.authenticatedContext('docente-prueba', TOKEN_DOCENTE);
		await assertFails(contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/temas/tema`).get());
	});

	it('rechaza leer sin sesión', async () => {
		const contexto = entorno.unauthenticatedContext();
		await assertFails(contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/temas/tema`).get());
	});

	it('rechaza escribir en los propios temas', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		const documento = contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/temas/tema`);
		await assertFails(documento.update({ dificultadActual: 'dificil' }));
		await assertFails(documento.delete());
	});

	it('rechaza leer los propios intentos', async () => {
		const contexto = entorno.authenticatedContext(UID_ESTUDIANTE, TOKEN_ESTUDIANTE);
		await assertFails(contexto.firestore().doc(`usuarios/${UID_ESTUDIANTE}/intentos/intento`).get());
		await assertFails(contexto.firestore().collection(`usuarios/${UID_ESTUDIANTE}/intentos`).get());
	});
});
