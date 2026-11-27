import { describe, expect, it } from 'vitest';

import { escribirInstruccionesLote } from './instrucciones';

import type { SolicitudLote } from '../tipos/llm';

const SOLICITUD: SolicitudLote = {
	materia: 'Bases de Datos',
	semestre: 4,
	unidad: 'Lenguaje SQL',
	tema: 'Consultas',
	textoPua: 'Consultas de selección con filtros.',
	modalidad: 'teoria',
	esSinCodigo: false,
	tipoCodigo: 'consultas SQL',
	dificultad: 'media',
	cantidad: 5,
	enunciadosExistentes: [],
	areasInteres: [],
	conceptosConErrores: [],
};

const LINEA_CONCEPTOS =
	'\nDa prioridad a estos conceptos, en los que el estudiante ha fallado: Filtrado de filas, Agrupación.';
const LINEA_AREAS =
	'\nCuando el tema lo permita, ambienta los casos en estas áreas de interés: Calidad y pruebas, Análisis y diseño de software.';

describe('escribirInstruccionesLote', () => {
	it('sin listas no agrega ninguna línea después de los enunciados existentes', () => {
		const texto = escribirInstruccionesLote(SOLICITUD);
		expect(texto).toContain('(no los repitas ni hagas variaciones mínimas): ninguno\n\nReglas:');
		expect(texto).not.toContain('Da prioridad');
		expect(texto).not.toContain('ambienta los casos');
	});

	it('con listas agrega las dos líneas y el resto del texto es igual al del banco base', () => {
		const sinListas = escribirInstruccionesLote(SOLICITUD);
		const conListas = escribirInstruccionesLote({
			...SOLICITUD,
			conceptosConErrores: ['Filtrado de filas', 'Agrupación'],
			areasInteres: ['Calidad y pruebas', 'Análisis y diseño de software'],
		});
		expect(conListas).toContain(`ninguno${LINEA_CONCEPTOS}${LINEA_AREAS}\n\nReglas:`);
		expect(conListas.replace(LINEA_CONCEPTOS, '').replace(LINEA_AREAS, '')).toBe(sinListas);
	});

	it('con una sola lista solo agrega su línea', () => {
		const texto = escribirInstruccionesLote({ ...SOLICITUD, areasInteres: ['Calidad y pruebas'] });
		expect(texto).not.toContain('Da prioridad');
		expect(texto).toContain('ambienta los casos en estas áreas de interés: Calidad y pruebas.\n\nReglas:');
	});
});
