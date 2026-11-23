/**
 * @file mensajes.ts
 * @description Mensajes de los errores que lanzan las Cloud Functions. La interfaz nunca los muestra.
 * @requerimientos RI-04 | HU-01, HU-08, HU-09, HU-26, HU-29
 */
export const MENSAJES = {
	sinSesion: 'Se necesita una sesión válida.',
	dominioRechazado: 'La cuenta no pertenece al dominio permitido.',
	verificacionFallida: 'No se pudo verificar la cuenta.',
	soloEstudiantes: 'Solo un estudiante puede usar esta función.',
	sinPractica: 'No hay una práctica configurada con temas válidos.',
	opcionNoValida: 'La opción elegida no es válida.',
	anonimatoNoValido: 'El valor de la participación anónima no es válido.',
	sinEntrega: 'No hay un reto entregado para evaluar.',
	fallaInterna: 'No se pudo completar la operación.',
	soloDocentes: 'Solo un docente puede usar esta función.',
	retoNoEncontrado: 'El reto no existe.',
	materiaNoAsignada: 'La materia del reto no está asignada al docente.',
	edicionNoValida: 'La edición del reto no es válida.',
};
