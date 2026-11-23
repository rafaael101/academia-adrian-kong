/**
 * @file ColumnaJuego.tsx
 * @description Columna de Progreso con el nivel, las rachas y la nota.
 * @requerimientos RF-30 | HU-21, HU-23
 */
import { TarjetaNivel } from '../../componentes/dominio/TarjetaNivel';
import { TarjetaRacha } from '../../componentes/dominio/TarjetaRacha';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { JuegoEstudiante } from '../../tipos/juego';

import estilos from './ColumnaJuego.module.css';

const TEXTOS = TEXTOS_INTERFAZ.progreso;

interface PropsColumnaJuego {
	datosJuego: JuegoEstudiante;
}

export function ColumnaJuego({ datosJuego }: PropsColumnaJuego) {
	return (
		<aside className={estilos.columna}>
			<TarjetaNivel datosJuego={datosJuego} nota={TEXTOS.nivelNoBaja} />
			<TarjetaRacha racha={datosJuego.racha} rachaAciertos={datosJuego.rachaAciertos} />
			<p className={estilos.nota}>{TEXTOS.notaNormal}</p>
		</aside>
	);
}
