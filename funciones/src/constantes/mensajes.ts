/**
 * @file mensajes.ts
 * @description Mensajes de los errores que lanzan las Cloud Functions. La interfaz nunca los muestra.
 * @requerimientos RI-04 | HU-01
 */
export const MENSAJES = {
	sinSesion: 'Se necesita una sesión válida.',
	dominioRechazado: 'La cuenta no pertenece al dominio permitido.',
	verificacionFallida: 'No se pudo verificar la cuenta.',
};
