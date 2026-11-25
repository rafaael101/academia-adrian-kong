/**
 * @file escribirResumen.ts
 * @description Escribe en la consola el resumen de la generación del banco base.
 * @requerimientos RC-11, RF-13, RF-23 | T-03
 */
import { esCorrectaMasLarga } from '../../funciones/src/llm/revisarCalidad';

import { leerRetos } from './archivosBanco';
import { calcularGasto } from './corrida';
import { contarRetos, RETOS_POR_COMBINACION } from './generarCombinacion';
import { DIFICULTADES, MODALIDADES } from './generarMateria';

import type { RetoBanco } from './archivosBanco';
import type { MateriaCatalogo } from './catalogo';
import type { Consumo, Corrida } from './corrida';

/** Los retos guardados y las combinaciones incompletas salen de los archivos; lo demás, de esta corrida. */
export function escribirResumen(corrida: Corrida, materias: MateriaCatalogo[], duracionMs: number): void {
	escribirGuardados(materias);
	escribirCorrida(corrida);
	escribirConsumo('Generación', corrida.generacion);
	escribirConsumo('Verificación', corrida.verificacion);
	escribirConsumo('Total', sumarConsumos(corrida.generacion, corrida.verificacion));
	escribirLinea(`Duración: ${(duracionMs / 60_000).toFixed(1)} minutos`);
}

function escribirGuardados(materias: MateriaCatalogo[]): void {
	const porFormato = new Map<string, number>();
	const porDificultad = new Map<string, number>();
	const incompletas: string[] = [];
	let totalRetos = 0;
	let conCorrectaLarga = 0;

	escribirLinea('\nRetos guardados por materia:');
	for (const materia of materias) {
		const retos = leerRetos(materia.id);
		escribirLinea(`  ${materia.id}: ${retos.length}`);
		for (const reto of retos) {
			sumarUno(porFormato, reto.formato);
			sumarUno(porDificultad, reto.dificultad);
			if (esCorrectaMasLarga(reto)) {
				conCorrectaLarga += 1;
			}
		}
		totalRetos += retos.length;
		incompletas.push(...buscarIncompletas(materia, retos));
	}

	escribirConteo('Retos por formato', porFormato);
	escribirConteo('Retos por dificultad', porDificultad);
	// Con 4 opciones, si la longitud no delatara la correcta, sería la única más larga en cerca del 25 % de los retos.
	const porcentaje = calcularPorcentaje(conCorrectaLarga, totalRetos);
	escribirLinea(`Retos guardados con la correcta como única opción más larga: ${porcentaje}`);
	escribirLinea(`Combinaciones incompletas (con los retos que tienen): ${incompletas.length}`);
	for (const incompleta of incompletas) {
		escribirLinea(`  ${incompleta}`);
	}
}

function escribirCorrida(corrida: Corrida): void {
	const generados = corrida.generados;
	escribirLinea('Esta corrida:');
	escribirLinea(`  Generados: ${generados}`);
	escribirLinea(`  Aceptados: ${corrida.aceptados} (${calcularPorcentaje(corrida.aceptados, generados)})`);
	const descartados = corrida.descartados.length;
	escribirLinea(`  Descartados: ${descartados} (${calcularPorcentaje(descartados, generados)})`);
	const sinVerificar = corrida.sinVerificar;
	escribirLinea(
		`  Sin guardar porque falló la verificación: ${sinVerificar} (${calcularPorcentaje(sinVerificar, generados)})`,
	);

	// Un reto descartado por varios motivos los trae juntos, separados por coma, y cuenta en cada uno.
	const porMotivo = new Map<string, number>();
	for (const descartado of corrida.descartados) {
		for (const motivo of descartado.motivo.split(', ')) {
			sumarUno(porMotivo, motivo);
		}
	}
	escribirLinea('Descartes por motivo (% sobre generados):');
	for (const [motivo, cantidad] of porMotivo) {
		escribirLinea(`  ${motivo}: ${cantidad} (${calcularPorcentaje(cantidad, generados)})`);
	}
}

function buscarIncompletas(materia: MateriaCatalogo, retos: RetoBanco[]): string[] {
	const incompletas: string[] = [];
	const temas = materia.unidades.flatMap((unidad) => unidad.temas);
	for (const tema of temas) {
		for (const modalidad of MODALIDADES) {
			for (const dificultad of DIFICULTADES) {
				const cantidad = contarRetos(retos, tema.id, modalidad, dificultad);
				if (cantidad < RETOS_POR_COMBINACION) {
					incompletas.push(`${tema.id}, ${modalidad}, ${dificultad}: ${cantidad}`);
				}
			}
		}
	}
	return incompletas;
}

function calcularPorcentaje(parte: number, total: number): string {
	if (total === 0) {
		return '0 %';
	}
	return `${((parte * 100) / total).toFixed(1)} %`;
}

function sumarUno(conteo: Map<string, number>, clave: string): void {
	const cantidad = conteo.get(clave) ?? 0;
	conteo.set(clave, cantidad + 1);
}

function sumarConsumos(primero: Consumo, segundo: Consumo): Consumo {
	return {
		tokensEntrada: primero.tokensEntrada + segundo.tokensEntrada,
		tokensSalida: primero.tokensSalida + segundo.tokensSalida,
	};
}

function escribirConteo(titulo: string, conteo: Map<string, number>): void {
	escribirLinea(`${titulo}:`);
	for (const [clave, cantidad] of conteo) {
		escribirLinea(`  ${clave}: ${cantidad}`);
	}
}

function escribirConsumo(nombre: string, consumo: Consumo): void {
	const gasto = calcularGasto(consumo).toFixed(4);
	escribirLinea(
		`${nombre}: ${consumo.tokensEntrada} tokens de entrada, ${consumo.tokensSalida} de salida, ${gasto} USD`,
	);
}

function escribirLinea(texto: string): void {
	process.stdout.write(`${texto}\n`);
}
