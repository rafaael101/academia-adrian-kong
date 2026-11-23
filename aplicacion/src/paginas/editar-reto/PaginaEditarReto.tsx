/**
 * @file PaginaEditarReto.tsx
 * @description Pantalla para editar o confirmar un reto. Si el reto no existe o no es de la materia de la dirección,
 * lleva a Mis materias. Con cambios sin guardar, pide confirmar antes de salir.
 * @requerimientos RF-18, RF-55, RF-56, RF-57, RNF-12, RI-06 | HU-29
 */
import { useEffect } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { Aviso } from '../../componentes/base/Aviso';
import { Dialogo } from '../../componentes/base/Dialogo';
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { crearRutaRetosMateria, RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useEditarReto } from '../../hooks/useEditarReto';
import { useSalidaEdicion } from '../../hooks/useSalidaEdicion';
import { escribirConteo } from '../../logica/escribirConteo';
import { tieneCambios } from '../../logica/tieneCambios';
import { contarErrores } from '../../logica/validarEdicionReto';
import { PlantillaDocente } from '../plantillas/PlantillaDocente';
import { CamposEdicion } from './CamposEdicion';
import { EncabezadoEdicion } from './EncabezadoEdicion';
import { PieEdicion } from './PieEdicion';

import estilos from './PaginaEditarReto.module.css';

const TEXTOS = TEXTOS_INTERFAZ.editarReto;

export function PaginaEditarReto() {
	const { materiaId = '', retoId = '' } = useParams();
	const navegar = useNavigate();
	const { estado, datos, reintentar, edicion, errores, estadoGuardado, cambiar, guardar } = useEditarReto(retoId);

	const reto = datos === null ? null : datos.reto;
	const materia = datos === null ? null : datos.materia;
	const temas = datos === null ? [] : datos.temas;
	const rutaMateria = crearRutaRetosMateria(materiaId);
	// Después de guardar con éxito ya no hay nada que perder, así que la salida no se detiene.
	const debeConfirmar =
		reto !== null && edicion !== null && estadoGuardado !== 'guardado' && tieneCambios(reto, edicion);
	const salida = useSalidaEdicion(debeConfirmar);

	// Este efecto va después del bloqueo de salida, así que corre cuando el bloqueo ya se quitó. Con replace, "Atrás"
	// no regresa a Editar reto.
	useEffect(() => {
		if (estadoGuardado === 'guardado' && reto !== null) {
			navegar(rutaMateria, { replace: true, state: { retoGuardado: true, temaId: reto.temaId } });
		}
	}, [estadoGuardado, reto, rutaMateria, navegar]);

	// Con replace, "Atrás" no regresa a la dirección de un reto que no corresponde.
	const esOtraMateria = reto === null || reto.materiaId !== materiaId;
	if (estado === 'con_datos' && esOtraMateria) {
		return <Navigate to={RUTAS.misMaterias} replace />;
	}

	return (
		<PlantillaDocente alCerrarSesion={salida.pedirCerrarSesion}>
			{estado === 'cargando' && <IndicadorCarga />}
			{estado === 'error' && (
				<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.editarReto} alReintentar={reintentar} />
			)}
			{estado === 'con_datos' && materia !== null && reto !== null && edicion !== null && (
				<div className={estilos.pagina}>
					<EncabezadoEdicion materia={materia} temas={temas} reto={reto} />
					{errores !== null && contarErrores(errores) > 0 && (
						<Aviso texto={escribirAvisoGeneral(contarErrores(errores))} />
					)}
					<CamposEdicion edicion={edicion} errores={errores} formato={reto.formato} alCambiar={cambiar} />
					<PieEdicion
						estadoGuardado={estadoGuardado}
						alCancelar={() => navegar(rutaMateria)}
						alGuardar={guardar}
					/>
				</div>
			)}
			{salida.debePreguntar && reto !== null && (
				<Dialogo
					titulo={TEXTOS.salirTitulo}
					texto={`${TEXTOS.salirTexto} ${TEXTOS_INTERFAZ.retosMateria.estados[reto.estado]}.`}
					textoSeguir={TEXTOS.seguirEditando}
					textoSalir={TEXTOS.salirSinGuardar}
					alSeguir={salida.seguir}
					alSalir={salida.salir}
				/>
			)}
		</PlantillaDocente>
	);
}

function escribirAvisoGeneral(campos: number): string {
	return `${TEXTOS.revisa} ${escribirConteo(campos, TEXTOS.campo, TEXTOS.campos)} ${TEXTOS.antesDeGuardar}`;
}
