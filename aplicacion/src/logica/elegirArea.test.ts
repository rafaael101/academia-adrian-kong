import { describe, expect, it } from 'vitest';

import { elegirArea } from './elegirArea';

describe('elegirArea', () => {
	it('agrega un área que no estaba elegida', () => {
		const areasElegidas = ['calidad-pruebas'];
		expect(elegirArea(areasElegidas, 'diseno-interfaces-ux')).toEqual(['calidad-pruebas', 'diseno-interfaces-ux']);
	});

	it('quita un área al volver a pulsarla', () => {
		const areasElegidas = ['calidad-pruebas', 'diseno-interfaces-ux'];
		expect(elegirArea(areasElegidas, 'calidad-pruebas')).toEqual(['diseno-interfaces-ux']);
	});

	it('acepta la tercera área', () => {
		const areasElegidas = ['calidad-pruebas', 'diseno-interfaces-ux'];
		expect(elegirArea(areasElegidas, 'algoritmos-datos-ia')).toHaveLength(3);
	});

	it('rechaza la cuarta área', () => {
		const areasElegidas = ['calidad-pruebas', 'diseno-interfaces-ux', 'algoritmos-datos-ia'];
		expect(elegirArea(areasElegidas, 'fundamentos-programacion')).toBeNull();
	});

	it('con 3 áreas elegidas, todavía permite quitar una', () => {
		const areasElegidas = ['calidad-pruebas', 'diseno-interfaces-ux', 'algoritmos-datos-ia'];
		expect(elegirArea(areasElegidas, 'algoritmos-datos-ia')).toEqual(['calidad-pruebas', 'diseno-interfaces-ux']);
	});
});
