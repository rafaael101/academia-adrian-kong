/**
 * @file LogroNivel.tsx
 * @description Aviso de logro que se abre sobre el resultado al subir de nivel.
 * @requerimientos RF-15 | HU-19
 */
import { Dialogo } from '../../componentes/base/Dialogo';
import { DistintivoNivel } from '../../componentes/dominio/DistintivoNivel';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularAvanceNivel } from '../../logica/calcularAvanceNivel';

import estilos from './LogroNivel.module.css';

const TEXTOS = TEXTOS_INTERFAZ.logro;

interface PropsLogroNivel {
	akPointsTotal: number;
	nivel: number;
	alCerrar: () => void;
}

export function LogroNivel({ akPointsTotal, nivel, alCerrar }: PropsLogroNivel) {
	const { faltan } = calcularAvanceNivel(akPointsTotal, nivel);
	const llevas = `${TEXTOS.llevas} ${akPointsTotal} ${TEXTOS.akPoints}`;
	const siguiente = `${TEXTOS.elNivel} ${nivel + 1} ${TEXTOS.estaA} ${faltan} ${TEXTOS.akPointsMas}`;

	return (
		<Dialogo
			titulo={TEXTOS.titulo}
			texto={`${llevas} ${siguiente}`}
			textoSeguir={TEXTOS.seguirJugando}
			alSeguir={alCerrar}
		>
			<div className={estilos.nivel}>
				<h3 className={estilos.titulo}>{`${TEXTOS.subisteNivel} ${nivel}`}</h3>
				<DistintivoNivel nivel={nivel} />
			</div>
			<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
		</Dialogo>
	);
}
