import { describe, expect, it } from 'vitest';

import { esCorreoInstitucional } from './esCorreoInstitucional';

describe('esCorreoInstitucional', () => {
	it('acepta un correo del dominio institucional', () => {
		expect(esCorreoInstitucional('ana.perez@uabc.edu.mx')).toBe(true);
	});

	it('acepta el dominio escrito con mayúsculas', () => {
		expect(esCorreoInstitucional('Ana.Perez@UABC.EDU.MX')).toBe(true);
	});

	it('rechaza un correo de otro dominio', () => {
		expect(esCorreoInstitucional('ana.perez@gmail.com')).toBe(false);
	});

	it('rechaza un dominio que solo empieza igual', () => {
		expect(esCorreoInstitucional('ana.perez@uabc.edu.mx.ejemplo.com')).toBe(false);
	});

	it('rechaza un dominio que solo termina parecido', () => {
		expect(esCorreoInstitucional('ana.perez@otrauabc.edu.mx')).toBe(false);
	});

	it('rechaza un correo vacío', () => {
		expect(esCorreoInstitucional('')).toBe(false);
	});
});
