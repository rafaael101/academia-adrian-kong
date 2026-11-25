/**
 * @file revisarCalidad.ts
 * @description Revisa defectos comunes de los retos que escribe el LLM. No se aplica a las ediciones del docente.
 * @requerimientos RF-13, RF-23 | T-03
 */
import { DIFERENCIA_MINIMA_OPCION, PROPORCION_OPCION_LARGA } from '../constantes/llm';
import { leerLinea } from '../reglas-negocio/revolverOpciones';

import type { RetoGenerado } from '../tipos/llm';

const DIGITOS = '0123456789';
const CITA_LINEA = 'línea ';

// Frases con las que el LLM deja en la argumentación notas para sí mismo en lugar de la explicación.
const FRASES_GENERADOR = [
	'revisando',
	'hmm',
	'debe corregirse',
	'esta versión',
	'antes de publicar',
	'antes de usarse',
	'el fragmento es correcto',
	'el fragmento es válido',
];

// "Este reto" también aparece en explicaciones legítimas: solo es nota del generador junto a una corrección.
const FRASE_RETO = 'este reto';
const FRASES_CORRECCION = [
	'hay que corregir',
	'tiene un error',
	'contiene un error',
	'está mal planteado',
	'está mal redactado',
	'la clave correcta sería',
	'la respuesta correcta sería',
];

/** Recibe un reto que ya pasó validarReto. Regresa los motivos de rechazo; sin motivos, el reto se acepta. */
export function revisarCalidad(reto: RetoGenerado): string[] {
	const motivos: string[] = [];

	// RF-13: Si la correcta destaca por larga, se adivina sin saber el tema.
	const largoCorrecta = reto.opciones[reto.indiceCorrecto].length;
	const mayorIncorrecta = medirMayorIncorrecta(reto);
	const esProporcionLarga = largoCorrecta > PROPORCION_OPCION_LARGA * mayorIncorrecta;
	const esDiferenciaLarga = largoCorrecta - mayorIncorrecta >= DIFERENCIA_MINIMA_OPCION;
	if (esProporcionLarga && esDiferenciaLarga) {
		motivos.push('opción correcta notablemente más larga');
	}
	// La pantalla ya numera las líneas; numeradas por el LLM se verían dos veces.
	if (reto.fragmentoCodigo !== null && estaNumerado(reto.fragmentoCodigo)) {
		motivos.push('fragmento numerado');
	}
	if (reto.formato === 'encuentra_error' && reto.fragmentoCodigo !== null) {
		if (citaLineaFuera(reto.opciones, reto.fragmentoCodigo)) {
			motivos.push('línea fuera del fragmento');
		}
	}
	if (tieneFraseGenerador(reto.argumentacion)) {
		motivos.push('argumentación con comentarios del generador');
	}
	// Solo la correcta y la argumentación: un distractor puede citar mal una línea a propósito.
	if (reto.fragmentoCodigo !== null) {
		const lineas = reto.fragmentoCodigo.split('\n');
		const correcta = reto.opciones[reto.indiceCorrecto];
		if (citaLineaMal(correcta, lineas) || citaLineaMal(reto.argumentacion, lineas)) {
			motivos.push('línea mal citada');
		}
	}

	return motivos;
}

export function esCorrectaMasLarga(reto: RetoGenerado): boolean {
	return reto.opciones[reto.indiceCorrecto].length > medirMayorIncorrecta(reto);
}

// Numerado: todas sus líneas con texto empiezan con un dígito.
function estaNumerado(fragmento: string): boolean {
	let lineasConTexto = 0;
	for (const linea of fragmento.split('\n')) {
		const texto = linea.trim();
		if (texto === '') {
			continue;
		}
		if (!DIGITOS.includes(texto[0])) {
			return false;
		}
		lineasConTexto += 1;
	}
	return lineasConTexto > 0;
}

// Las líneas se cuentan como las numera la pantalla: una por cada salto de línea, más una.
function citaLineaFuera(opciones: string[], fragmento: string): boolean {
	const totalLineas = fragmento.split('\n').length;
	for (const opcion of opciones) {
		const linea = leerLinea(opcion);
		if (linea !== null && linea > totalLineas) {
			return true;
		}
	}
	return false;
}

function tieneFraseGenerador(argumentacion: string): boolean {
	const texto = argumentacion.toLowerCase();
	if (incluyeAlguna(texto, FRASES_GENERADOR)) {
		return true;
	}
	return texto.includes(FRASE_RETO) && incluyeAlguna(texto, FRASES_CORRECCION);
}

function incluyeAlguna(texto: string, frases: string[]): boolean {
	for (const frase of frases) {
		if (texto.includes(frase)) {
			return true;
		}
	}
	return false;
}

// Cada "línea N" del texto se lee hasta la siguiente cita o el final. Si ese tramo nombra palabras del código y
// ninguna está en la línea N, la cita apunta a otra línea. Sin palabras del código no hay con qué comparar.
function citaLineaMal(texto: string, lineas: string[]): boolean {
	const palabrasCodigo = new Set(separarIdentificadores(lineas.join('\n')));
	const minusculas = texto.toLowerCase();
	let inicio = minusculas.indexOf(CITA_LINEA);
	while (inicio !== -1) {
		const despues = inicio + CITA_LINEA.length;
		const siguiente = minusculas.indexOf(CITA_LINEA, despues);
		let fin = texto.length;
		if (siguiente !== -1) {
			fin = siguiente;
		}
		// La primera palabra del tramo es el número de la línea.
		const [numero, ...resto] = separarIdentificadores(texto.slice(despues, fin));
		const linea = lineas[Number(numero) - 1];
		const citadas = resto.filter((palabra) => palabrasCodigo.has(palabra));
		if (linea !== undefined && citadas.length > 0) {
			const deLinea = separarIdentificadores(linea);
			if (!citadas.some((palabra) => deLinea.includes(palabra))) {
				return true;
			}
		}
		inicio = siguiente;
	}
	return false;
}

// Palabras de 2 caracteres o más (o un dígito), en minúsculas: letras, también acentuadas, dígitos y guion bajo.
function separarIdentificadores(texto: string): string[] {
	const palabras: string[] = [];
	let actual = '';
	for (const caracter of `${texto.toLowerCase()} `) {
		// Una letra tiene mayúscula distinta de su minúscula; así también cuentan las acentuadas.
		const esLetra = caracter.toUpperCase() !== caracter;
		if (esLetra || DIGITOS.includes(caracter) || caracter === '_') {
			actual += caracter;
			continue;
		}
		// El número de una línea puede tener un solo dígito.
		const esDigito = actual.length === 1 && DIGITOS.includes(actual);
		if (actual.length >= 2 || esDigito) {
			palabras.push(actual);
		}
		actual = '';
	}
	return palabras;
}

function medirMayorIncorrecta(reto: RetoGenerado): number {
	let mayor = 0;
	for (const [indice, opcion] of reto.opciones.entries()) {
		if (indice !== reto.indiceCorrecto && opcion.length > mayor) {
			mayor = opcion.length;
		}
	}
	return mayor;
}
