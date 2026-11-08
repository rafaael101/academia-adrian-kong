/**
 * @file ContextoSesion.tsx
 * @description Guarda el estado de la cuenta y lo comparte con todas las pantallas.
 * @requerimientos RF-01, RF-02, RF-03, RF-04, RF-48, RNF-10 | HU-01, HU-02, HU-03
 */
import { createContext, useEffect, useState } from 'react';

import { esCorreoInstitucional } from '../logica/esCorreoInstitucional';
import {
	abrirVentanaGoogle,
	cerrarSesion,
	escucharSesion,
	esErrorDominio,
	renovarToken,
	verificarCuenta,
} from '../servicios/cuenta';

import type { ReactNode } from 'react';
import type { EstadoCuenta, UsuarioSesion } from '../tipos/cuenta';

export interface ValorSesion {
	estado: EstadoCuenta;
	usuario: UsuarioSesion | null;
	entrarConGoogle: () => Promise<void>;
	reintentar: () => Promise<void>;
	confirmarPerfil: () => Promise<void>;
	cerrarSesion: () => Promise<void>;
}

interface PropsProveedorSesion {
	children: ReactNode;
}

export const ContextoSesion = createContext<ValorSesion | null>(null);

export function ProveedorSesion({ children }: PropsProveedorSesion) {
	const [estado, setEstado] = useState<EstadoCuenta>('verificando');
	const [usuario, setUsuario] = useState<UsuarioSesion | null>(null);

	useEffect(() => {
		async function manejarCambio(usuarioActual: UsuarioSesion | null) {
			setUsuario(usuarioActual);

			if (usuarioActual === null) {
				// Cerrar la sesión de una cuenta rechazada no debe borrar su aviso.
				setEstado((anterior) => (anterior === 'cuenta_rechazada' ? anterior : 'sin_sesion'));
				return;
			}

			if (!esCorreoInstitucional(usuarioActual.correo)) {
				setEstado('cuenta_rechazada');
				await cerrarSesion();
				return;
			}

			setEstado('verificando');
			setEstado(await obtenerEstadoVerificado());
		}

		return escucharSesion(manejarCambio);
	}, []);

	async function entrarConGoogle() {
		setEstado('ventana_abierta');
		try {
			await abrirVentanaGoogle();
		} catch {
			setEstado('inicio_cancelado');
		}
	}

	async function reintentar() {
		setEstado('verificando');
		setEstado(await obtenerEstadoVerificado());
	}

	// Después de guardar el perfil se verifica otra vez, sin pasar por el estado 'verificando': ese estado
	// mostraría la pantalla de inicio de sesión por un momento.
	async function confirmarPerfil() {
		setEstado(await obtenerEstadoVerificado());
	}

	const valor = { estado, usuario, entrarConGoogle, reintentar, confirmarPerfil, cerrarSesion };
	return <ContextoSesion.Provider value={valor}>{children}</ContextoSesion.Provider>;
}

async function obtenerEstadoVerificado(): Promise<EstadoCuenta> {
	try {
		const respuesta = await verificarCuenta();

		if (respuesta.sesionExpirada) {
			await cerrarSesion();
			return 'sin_sesion';
		}

		await renovarToken();

		if (respuesta.rol === 'docente') {
			return 'docente';
		}
		if (respuesta.tienePerfil) {
			return 'estudiante_con_perfil';
		}
		return 'estudiante_sin_perfil';
	} catch (error) {
		if (esErrorDominio(error)) {
			await cerrarSesion();
			return 'cuenta_rechazada';
		}
		// La sesión se conserva para que "Reintentar" no vuelva a abrir la ventana de Google.
		return 'no_verificada';
	}
}
