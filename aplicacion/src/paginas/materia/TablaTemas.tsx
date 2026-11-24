/**
 * @file TablaTemas.tsx
 * @description Temas de una unidad, en su orden, con las casillas para elegirlos.
 * @requerimientos RF-05, RF-06, RC-10 | HU-05, HU-06
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { FilaTema } from './FilaTema';

import type { Tema } from '../../tipos/catalogo';

import estilos from './TablaTemas.module.css';

const TEXTOS = TEXTOS_INTERFAZ.materia;

interface PropsTablaTemas {
	temas: Tema[];
	temaIds: string[];
	alPulsarTema: (tema: Tema) => void;
}

export function TablaTemas({ temas, temaIds, alPulsarTema }: PropsTablaTemas) {
	return (
		<table className={estilos.tabla}>
			<thead>
				<tr>
					<th className={estilos.casilla} />
					<th className={estilos.tema}>{TEXTOS.columnaTema}</th>
					<th className={estilos.dificultad}>{TEXTOS.columnaDificultad}</th>
					<th className={estilos.aciertos}>{TEXTOS.columnaAciertos}</th>
					<th className={estilos.retos}>{TEXTOS.columnaRetos}</th>
				</tr>
			</thead>
			<tbody>
				{temas.map((tema) => (
					<FilaTema
						key={tema.id}
						tema={tema}
						estaElegido={temaIds.includes(tema.id)}
						alPulsar={() => alPulsarTema(tema)}
					/>
				))}
			</tbody>
		</table>
	);
}
