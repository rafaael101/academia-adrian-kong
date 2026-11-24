/**
 * @file TarjetaMateria.tsx
 * @description Tarjeta de una materia con su área y su número de temas; lleva a la pantalla Materia.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { Link } from 'react-router';

import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { escribirConteo } from '../../logica/escribirConteo';
import { NombreArea } from './NombreArea';
import { RecuadroArea } from './RecuadroArea';

import type { Materia } from '../../tipos/catalogo';

import estilos from './TarjetaMateria.module.css';

const TEXTOS = TEXTOS_INTERFAZ.catalogo;

interface PropsTarjetaMateria {
	materia: Materia;
}

export function TarjetaMateria({ materia }: PropsTarjetaMateria) {
	return (
		<Link to={`${RUTAS.materias}/${materia.id}`} className={estilos.tarjeta}>
			<div className={estilos.recuadro}>
				<RecuadroArea areaId={materia.areaId} />
			</div>
			<div className={estilos.cuerpo}>
				<div className={estilos.area}>
					<NombreArea areaId={materia.areaId} />
				</div>
				<h3 className={estilos.nombre}>{materia.nombre}</h3>
				<p className={estilos.practica}>{TEXTOS.sinPractica}</p>
				<p className={estilos.temas}>{escribirConteo(materia.totalTemas, TEXTOS.tema, TEXTOS.temas)}</p>
			</div>
		</Link>
	);
}
