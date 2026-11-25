/**
 * @file PaginaRanking.tsx
 * @description Ranking semanal: los mejores 30, la posición propia y la participación anónima.
 * @requerimientos RF-27, RF-31, RC-06 | HU-25, HU-26
 */
import { ErrorCarga } from '../../componentes/base/ErrorCarga';
import { IndicadorCarga } from '../../componentes/base/IndicadorCarga';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useCambiarAnonimato } from '../../hooks/useCambiarAnonimato';
import { useRanking } from '../../hooks/useRanking';
import { PlantillaEstudiante } from '../plantillas/PlantillaEstudiante';
import { ContenidoRanking } from './ContenidoRanking';
import { TarjetaAnonimato } from './TarjetaAnonimato';

export function PaginaRanking() {
	const { estado, datos, reintentar } = useRanking();
	const { esAnonimoGuardado, estaGuardando, tieneError, cambiar } = useCambiarAnonimato(reintentar);

	if (estado === 'error') {
		return (
			<PlantillaEstudiante>
				<ErrorCarga texto={TEXTOS_INTERFAZ.errorCarga.ranking} alReintentar={reintentar} />
			</PlantillaEstudiante>
		);
	}

	// Al cambiar el anonimato la tabla se vuelve a leer sin quitarla de la pantalla.
	if (datos === null) {
		return (
			<PlantillaEstudiante>
				<IndicadorCarga />
			</PlantillaEstudiante>
		);
	}

	const { alias } = datos.participacion;
	const esAnonimo = esAnonimoGuardado === null ? datos.participacion.anonimo : esAnonimoGuardado;

	return (
		<PlantillaEstudiante>
			<ContenidoRanking ranking={datos}>
				<TarjetaAnonimato
					alias={alias}
					esAnonimo={esAnonimo}
					estaGuardando={estaGuardando}
					tieneError={tieneError}
					alCambiar={() => cambiar(!esAnonimo)}
				/>
			</ContenidoRanking>
		</PlantillaEstudiante>
	);
}
