/**
 * @file cuenta.ts
 * @description Inicia y cierra la sesión con Google y llama a la verificación de la cuenta en el Servidor.
 * @requerimientos RF-01, RF-02, RF-03, RF-48 | HU-01, HU-02
 */
import { FirebaseError } from 'firebase/app';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { httpsCallable } from 'firebase/functions';

import { autenticacion, funciones } from './firebase';

import type { RespuestaVerificarCuenta, UsuarioSesion } from '../tipos/cuenta';

export async function abrirVentanaGoogle(): Promise<void> {
	const proveedor = new GoogleAuthProvider();
	// hd solo sugiere el dominio; la protección real está en el Servidor y en las reglas.
	// select_account permite elegir otra cuenta después de que una fue rechazada.
	proveedor.setCustomParameters({ hd: 'uabc.edu.mx', prompt: 'select_account' });
	await signInWithPopup(autenticacion, proveedor);
}

export async function cerrarSesion(): Promise<void> {
	await signOut(autenticacion);
}

/** Avisa cada vez que se inicia o se cierra la sesión. Regresa la función que deja de escuchar. */
export function escucharSesion(alCambiar: (usuario: UsuarioSesion | null) => void): () => void {
	return onAuthStateChanged(autenticacion, (usuario) => {
		if (usuario === null) {
			alCambiar(null);
			return;
		}
		// Firebase los declara como posibles null. Un correo vacío se rechaza igual que uno de otro dominio.
		alCambiar({ nombre: usuario.displayName ?? '', correo: usuario.email ?? '' });
	});
}

export async function verificarCuenta(): Promise<RespuestaVerificarCuenta> {
	const llamada = httpsCallable<void, RespuestaVerificarCuenta>(funciones, 'verificarCuenta');
	const resultado = await llamada();
	return resultado.data;
}

/** El claim del rol solo llega al navegador con un token nuevo, y las reglas de seguridad lo necesitan. */
export async function renovarToken(): Promise<void> {
	if (autenticacion.currentUser === null) {
		return;
	}
	await autenticacion.currentUser.getIdToken(true);
}

export function esErrorDominio(error: unknown): boolean {
	return error instanceof FirebaseError && error.code === 'functions/permission-denied';
}
