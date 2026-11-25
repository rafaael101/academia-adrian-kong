import { describe, expect, it } from 'vitest';

import { calcularAvanceNivel } from './calcularAvanceNivel';

describe('calcularAvanceNivel', () => {
	it('con 0 AK Points faltan 100 para el nivel 2', () => {
		const avance = calcularAvanceNivel(0, 1);
		expect(avance).toEqual({ umbralActual: 0, umbralSiguiente: 100, faltan: 100, porcentaje: 0 });
	});

	it('con 60 AK Points lleva 60 de 100', () => {
		const avance = calcularAvanceNivel(60, 1);
		expect(avance).toEqual({ umbralActual: 0, umbralSiguiente: 100, faltan: 40, porcentaje: 60 });
	});

	it('al llegar a 250 empieza el nivel 3 y el siguiente está en 450', () => {
		const avance = calcularAvanceNivel(250, 3);
		expect(avance).toEqual({ umbralActual: 250, umbralSiguiente: 450, faltan: 200, porcentaje: 0 });
	});

	it('el porcentaje es el avance dentro del nivel', () => {
		const avance = calcularAvanceNivel(430, 3);
		expect(avance).toEqual({ umbralActual: 250, umbralSiguiente: 450, faltan: 20, porcentaje: 90 });
	});
});
