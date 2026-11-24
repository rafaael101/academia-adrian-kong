import { describe, expect, it } from 'vitest';

import { calcularEnunciadoHash } from './calcularEnunciadoHash';

describe('calcularEnunciadoHash', () => {
	it('regresa un SHA-256 en hexadecimal', () => {
		expect(calcularEnunciadoHash('hola')).toBe('b221d9dbb083a7f33428d7c2a3c3198ae925614d70210e28716ccaa7cd4ddb79');
	});

	it('no distingue mayúsculas, espacios de más ni saltos de línea', () => {
		const hash = calcularEnunciadoHash('¿qué es un proceso?');
		expect(calcularEnunciadoHash('  ¿Qué   es un\nPROCESO?  ')).toBe(hash);
	});

	it('dos enunciados distintos tienen hash distinto', () => {
		expect(calcularEnunciadoHash('¿Qué es un proceso?')).not.toBe(calcularEnunciadoHash('¿Qué es un hilo?'));
	});
});
