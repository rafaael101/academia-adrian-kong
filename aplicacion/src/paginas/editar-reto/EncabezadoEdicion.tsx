/**
 * @file EncabezadoEdicion.tsx
 * @description Encabezado de Editar reto: migas con el nombre de la materia, título, materia, unidad y tema, y las
 * etiquetas de solo lectura del reto.
 * @requerimientos RF-18 | HU-29
 */
import { Etiqueta } from '../../componentes/base/Etiqueta';
import { IndicadorDificultad } from '../../componentes/base/IndicadorDificultad';
import { Migas } from '../../componentes/base/Migas';
import { crearRutaRetosMateria } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { formatearTiempo } from '../../logica/formatearTiempo';

import type { Materia, Tema } from '../../tipos/catalogo';
import type { RetoDocente } from '../../tipos/docente';

import estilos from './EncabezadoEdicion.module.css';

const TEXTOS = TEXTOS_INTERFAZ.editarReto;
const TEXTOS_RETO = TEXTOS_INTERFAZ.retosMateria;

interface PropsEncabezadoEdicion {
	materia: Materia;
	temas: Tema[];
	reto: RetoDocente;
}

export function EncabezadoEdicion({ materia, temas, reto }: PropsEncabezadoEdicion) {
	const unidad = materia.unidades.find((opcion) => opcion.id === reto.unidadId);
	const tema = temas.find((opcion) => opcion.id === reto.temaId);
	const partes = [materia.nombre];
	if (unidad !== undefined) {
		partes.push(`${TEXTOS.prefijoUnidad} ${unidad.orden}`);
	}
	if (tema !== undefined) {
		partes.push(tema.nombre);
	}

	return (
		<header className={estilos.encabezado}>
			<Migas texto={materia.nombre} destino={crearRutaRetosMateria(materia.id)} />
			<div className={estilos.fila}>
				<div>
					<h1 className={estilos.titulo}>{TEXTOS.titulo}</h1>
					<p className={estilos.subtitulo}>{partes.join(' · ')}</p>
				</div>
				<div className={estilos.etiquetas}>
					<Etiqueta esVerde={reto.estado === 'revisado'}>{TEXTOS_RETO.estados[reto.estado]}</Etiqueta>
					<Etiqueta>{TEXTOS_RETO.formatos[reto.formato]}</Etiqueta>
					<Etiqueta>{TEXTOS_RETO.modalidades[reto.modalidad]}</Etiqueta>
					<Etiqueta>
						<IndicadorDificultad dificultad={reto.dificultad} />
					</Etiqueta>
					<Etiqueta>
						<img className={estilos.reloj} src="/iconos/reloj.svg" alt="" />
						{formatearTiempo(reto.tiempoEstimadoSeg)}
					</Etiqueta>
				</div>
			</div>
		</header>
	);
}
