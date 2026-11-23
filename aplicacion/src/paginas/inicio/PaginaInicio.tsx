/**
 * @file PaginaInicio.tsx
 * @description Pantalla de llegada del estudiante con perfil: su última práctica y las materias de su semestre.
 * @requerimientos RF-05, RF-44, RC-10, RI-06 | HU-01, HU-05, HU-07
 */
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TarjetaNivel } from '../../componentes/dominio/TarjetaNivel';
import { TarjetaRacha } from '../../componentes/dominio/TarjetaRacha';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useDatosJuego } from '../../hooks/useDatosJuego';
import { useMateriasSemestre } from '../../hooks/useMateriasSemestre';
import { useRanking } from '../../hooks/useRanking';
import { useUltimaPractica } from '../../hooks/useUltimaPractica';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { BloquePrincipal } from './BloquePrincipal';
import { ExtractoRanking } from './ExtractoRanking';
import { TusMaterias } from './TusMaterias';

import estilos from './PaginaInicio.module.css';

export function PaginaInicio() {
	const materias = useMateriasSemestre();
	const practica = useUltimaPractica();
	const juego = useDatosJuego();
	const ranking = useRanking();

	const estados = [materias.estado, practica.estado, juego.estado, ranking.estado];
	const tieneError = estados.includes('error');
	const estaCargando = estados.includes('cargando');

	function manejarReintento() {
		materias.reintentar();
		practica.reintentar();
		juego.reintentar();
		ranking.reintentar();
	}

	if (tieneError) {
		return (
			<PlantillaEstudiante>
				<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.inicio} alReintentar={manejarReintento} />
			</PlantillaEstudiante>
		);
	}

	if (estaCargando || materias.datos === null || juego.datos === null || ranking.datos === null) {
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
					<BloquePrincipal
						resumen={practica.datos}
						primeraMateria={materias.datos.materias[0]}
						diasRacha={juego.datos.racha.dias}
					/>
					<TusMaterias
						semestre={materias.datos.semestre}
						materias={materias.datos.materias}
						temasUsuario={materias.datos.temasUsuario}
					/>
				</div>
				<aside className={estilos.lateral}>
					<TarjetaNivel datosJuego={juego.datos} />
					<TarjetaRacha racha={juego.datos.racha} />
					<ExtractoRanking ranking={ranking.datos} />
				</aside>
			</div>
		</PlantillaEstudiante>
	);
}
