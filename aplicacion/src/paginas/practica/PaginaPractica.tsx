/**
 * @file PaginaPractica.tsx
 * @description Pantalla del reto. Sin una práctica configurada, lleva a Inicio.
 * @requerimientos RF-06, RF-08, RF-10, RF-11, RF-22 | HU-06, HU-08, HU-09, HU-10, HU-11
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
	const { estado, entrega, respuesta, materiaId, numeroPedido, pedirSiguiente, enviar, reintentarEnvio } = useReto();

	const esPantallaReto = ['pregunta', 'enviando', 'error_envio', 'resultado'].includes(estado);
	const tieneReto = esPantallaReto && entrega !== null && entrega.reto !== null;
	// En entrenamiento y con el resultado en pantalla se sale sin confirmar.
	const debeConfirmar = tieneReto && entrega.modo === 'normal' && estado !== 'resultado';
	const { debePreguntar, seguir, salir } = useSalidaReto(debeConfirmar);

	// Con replace, "Atrás" no regresa a la pantalla del reto.
	if (estado === 'sin_practica') {
		return <Navigate to={RUTAS.inicio} replace />;
	}

	function irMateria() {
		navegar(`${RUTAS.materias}/${materiaId}`);
	}

	return (
		<>
			<EncabezadoReto
				key={numeroPedido}
				entrega={tieneReto ? entrega : null}
				estado={estado}
				respuesta={respuesta}
				alAgotarse={() => enviar(null)}
				alSalir={() => navegar(RUTAS.inicio)}
			/>
			<main>
				{estado === 'cargando' && (
					<div className={estilos.carga}>
						<IndicadorCarga texto={TEXTOS.preparando} />
					</div>
				)}
				{estado === 'error' && (
					<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.reto} alReintentar={pedirSiguiente} />
				)}
				{estado === 'vacio' && <AvisoSinRetos alElegirTemas={irMateria} />}
				{tieneReto && entrega.reto !== null && (
					<ContenidoReto
						key={numeroPedido}
						reto={entrega.reto}
						modo={entrega.modo}
						estado={estado}
						respuesta={respuesta}
						alEnviar={estado === 'error_envio' ? reintentarEnvio : enviar}
						alTerminar={irMateria}
						alSiguiente={pedirSiguiente}
					/>
				)}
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
