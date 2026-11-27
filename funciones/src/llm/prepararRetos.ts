/**
 * @file prepararRetos.ts
 * @description Convierte los retos que propone el LLM en retos con sus 4 opciones y separa los válidos de los
 * descartados, con su motivo. La verificación de la clave se hace después.
 * @requerimientos RF-13, RF-23 | HU-16, HU-17
 */
import { calcularEnunciadoHash } from '../reglas-negocio/calcularEnunciadoHash';
import { revolverOpciones } from '../reglas-negocio/revolverOpciones';
import { tieneFormatoPermitido } from '../reglas-negocio/tieneFormatoPermitido';
import { validarReto } from '../reglas-negocio/validarReto';

import { elegirOpciones } from './elegirOpciones';
import { revisarCalidad } from './revisarCalidad';

import type { RetoPropuesto } from '../tipos/llm';
import type { RetoDescartado, RetoPreparado } from '../tipos/lote';
import type { Dificultad, Modalidad } from '../tipos/reto';

interface ContextoPreparacion {
	modalidad: Modalidad;
	dificultad: Dificultad;
	esSinCodigo: boolean;
	// Los enunciadoHash de todos los retos del tema, en las dos modalidades.
	hashes: Set<string>;
	// Regresa un índice menor que la cantidad que recibe.
	sortear: (cantidad: number) => number;
}

interface RetosPreparados {
	validos: RetoPreparado[];
	descartados: RetoDescartado[];
}

export function prepararRetos(propuestos: RetoPropuesto[], contexto: ContextoPreparacion): RetosPreparados {
	const { modalidad, dificultad, esSinCodigo } = contexto;
	// Una copia, para no cambiar la lista que recibe. También guarda los del lote, para no repetirlos entre sí.
	const usados = new Set(contexto.hashes);
	const validos: RetoPreparado[] = [];
	const descartados: RetoDescartado[] = [];

	for (const propuesto of propuestos) {
		// Primero se eligen las 3 incorrectas que se muestran; las revisiones usan las 4 opciones finales.
		const reto = revolverOpciones(elegirOpciones(propuesto), contexto.sortear);
		const motivos = validarReto({ ...reto, modalidad, dificultad });
		// La revisión de calidad necesita un reto con sus 4 opciones y una correcta válida.
		if (motivos.length === 0) {
			motivos.push(...revisarCalidad(reto));
		}
		if (!tieneFormatoPermitido(modalidad, reto.formato, esSinCodigo)) {
			motivos.push('formato no corresponde a la modalidad');
		}
		// RF-13: El enunciado no se repite en el tema.
		const enunciadoHash = calcularEnunciadoHash(reto.enunciado);
		if (usados.has(enunciadoHash)) {
			motivos.push('enunciado repetido');
		}

		if (motivos.length > 0) {
			descartados.push({ motivo: motivos.join(', '), contenido: reto });
		} else {
			usados.add(enunciadoHash);
			validos.push({ ...reto, enunciadoHash });
		}
	}
	return { validos, descartados };
}
