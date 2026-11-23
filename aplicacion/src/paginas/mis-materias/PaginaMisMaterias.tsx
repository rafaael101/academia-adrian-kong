/**
 * @file PaginaMisMaterias.tsx
 * @description Pantalla de llegada del docente: sus materias asignadas con los conteos de sus retos.
 * @requerimientos RF-02, RF-43, RI-06 | HU-02, HU-29
 */
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { EstadoVacio } from '../../componentes/base/EstadoVacio';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useMisMaterias } from '../../hooks/useMisMaterias';
import { PlantillaDocente } from '../plantillas/PlantillaDocente';
import { FilaMateriaDocente } from './FilaMateriaDocente';

import estilos from './PaginaMisMaterias.module.css';

const TEXTOS = TEXTOS_INTERFAZ.misMaterias;

export function PaginaMisMaterias() {
	const { estado, datos, reintentar } = useMisMaterias();
	const tieneMaterias = datos !== null && datos.length > 0;

	return (
		<PlantillaDocente>
			<div className={estilos.pagina}>
				<h1 className={estilos.titulo}>{TEXTOS.titulo}</h1>
				<p className={estilos.subtitulo}>{TEXTOS.subtitulo}</p>
				{estado === 'cargando' && <IndicadorCarga />}
				{estado === 'error' && (
					<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.misMaterias} alReintentar={reintentar} />
				)}
				{estado === 'con_datos' && !tieneMaterias && (
					<EstadoVacio titulo={TEXTOS.sinMateriasTitulo} texto={TEXTOS.sinMateriasTexto} />
				)}
				{estado === 'con_datos' && datos !== null && tieneMaterias && (
					<>
						<div className={estilos.filas}>
							{datos.map((materiaDocente) => (
								<FilaMateriaDocente key={materiaDocente.materia.id} materiaDocente={materiaDocente} />
							))}
						</div>
						<div className={estilos.nota}>
							<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
							<p>{TEXTOS.nota}</p>
						</div>
					</>
				)}
			</div>
		</PlantillaDocente>
	);
}
