/**
 * @file EncabezadoMateria.tsx
 * @description Color, área, semestre, nombre y número de unidades y temas de una materia.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { NombreArea } from '../../componentes/dominio/NombreArea';
import { RecuadroArea } from '../../componentes/dominio/RecuadroArea';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularProgresoMateria } from '../../logica/calcularProgresoMateria';
import { escribirConteo } from '../../logica/escribirConteo';

import type { Materia } from '../../tipos/catalogo';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './EncabezadoMateria.module.css';

const TEXTOS = TEXTOS_INTERFAZ.materia;

interface PropsEncabezadoMateria {
	materia: Materia;
	temasUsuario: TemaUsuario[];
}

export function EncabezadoMateria({ materia, temasUsuario }: PropsEncabezadoMateria) {
	const semestre = materia.optativa ? TEXTOS.optativa : `${materia.semestre}${TEXTOS.sufijoSemestre}`;
	const unidades = escribirConteo(materia.unidades.length, TEXTOS.unidad, TEXTOS.unidades);
	const temas = escribirConteo(materia.totalTemas, TEXTOS_INTERFAZ.catalogo.tema, TEXTOS_INTERFAZ.catalogo.temas);

	const progreso = calcularProgresoMateria(temasUsuario, materia);
	const tienePractica = progreso.temasPracticados > 0;
	const puntos = `${progreso.akPoints} ${TEXTOS.puntosMateria}`;
	const dificil = `${progreso.temasDificil} ${TEXTOS.de} ${progreso.totalTemas} ${TEXTOS.temasDificil}`;

	return (
		<header className={estilos.encabezado}>
			<div className={estilos.recuadro}>
				<RecuadroArea areaId={materia.areaId} materiaId={materia.id} />
			</div>
			<div className={estilos.textos}>
				<NombreArea areaId={materia.areaId} detalle={` · ${semestre}`} />
				<h1 className={estilos.nombre}>{materia.nombre}</h1>
				<p className={estilos.conteos}>
					{tienePractica ? `${puntos} · ${dificil} · ${unidades}` : `${unidades} · ${temas}`}
				</p>
			</div>
		</header>
	);
}
