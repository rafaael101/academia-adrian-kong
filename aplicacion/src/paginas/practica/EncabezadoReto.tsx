/**
 * @file EncabezadoReto.tsx
 * @description Encabezado de la pantalla del reto: salir, tema, etiquetas y tiempo.
 * @requerimientos RF-11, RF-22, RF-23, RF-25, RF-51 | HU-08, HU-11, HU-13, HU-15
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { TiempoReto } from './TiempoReto';

import type {
	EstadoPractica,
	RespuestaEnviarRespuesta,
	RespuestaPedirSiguienteReto,
	RetoPublico,
} from '../../tipos/retos';

import estilos from './EncabezadoReto.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsEncabezadoReto {
	// null mientras no hay un reto en pantalla.
	entrega: RespuestaPedirSiguienteReto | null;
	estado: EstadoPractica;
	respuesta: RespuestaEnviarRespuesta | null;
	alAgotarse: () => void;
	alSalir: () => void;
}

export function EncabezadoReto({ entrega, estado, respuesta, alAgotarse, alSalir }: PropsEncabezadoReto) {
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
					<TiempoReto
						tiempoLimiteSeg={entrega.tiempoLimiteSeg}
						estado={estado}
						respuesta={respuesta}
						alAgotarse={alAgotarse}
					/>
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
