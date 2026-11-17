/**
 * @file EncabezadoReto.tsx
 * @description Encabezado de la pantalla del reto: salir, tema y etiquetas.
 * @requerimientos RF-11, RF-23, RF-25 | HU-08, HU-13, HU-15
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { RespuestaPedirSiguienteReto, RetoPublico } from '../../tipos/retos';

import estilos from './EncabezadoReto.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsEncabezadoReto {
	// null mientras no hay un reto en pantalla.
	entrega: RespuestaPedirSiguienteReto | null;
	alSalir: () => void;
}

export function EncabezadoReto({ entrega, alSalir }: PropsEncabezadoReto) {
	return (
		<header className={estilos.encabezado}>
			<button type="button" className={estilos.salir} onClick={alSalir}>
				<img className={estilos.flecha} src="/iconos/flecha-izquierda.svg" alt="" />
				{TEXTOS.salir}
			</button>
			{entrega !== null && entrega.reto !== null && (
				<>
					<h1 className={estilos.tema}>{entrega.temaNombre}</h1>
					{entrega.modo === 'normal' && <span className={estilos.modoNormal}>{TEXTOS.modoNormal}</span>}
					{entrega.modo === 'entrenamiento' && (
						<span className={estilos.modoEntrenamiento}>{TEXTOS.modoEntrenamiento}</span>
					)}
					<span className={estilos.etiqueta}>{obtenerTextoFormato(entrega.reto)}</span>
					<span className={estilos.etiqueta}>
						{entrega.reto.estado === 'revisado' ? TEXTOS.revisado : TEXTOS.sinRevisar}
					</span>
				</>
			)}
		</header>
	);
}

function obtenerTextoFormato(reto: RetoPublico): string {
	if (reto.formato === 'encuentra_error') {
		return TEXTOS.encuentraError;
	}
	if (reto.formato === 'completa_codigo') {
		return TEXTOS.completaCodigo;
	}
	return TEXTOS.opcionMultiple;
}
