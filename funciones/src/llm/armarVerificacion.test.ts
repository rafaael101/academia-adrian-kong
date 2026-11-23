import { describe, expect, it } from 'vitest';

import { armarVerificacion } from './armarVerificacion';

import type { RetoGenerado } from '../tipos/llm';

const RETO: RetoGenerado = {
	formato: 'opcion_multiple',
	enunciado: '¿Qué es un proceso?',
	fragmentoCodigo: null,
	opciones: ['Uno', 'Dos', 'Tres', 'Cuatro'],
	indiceCorrecto: 1,
	argumentacion: 'Es un programa en ejecución.',
	concepto: 'Proceso en ejecución',
	tiempoEstimadoSeg: 60,
};

describe('armarVerificacion', () => {
	it('lleva los retos numerados con su enunciado, su fragmento y sus opciones', () => {
		const conCodigo = { ...RETO, enunciado: '¿Qué falta?', fragmentoCodigo: 'int x = _____;' };
		const texto = JSON.stringify(armarVerificacion({ materia: 'M', tema: 'T', retos: [RETO, conCodigo] }).messages);
		expect(texto).toContain('materia M, tema T');
		expect(texto).toContain('Reto 1\\n¿Qué es un proceso?');
		expect(texto).toContain('Reto 2\\n¿Qué falta?');
		expect(texto).toContain('int x = _____;');
		expect(texto).toContain('0. Uno\\n1. Dos\\n2. Tres\\n3. Cuatro');
	});

	it('no lleva la opción correcta, la argumentación ni el concepto', () => {
		const texto = JSON.stringify(armarVerificacion({ materia: 'M', tema: 'T', retos: [RETO] }));
		expect(texto).not.toContain('indiceCorrecto');
		expect(texto).not.toContain(RETO.argumentacion);
		expect(texto).not.toContain(RETO.concepto);
	});

	it('deja razonar al modelo y no envía temperatura', () => {
		const cuerpo = armarVerificacion({ materia: 'M', tema: 'T', retos: [RETO] });
		expect(cuerpo.tool_choice).toEqual({ type: 'auto' });
		expect(cuerpo.output_config).toEqual({ effort: 'low' });
		expect(cuerpo).not.toHaveProperty('temperature');
	});
});
