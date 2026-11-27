/**
 * @file llm.ts
 * @description Tipos de las solicitudes al LLM y de sus respuestas.
 * @requerimientos RC-03, RF-12, RI-02, RNF-05 | T-02, T-03
 */
import type { Dificultad, Formato, Modalidad } from './reto';

// RNF-05: No tiene nombre, correo ni uid; al LLM no se le envía nada que identifique a un estudiante.
export interface SolicitudLote {
	materia: string;
	// null en las optativas, que no tienen semestre.
	semestre: number | null;
	unidad: string;
	tema: string;
	textoPua: string;
	modalidad: Modalidad;
	// RF-23: En las materias sin código, la práctica solo usa opción múltiple. tipoCodigo dice de qué son los
	// fragmentos de la materia, o es null si el LLM lo decide por tema.
	esSinCodigo: boolean;
	tipoCodigo: string | null;
	dificultad: Dificultad;
	cantidad: number;
	enunciadosExistentes: string[];
	// RF-12: El banco base manda vacías estas dos listas, porque no se genera para un estudiante.
	areasInteres: string[];
	conceptosConErrores: string[];
}

// Como lo escribe el LLM: la correcta aparte y más incorrectas de las que se muestran, para elegir entre ellas.
export interface RetoPropuesto {
	formato: Formato;
	enunciado: string;
	fragmentoCodigo: string | null;
	opcionCorrecta: string;
	opcionesIncorrectas: string[];
	argumentacion: string;
	concepto: string;
	tiempoEstimadoSeg: number;
}

// Ya con sus 4 opciones finales.
export interface RetoGenerado {
	formato: Formato;
	enunciado: string;
	fragmentoCodigo: string | null;
	opciones: string[];
	indiceCorrecto: number;
	argumentacion: string;
	concepto: string;
	tiempoEstimadoSeg: number;
}

export interface SolicitudVerificacion {
	materia: string;
	tema: string;
	retos: RetoGenerado[];
}

export interface RespuestaVerificacion {
	numero: number;
	indice: number;
}

// Cuerpo de la petición a la API de mensajes, con los nombres de campos que pide la API.
export type CuerpoLlm = Record<string, unknown>;

// 'fallida': se agotaron los reintentos o las esperas. 'sin_acceso': llave rechazada o sin saldo. 'rechazada': la
// API no acepta la petición y repetirla daría lo mismo.
export type EstadoLlamada = 'correcta' | 'fallida' | 'sin_acceso' | 'rechazada';

export interface RespuestaLlm {
	estado: EstadoLlamada;
	contenido: unknown;
	// Suman los de todos los intentos, porque también se cobran los que no cumplieron el formato.
	tokensEntrada: number;
	tokensSalida: number;
	motivo: string;
	// RF-53: De 0 a 2. Las esperas por límite de uso o sobrecarga no cuentan.
	reintentos: number;
}

// La firma de llamarLlm. En el emulador se usa el LLM simulado, con la misma firma.
export type LlamadaLlm = (
	llave: string,
	cuerpo: CuerpoLlm,
	revisarContenido: (contenido: unknown) => unknown,
) => Promise<RespuestaLlm>;
