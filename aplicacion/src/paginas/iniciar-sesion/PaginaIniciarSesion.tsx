/**
 * @file PaginaIniciarSesion.tsx
 * @description Pantalla de inicio de sesión, con sus avisos de error y el estado de verificación.
 * @requerimientos RF-01, RF-02, RF-03 | HU-01
 */
import { Aviso } from '../../componentes/base/Aviso';
import { Boton } from '../../componentes/base/Boton';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useSesion } from '../../hooks/useSesion';
import { PanelMascota } from './PanelMascota';

import estilos from './PaginaIniciarSesion.module.css';

import type { EstadoCuenta } from '../../tipos/cuenta';

const TEXTOS = TEXTOS_INTERFAZ.inicioSesion;

export function PaginaIniciarSesion() {
	const { estado, entrarConGoogle, reintentar, cerrarSesion } = useSesion();

	const textoAviso = obtenerTextoAviso(estado);
	const estaOcupado = estado === 'verificando' || estado === 'ventana_abierta';

	return (
		<main className={estilos.pagina}>
			<PanelMascota />
			<section className={estilos.panelAcceso}>
				<p className={estilos.academia}>{TEXTOS_INTERFAZ.marca.academia}</p>
				<h1 className={estilos.nombre}>{TEXTOS_INTERFAZ.marca.nombre}</h1>
				<h2 className={estilos.lema}>{TEXTOS.lema}</h2>
				<p className={estilos.descripcion}>{TEXTOS.descripcion}</p>
				{textoAviso !== null && <Aviso texto={textoAviso} />}
				{estado === 'no_verificada' ? (
					<div className={estilos.acciones}>
						<Boton variante="secundario" alPulsar={reintentar}>
							{TEXTOS.reintentar}
						</Boton>
						<Boton variante="texto" alPulsar={cerrarSesion}>
							{TEXTOS_INTERFAZ.sesion.cerrarSesion}
						</Boton>
					</div>
				) : (
					<button
						type="button"
						className={estilos.botonGoogle}
						disabled={estaOcupado}
						onClick={entrarConGoogle}
					>
						<img className={estilos.iconoGoogle} src="/iconos/google.svg" alt="" />
						{TEXTOS.continuarGoogle}
					</button>
				)}
				{estado === 'verificando' && <IndicadorCarga texto={TEXTOS.verificando} />}
			</section>
		</main>
	);
}

function obtenerTextoAviso(estado: EstadoCuenta): string | null {
	if (estado === 'inicio_cancelado') {
		return TEXTOS.noCompletado;
	}
	if (estado === 'cuenta_rechazada') {
		return TEXTOS.cuentaRechazada;
	}
	if (estado === 'no_verificada') {
		return TEXTOS.noVerificado;
	}
	return null;
}
