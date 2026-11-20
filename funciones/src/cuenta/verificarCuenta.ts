/**
 * @file verificarCuenta.ts
 * @description Verifica la cuenta y la sesión, asigna el rol, da su alias al estudiante con perfil y responde a
 * dónde debe llegar la cuenta.
 * @requerimientos RF-01, RF-02, RF-31, RF-48, RNF-10 | HU-01, HU-02, HU-03
 */
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';
import { HttpsError, onCall } from 'firebase-functions/https';

import { baseDatos } from '../comun/firestore';
import { MENSAJES } from '../constantes/mensajes';
import { REGION_FUNCIONES } from '../constantes/region';
import { calcularRol } from '../reglas-negocio/calcularRol';
import { esCuentaPermitida } from '../reglas-negocio/esCuentaPermitida';
import { estaSesionExpirada } from '../reglas-negocio/estaSesionExpirada';

import { crearAlias } from './crearAlias';

import type { DecodedIdToken } from 'firebase-admin/auth';
import type { RespuestaVerificarCuenta, Rol } from '../tipos/cuenta';

export const verificarCuenta = onCall({ region: REGION_FUNCIONES }, async (solicitud) => {
	if (solicitud.auth === undefined) {
		throw new HttpsError('unauthenticated', MENSAJES.sinSesion);
	}

	const { uid, token } = solicitud.auth;

	// RNF-02: la cuenta se vuelve a validar aquí porque la validación de la interfaz se puede saltar.
	const estaVerificado = token.email_verified === true;
	const proveedor = token.firebase.sign_in_provider;
	if (token.email === undefined || !esCuentaPermitida(token.email, estaVerificado, proveedor)) {
		throw new HttpsError('permission-denied', MENSAJES.dominioRechazado);
	}

	try {
		return await revisarCuenta(uid, token, token.email.toLowerCase());
	} catch (error) {
		// RNF-05: solo se registra el tipo del error, porque su mensaje podría incluir el uid o el correo.
		const tipoError = error instanceof Error ? error.name : typeof error;
		logger.error('No se pudo verificar la cuenta', { tipoError });
		throw new HttpsError('internal', MENSAJES.verificacionFallida);
	}
});

async function revisarCuenta(uid: string, token: DecodedIdToken, correo: string): Promise<RespuestaVerificarCuenta> {
	const configSesion = await baseDatos.doc('config/sesion').get();
	if (!configSesion.exists) {
		// Sin duración configurada no se puede saber si la sesión sigue vigente.
		throw new Error('Falta la configuración de la sesión');
	}

	const duracionSeg: number = configSesion.get('duracionSesionSeg');
	const ahoraSeg = Math.floor(Date.now() / 1000);
	if (estaSesionExpirada(token.auth_time, ahoraSeg, duracionSeg)) {
		return { sesionExpirada: true, rol: null, tienePerfil: false };
	}

	// RF-48: la lista se consulta en cada verificación, para que un cambio en ella se aplique al abrir la app.
	const docenteAutorizado = await baseDatos.doc(`docentesAutorizados/${correo}`).get();
	const rol = calcularRol(docenteAutorizado.exists);

	// El custom claim es lo que leen las reglas de seguridad; solo el Servidor lo puede escribir.
	if (token.rol !== rol) {
		await getAuth().setCustomUserClaims(uid, { rol });
	}

	await guardarUsuario(uid, token, correo, rol);

	// El perfil es solo del estudiante: el docente no lo crea ni se le pide.
	if (rol === 'docente') {
		return { sesionExpirada: false, rol, tienePerfil: false };
	}

	const perfil = await baseDatos.doc(`perfiles/${uid}`).get();
	if (!perfil.exists) {
		return { sesionExpirada: false, rol, tienePerfil: false };
	}

	// RF-31: El alias se crea la primera vez que la verificación encuentra el perfil. Si esa vez falla, la
	// cuenta no pasa a Inicio y el alias se crea en la siguiente verificación.
	const usuario = await baseDatos.doc(`usuarios/${uid}`).get();
	if (usuario.get('alias') === undefined) {
		await crearAlias(uid);
	}
	return { sesionExpirada: false, rol, tienePerfil: true };
}

async function guardarUsuario(uid: string, token: DecodedIdToken, correo: string, rol: Rol): Promise<void> {
	const referencia = baseDatos.doc(`usuarios/${uid}`);
	const usuario = await referencia.get();
	const datos = {
		correo,
		// Una cuenta puede no traer nombre, y Firestore no acepta un campo undefined.
		nombre: token.name ?? '',
		rol,
		// Se toma del token para que abrir la app con sesión activa no reinicie el conteo de la sesión.
		ultimoInicioSesion: Timestamp.fromMillis(token.auth_time * 1000),
	};

	if (usuario.exists) {
		await referencia.update(datos);
		return;
	}
	await referencia.set({ ...datos, creadoEn: FieldValue.serverTimestamp() });
}
