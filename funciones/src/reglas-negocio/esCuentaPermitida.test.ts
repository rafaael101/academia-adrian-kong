import { describe, expect, it } from 'vitest';

import { esCuentaPermitida } from './esCuentaPermitida';

const CORREO = 'ana.perez@uabc.edu.mx';

describe('esCuentaPermitida', () => {
	it('acepta un correo institucional verificado con sesión de Google', () => {
		expect(esCuentaPermitida(CORREO, true, 'google.com')).toBe(true);
	});

	it('rechaza un correo de otro dominio aunque la sesión sea de Google', () => {
		expect(esCuentaPermitida('ana.perez@gmail.com', true, 'google.com')).toBe(false);
	});

	it('rechaza un correo institucional sin verificar', () => {
		expect(esCuentaPermitida(CORREO, false, 'google.com')).toBe(false);
	});

	it('rechaza una sesión de correo y contraseña', () => {
		expect(esCuentaPermitida(CORREO, true, 'password')).toBe(false);
	});

	it('rechaza una sesión de otro proveedor', () => {
		expect(esCuentaPermitida(CORREO, true, 'github.com')).toBe(false);
	});
});
