/**
 * @file PaginaPractica.tsx
 * @description Pantalla del reto. Sin una práctica configurada, lleva a Inicio.
 * @requerimientos RF-06, RF-08 | HU-06, HU-08
 */
import { Navigate, useNavigate } from 'react-router';

import { Dialogo } from '../../componentes/base/Dialogo';
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useReto } from '../../hooks/useReto';
import { useSalidaReto } from '../../hooks/useSalidaReto';
import { AvisoSinRetos } from './AvisoSinRetos';
import { ContenidoReto } from './ContenidoReto';
import { EncabezadoReto } from './EncabezadoReto';

import estilos from './PaginaPractica.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

export function PaginaPractica() {
	const navegar = useNavigate();
	const { estado, entrega, materiaId, numeroPedido, pedirSiguiente } = useReto();

	const tieneReto = estado === 'pregunta' && entrega !== null && entrega.reto !== null;
	// En entrenamiento se sale sin confirmar.
	const debeConfirmar = tieneReto && entrega.modo === 'normal';
	const { debePreguntar, seguir, salir } = useSalidaReto(debeConfirmar);

	// Con replace, "Atrás" no regresa a la pantalla del reto.
	if (estado === 'sin_practica') {
		return <Navigate to={RUTAS.inicio} replace />;
	}

	function manejarElegirTemas() {
		navegar(`${RUTAS.materias}/${materiaId}`);
	}

	return (
		<>
			<EncabezadoReto entrega={tieneReto ? entrega : null} alSalir={() => navegar(RUTAS.inicio)} />
			<main>
				{estado === 'cargando' && (
					<div className={estilos.carga}>
						<IndicadorCarga texto={TEXTOS.preparando} />
					</div>
				)}
				{estado === 'error' && (
					<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.reto} alReintentar={pedirSiguiente} />
				)}
				{estado === 'vacio' && <AvisoSinRetos alElegirTemas={manejarElegirTemas} />}
				{tieneReto && entrega.reto !== null && <ContenidoReto key={numeroPedido} reto={entrega.reto} />}
			</main>
			{debePreguntar && (
				<Dialogo
					titulo={TEXTOS.salirTitulo}
					texto={TEXTOS.salirTexto}
					textoSeguir={TEXTOS.seguirRespondiendo}
					textoSalir={TEXTOS.salir}
					alSeguir={seguir}
					alSalir={salir}
				/>
			)}
		</>
	);
}
