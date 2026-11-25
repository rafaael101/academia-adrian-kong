/**
 * @file TarjetaMateria.tsx
 * @description Tarjeta de una materia con su área y su número de temas; lleva a la pantalla Materia.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { Link } from 'react-router';

import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { calcularProgresoMateria } from '../../logica/calcularProgresoMateria';
import { escribirConteo } from '../../logica/escribirConteo';
import { NombreArea } from './NombreArea';
import { RecuadroArea } from './RecuadroArea';

import type { Materia } from '../../tipos/catalogo';
import type { TemaUsuario } from '../../tipos/progreso';

import estilos from './TarjetaMateria.module.css';

const TEXTOS = TEXTOS_INTERFAZ.catalogo;

interface PropsTarjetaMateria {
	materia: Materia;
	temasUsuario: TemaUsuario[];
}

export function TarjetaMateria({ materia, temasUsuario }: PropsTarjetaMateria) {
	const progreso = calcularProgresoMateria(temasUsuario, materia);
	const tienePractica = progreso.temasPracticados > 0;
	const totalTemas = escribirConteo(materia.totalTemas, TEXTOS.tema, TEXTOS.temas);
	const temasDificil = `${progreso.temasDificil} ${TEXTOS.de} ${progreso.totalTemas} ${TEXTOS.temasDificil}`;

	return (
		<Link to={`${RUTAS.materias}/${materia.id}`} className={estilos.tarjeta}>
			<div className={estilos.recuadro}>
				<RecuadroArea areaId={materia.areaId} materiaId={materia.id} />
			</div>
			<div className={estilos.cuerpo}>
				<div className={estilos.area}>
					<NombreArea areaId={materia.areaId} />
				</div>
				<h3 className={estilos.nombre}>{materia.nombre}</h3>
				<p className={estilos.practica}>
					{tienePractica ? `${progreso.akPoints} ${TEXTOS.akPoints}` : TEXTOS.sinPractica}
				</p>
				<p className={estilos.temas}>{tienePractica ? temasDificil : totalTemas}</p>
			</div>
		</Link>
	);
}
