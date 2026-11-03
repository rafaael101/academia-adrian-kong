import { assertFails, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { afterAll, beforeAll, describe, it } from 'vitest';

import type { RulesTestContext, RulesTestEnvironment } from '@firebase/rules-unit-testing';

// Sin la opción rules, las pruebas usan las reglas que el emulador carga desde firebase.json.
const ID_PROYECTO = 'academia-adrian-kong-7d27c';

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
			email: 'ana.perez@gmail.com',
			rol: 'estudiante',
		});
		await comprobarRechazo(contexto);
	});

	it('rechaza un correo institucional sin el claim rol', async () => {
		const contexto = entorno.authenticatedContext('cuenta-prueba', { email: 'ana.perez@uabc.edu.mx' });
		await comprobarRechazo(contexto);
	});

	it('rechaza un correo sin arroba aunque traiga el claim rol', async () => {
		const contexto = entorno.authenticatedContext('cuenta-prueba', { email: 'uabc.edu.mx', rol: 'estudiante' });
		await comprobarRechazo(contexto);
	});
});
