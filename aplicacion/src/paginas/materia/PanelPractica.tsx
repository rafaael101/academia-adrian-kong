/**
 * @file PanelPractica.tsx
 * @description Panel "Configura tu práctica": temas elegidos, modalidad, modo y el botón para empezar.
 * @requerimientos RF-06, RF-44 | HU-06, HU-07
 */
import { useState } from 'react';

import { Aviso } from '../../componentes/base/Aviso';
import { Boton } from '../../componentes/base/Boton';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useGuardarPractica } from '../../hooks/useGuardarPractica';
import { OpcionPractica } from './OpcionPractica';

import type { Tema } from '../../tipos/catalogo';
import type { SeleccionPractica } from '../../tipos/practica';

import estilos from './PanelPractica.module.css';

const TEXTOS = TEXTOS_INTERFAZ.panelPractica;

interface PropsPanelPractica {
	materiaId: string;
	temasElegidos: Tema[];
	seleccionInicial: SeleccionPractica;
	debeElegirTema: boolean;
	alFaltarTema: () => void;
}

export function PanelPractica({
	materiaId,
	temasElegidos,
	seleccionInicial,
	debeElegirTema,
	alFaltarTema,
}: PropsPanelPractica) {
	const { estaGuardando, tieneError, guardar } = useGuardarPractica();
	const [modalidad, setModalidad] = useState(seleccionInicial.modalidad);
	const [modo, setModo] = useState(seleccionInicial.modo);

	// Solo se ve un aviso a la vez, y el de elegir un tema va primero.
	const tieneAvisoError = tieneError && !debeElegirTema;

	function manejarEmpezar() {
		if (temasElegidos.length === 0) {
			alFaltarTema();
			return;
		}
		const temaIds = temasElegidos.map((tema) => tema.id);
		guardar({ materiaId, temaIds, modalidad, modo });
	}

	return (
		<aside className={estilos.panel}>
			<h2 className={estilos.titulo}>{TEXTOS.titulo}</h2>

			<h3 className={estilos.seccion}>{TEXTOS.temasElegidos}</h3>
			<div className={estilos.etiquetas}>
				{temasElegidos.map((tema) => (
					<span key={tema.id} className={estilos.etiqueta}>
						{tema.nombre}
					</span>
				))}
			</div>

			<h3 className={estilos.seccion}>{TEXTOS.modalidad}</h3>
			<div className={estilos.opciones}>
				<OpcionPractica
					titulo={TEXTOS.teoria}
					detalle={TEXTOS.detalleTeoria}
					estaElegida={modalidad === 'teoria'}
					alElegir={() => setModalidad('teoria')}
				/>
				<OpcionPractica
					titulo={TEXTOS.practica}
					detalle={TEXTOS.detallePractica}
					estaElegida={modalidad === 'practica'}
					alElegir={() => setModalidad('practica')}
				/>
			</div>

			<h3 className={estilos.seccion}>{TEXTOS.modo}</h3>
			<div className={estilos.opciones}>
				<OpcionPractica
					titulo={TEXTOS.normal}
					detalle={TEXTOS.detalleNormal}
					estaElegida={modo === 'normal'}
					alElegir={() => setModo('normal')}
				/>
				<OpcionPractica
					titulo={TEXTOS.entrenamiento}
					detalle={TEXTOS.detalleEntrenamiento}
					estaElegida={modo === 'entrenamiento'}
					alElegir={() => setModo('entrenamiento')}
				/>
			</div>

			<p className={estilos.nota}>{TEXTOS.nota}</p>
			{debeElegirTema && <Aviso texto={TEXTOS.faltaTema} />}
			{tieneAvisoError && <Aviso texto={TEXTOS.noGuardado} />}

			<div className={estilos.pie}>
				<Boton variante="primario" estaDeshabilitado={estaGuardando} alPulsar={manejarEmpezar}>
					{tieneAvisoError ? TEXTOS.reintentar : TEXTOS.empezar}
				</Boton>
			</div>
		</aside>
	);
}
