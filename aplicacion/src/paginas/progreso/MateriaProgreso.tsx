/**
 * @file MateriaProgreso.tsx
 * @description Progreso de una materia y, al abrirla, el de sus temas practicados.
 * @requerimientos RF-17, RC-06 | HU-23
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularProgresoMateria } from '../../logica/calcularProgresoMateria';
import { TablaProgreso } from './TablaProgreso';

import type { Materia, Tema } from '../../tipos/catalogo';
import type { ResumenProgreso, TemaUsuario } from '../../tipos/progreso';

import estilos from './MateriaProgreso.module.css';

const TEXTOS = TEXTOS_INTERFAZ.progreso;

interface PropsMateriaProgreso {
	materia: Materia;
	temas: Tema[];
	temasUsuario: TemaUsuario[];
	estaAbierta: boolean;
	alPulsar: () => void;
}

export function MateriaProgreso({ materia, temas, temasUsuario, estaAbierta, alPulsar }: PropsMateriaProgreso) {
	if (temasUsuario.length === 0) {
		return (
			<div className={estilos.barra}>
				<span className={estilos.nombre}>{materia.nombre}</span>
				<span className={estilos.resumen}>{TEXTOS.sinPractica}</span>
			</div>
		);
	}

	const resumen = calcularProgresoMateria(temasUsuario, materia);
	const temasSinPractica = resumen.totalTemas - resumen.temasPracticados;

	return (
		<section>
			<button
				type="button"
				className={estaAbierta ? estilos.barraAbierta : estilos.barraBoton}
				aria-expanded={estaAbierta}
				onClick={alPulsar}
			>
				<span className={estaAbierta ? estilos.flechaAbajo : estilos.flechaDerecha} />
				<span className={estilos.nombre}>{materia.nombre}</span>
				<span className={estilos.resumen}>{escribirResumen(resumen)}</span>
			</button>
			{estaAbierta && (
				<div className={estilos.detalle}>
					<TablaProgreso temas={temas} temasUsuario={temasUsuario} />
					{temasSinPractica > 0 && (
						<p className={estilos.sinPractica}>{escribirSinPractica(temasSinPractica)}</p>
					)}
				</div>
			)}
		</section>
	);
}

function escribirResumen(resumen: ResumenProgreso): string {
	const puntos = `${resumen.akPoints} ${TEXTOS.akPoints}`;
	const dificil = `${resumen.temasDificil} ${TEXTOS.de} ${resumen.totalTemas} ${TEXTOS.enDificil}`;
	if (resumen.porcentaje === null) {
		return `${puntos} · ${dificil}`;
	}
	return `${puntos} · ${dificil} · ${resumen.porcentaje} ${TEXTOS.porcentajeAciertos}`;
}

function escribirSinPractica(cantidad: number): string {
	if (cantidad === 1) {
		return TEXTOS.unTemaSinPractica;
	}
	return `${cantidad} ${TEXTOS.temasSinPractica}`;
}
