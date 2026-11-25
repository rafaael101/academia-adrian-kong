import { describe, expect, it } from 'vitest';

import { armarSolicitudLote } from './armarSolicitudLote';

import type { SolicitudLote } from '../tipos/llm';

const SOLICITUD: SolicitudLote = {
	materia: 'Bases de Datos',
	semestre: 5,
	unidad: 'Lenguaje SQL',
	tema: 'Consultas',
	textoPua: '2.1 Consultas con SELECT',
	modalidad: 'practica',
	esSinCodigo: false,
	tipoCodigo: null,
	dificultad: 'dificil',
	cantidad: 5,
	enunciadosExistentes: [],
	areasInteres: [],
	conceptosConErrores: [],
};

describe('armarSolicitudLote', () => {
	it('incluye la materia, el tema, el texto de la PUA, la modalidad, la dificultad y la cantidad', () => {
		const texto = JSON.stringify(armarSolicitudLote(SOLICITUD).messages);
		expect(texto).toContain('Bases de Datos (5.º semestre) · Unidad: Lenguaje SQL · Tema: Consultas');
		expect(texto).toContain('2.1 Consultas con SELECT');
		expect(texto).toContain('Modalidad: Práctica: código y casos');
		expect(texto).toContain('Dificultad: difícil');
		expect(texto).toContain('Escribe 5 retos distintos.');
	});

	it('en una optativa dice que es optativa en lugar del semestre', () => {
		const texto = JSON.stringify(armarSolicitudLote({ ...SOLICITUD, semestre: null }).messages);
		expect(texto).toContain('Bases de Datos (optativa) · Unidad');
	});

	it('incluye los enunciados existentes o dice que no hay ninguno', () => {
		expect(JSON.stringify(armarSolicitudLote(SOLICITUD))).toContain('variaciones mínimas): ninguno');
		const enunciadosExistentes = ['¿Qué hace SELECT?', '¿Qué hace WHERE?'];
		const texto = JSON.stringify(armarSolicitudLote({ ...SOLICITUD, enunciadosExistentes }));
		expect(texto).toContain('- ¿Qué hace SELECT?');
		expect(texto).toContain('- ¿Qué hace WHERE?');
	});

	it('obliga a responder con la herramienta y no envía temperatura', () => {
		const cuerpo = armarSolicitudLote(SOLICITUD);
		expect(cuerpo.model).toBe('claude-haiku-5-5');
		expect(cuerpo.tool_choice).toEqual({ type: 'tool', name: 'publicar_retos' });
		expect(cuerpo).not.toHaveProperty('temperature');
	});

	it('en teoría solo permite opción múltiple', () => {
		const formatosTeoria = '"enum":["opcion_multiple"]';
		expect(JSON.stringify(armarSolicitudLote({ ...SOLICITUD, modalidad: 'teoria' }))).toContain(formatosTeoria);
		expect(JSON.stringify(armarSolicitudLote(SOLICITUD))).not.toContain(formatosTeoria);
	});

	it('en una materia sin código la práctica solo permite opción múltiple', () => {
		const texto = JSON.stringify(armarSolicitudLote({ ...SOLICITUD, esSinCodigo: true }));
		expect(texto).toContain('"enum":["opcion_multiple"]');
		expect(texto).toContain('Práctica: siempre \\"opcion_multiple\\" con un caso breve');
	});

	it('dice de qué tipo son los fragmentos de la materia, si lo tiene', () => {
		const conTipo = JSON.stringify(armarSolicitudLote({ ...SOLICITUD, tipoCodigo: 'consultas SQL' }));
		expect(conTipo).toContain('\\"completa_codigo\\" son consultas SQL.');
		expect(JSON.stringify(armarSolicitudLote(SOLICITUD))).not.toContain('Los fragmentos de');
	});

	it('pide que la opción correcta no sea la más larga', () => {
		const texto = JSON.stringify(armarSolicitudLote(SOLICITUD));
		expect(texto).toContain('al menos una incorrecta es igual de larga o más que la correcta.');
		expect(texto).toContain('La correcta no lleva matices, justificaciones ni condiciones');
	});

	it('pide la correcta aparte y 5 incorrectas', () => {
		const texto = JSON.stringify(armarSolicitudLote(SOLICITUD));
		expect(texto).toContain('"opcionCorrecta":{"type":"string"');
		expect(texto).toContain('"opcionesIncorrectas":{"type":"array"');
		expect(texto).toContain('exactamente 5 incorrectas (opcionesIncorrectas)');
		expect(texto).not.toContain('"indiceCorrecto"');
	});

	it('pide que no se numeren las líneas del fragmento', () => {
		expect(JSON.stringify(armarSolicitudLote(SOLICITUD))).toContain('No numeres las líneas del fragmento.');
	});

	it('en la práctica pide código solo si el tema trata directamente de código', () => {
		const texto = JSON.stringify(armarSolicitudLote(SOLICITUD));
		expect(texto).toContain('solo si el tema trata directamente de escribir o leer código');
		expect(texto).toContain('aunque se pudiera simular con código.');
	});
});
