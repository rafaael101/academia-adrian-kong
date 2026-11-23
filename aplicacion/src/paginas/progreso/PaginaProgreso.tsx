/**
 * @file PaginaProgreso.tsx
 * @description Progreso del estudiante por tema y por área, con su nivel y sus rachas.
 * @requerimientos RF-17, RF-30, RC-06 | HU-21, HU-23
 */
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useDatosJuego } from '../../hooks/useDatosJuego';
import { useProgreso } from '../../hooks/useProgreso';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { ColumnaJuego } from './ColumnaJuego';
import { ContenidoProgreso } from './ContenidoProgreso';
import { InvitacionProgreso } from './InvitacionProgreso';

import estilos from './PaginaProgreso.module.css';

export function PaginaProgreso() {
	const progreso = useProgreso();
	const juego = useDatosJuego();

	function manejarReintento() {
		progreso.reintentar();
		juego.reintentar();
	}

	if (progreso.estado === 'error' || juego.estado === 'error') {
		return (
			<PlantillaEstudiante>
				<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.progreso} alReintentar={manejarReintento} />
			</PlantillaEstudiante>
		);
	}

	const estaCargando = progreso.estado === 'cargando' || juego.estado === 'cargando';
	if (estaCargando || progreso.datos === null || juego.datos === null) {
		return (
			<PlantillaEstudiante>
				<IndicadorCarga />
			</PlantillaEstudiante>
		);
	}

	const estaVacio = progreso.datos.temasUsuario.length === 0;

	return (
		<PlantillaEstudiante>
			<div className={estilos.pagina}>
				<ColumnaJuego datosJuego={juego.datos} />
				{estaVacio && <InvitacionProgreso />}
				{!estaVacio && <ContenidoProgreso datosProgreso={progreso.datos} />}
			</div>
		</PlantillaEstudiante>
	);
}
