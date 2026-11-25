import { describe, expect, it } from 'vitest';

import { calcularUmbralNivel } from './calcularUmbralNivel';

describe('calcularUmbralNivel', () => {
	it('el nivel 1 empieza en 0', () => {
		expect(calcularUmbralNivel(1)).toBe(0);
	});

	it('los niveles 2, 3, 4 y 5 piden 100, 250, 450 y 700', () => {
		expect(calcularUmbralNivel(2)).toBe(100);
		expect(calcularUmbralNivel(3)).toBe(250);
		expect(calcularUmbralNivel(4)).toBe(450);
		expect(calcularUmbralNivel(5)).toBe(700);
	});
});
