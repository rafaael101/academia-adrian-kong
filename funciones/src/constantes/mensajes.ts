/**
 * @file mensajes.ts
 * @description Mensajes de los errores que lanzan las Cloud Functions. La interfaz nunca los muestra.
 * @requerimientos RI-04 | HU-01, HU-08, HU-09
 */
export const MENSAJES = {
	sinSesion: 'Se necesita una sesión válida.',
	dominioRechazado: 'La cuenta no pertenece al dominio permitido.',
	verificacionFallida: 'No se pudo verificar la cuenta.',
	soloEstudiantes: 'Solo un estudiante puede resolver retos.',
	sinPractica: 'No hay una práctica configurada con temas válidos.',
	opcionNoValida: 'La opción elegida no es válida.',
	sinEntrega: 'No hay un reto entregado para evaluar.',
	fallaInterna: 'No se pudo completar la operación.',
};
