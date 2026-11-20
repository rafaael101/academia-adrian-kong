/**
 * @file PaginaInicio.tsx
 * @description Pantalla de llegada del estudiante con perfil: su última práctica y las materias de su semestre.
 * @requerimientos RF-05, RF-44, RC-10, RI-06 | HU-01, HU-05, HU-07
 */
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useMateriasSemestre } from '../../hooks/useMateriasSemestre';
import { useUltimaPractica } from '../../hooks/useUltimaPractica';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { BloquePrincipal } from './BloquePrincipal';
import { TusMaterias } from './TusMaterias';

import estilos from './PaginaInicio.module.css';

export function PaginaInicio() {
	const materias = useMateriasSemestre();
	const practica = useUltimaPractica();

	const tieneError = materias.estado === 'error' || practica.estado === 'error';
	const estaCargando = materias.estado === 'cargando' || practica.estado === 'cargando';

	function manejarReintento() {
		materias.reintentar();
		practica.reintentar();
	}

	if (tieneError) {
		return (
			<PlantillaEstudiante>
				<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.inicio} alReintentar={manejarReintento} />
			</PlantillaEstudiante>
		);
	}

	if (estaCargando || materias.datos === null) {
		return (
			<PlantillaEstudiante>
				<IndicadorCarga />
			</PlantillaEstudiante>
		);
	}

	return (
		<PlantillaEstudiante>
			<div className={estilos.pagina}>
				<div className={estilos.principal}>
					<BloquePrincipal resumen={practica.datos} primeraMateria={materias.datos.materias[0]} />
					<TusMaterias semestre={materias.datos.semestre} materias={materias.datos.materias} />
				</div>
			</div>
		</PlantillaEstudiante>
	);
}
