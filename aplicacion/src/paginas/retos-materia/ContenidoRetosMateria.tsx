/**
 * @file ContenidoRetosMateria.tsx
 * @description Contenido de Retos de la materia: encabezado, retos por unidad y tema y el panel "Mostrar retos". Cuando
 * el filtro no deja ningún reto de la materia, en lugar del acordeón se ve un texto.
 * @requerimientos RF-43 | HU-29
 */
import { useState } from 'react';

import { Migas } from '../../componentes/base/Migas';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { contarRetos } from '../../logica/contarRetos';
import { filtrarRetos } from '../../logica/filtrarRetos';
import { AcordeonRetos } from './AcordeonRetos';
import { EncabezadoRetosMateria } from './EncabezadoRetosMateria';
import { PanelFiltros } from './PanelFiltros';

import type { Materia, Tema } from '../../tipos/catalogo';
import type { FiltroEstados, RetoDocente } from '../../tipos/docente';

import estilos from './ContenidoRetosMateria.module.css';

const TEXTOS = TEXTOS_INTERFAZ.retosMateria;

interface PropsContenidoRetosMateria {
	materia: Materia;
	temas: Tema[];
	retos: RetoDocente[];
	// El tema del reto recién guardado, que empieza abierto; null si no se viene de guardar.
	temaGuardado: string | null;
}

export function ContenidoRetosMateria({ materia, temas, retos, temaGuardado }: PropsContenidoRetosMateria) {
	const [filtro, setFiltro] = useState<FiltroEstados>({ sinRevisar: true, revisados: true });

	const conteo = contarRetos(retos);
	const mensaje = elegirMensaje(filtro, conteo.total, filtrarRetos(retos, filtro).length);

	return (
		<div className={estilos.pagina}>
			<div className={estilos.principal}>
				<Migas texto={TEXTOS.migas} destino={RUTAS.misMaterias} />
				<EncabezadoRetosMateria materia={materia} conteo={conteo} />
				{mensaje !== null && <p className={estilos.mensaje}>{mensaje}</p>}
				{/* Se oculta en lugar de quitarse, para que conserve las unidades y los temas abiertos. */}
				<div hidden={mensaje !== null}>
					<AcordeonRetos
						materia={materia}
						temas={temas}
						retos={retos}
						filtro={filtro}
						temaGuardado={temaGuardado}
					/>
				</div>
			</div>
			<PanelFiltros filtro={filtro} conteo={conteo} alCambiar={setFiltro} />
		</div>
	);
}

// Regresa null cuando se debe ver el acordeón.
function elegirMensaje(filtro: FiltroEstados, total: number, visibles: number): string | null {
	if (!filtro.sinRevisar && !filtro.revisados) {
		return TEXTOS.sinCasillas;
	}
	// Con las dos casillas marcadas siempre hay retos visibles, así que aquí solo hay una marcada.
	if (total > 0 && visibles === 0) {
		if (filtro.sinRevisar) {
			return TEXTOS.sinRevisarVacio;
		}
		return TEXTOS.revisadosVacio;
	}
	return null;
}
