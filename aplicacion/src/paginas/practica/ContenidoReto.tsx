/**
 * @file ContenidoReto.tsx
 * @description El reto en pantalla: a la izquierda la pregunta y a la derecha la mascota o el resultado.
 * @requerimientos RF-08, RF-09, RF-10, RF-23, RF-50 | HU-08, HU-09, HU-15
 */
import { useState } from 'react';

import { FragmentoCodigo } from '../../componentes/dominio/FragmentoCodigo';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { ListaOpciones } from './ListaOpciones';
import { PanelEnvio } from './PanelEnvio';
import { TarjetaResultado } from './TarjetaResultado';

import type { Modo } from '../../tipos/practica';
import type { EstadoPractica, RespuestaEnviarRespuesta, RetoPublico } from '../../tipos/retos';

import estilos from './ContenidoReto.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsContenidoReto {
	reto: RetoPublico;
	modo: Modo;
	estado: EstadoPractica;
	respuesta: RespuestaEnviarRespuesta | null;
	alEnviar: (opcionElegida: number | null) => void;
	alTerminar: () => void;
	alSiguiente: () => void;
}

export function ContenidoReto({
	reto,
	modo,
	estado,
	respuesta,
	alEnviar,
	alTerminar,
	alSiguiente,
}: PropsContenidoReto) {
	const [opcionElegida, setOpcionElegida] = useState<number | null>(null);

	// Al reintentar puede no haber opción, si lo que se envió fue que se agotó el tiempo.
	const puedeEnviar = estado === 'error_envio' || (estado === 'pregunta' && opcionElegida !== null);

	return (
		<div className={respuesta === null ? estilos.contenido : estilos.contenidoResultado}>
			<section className={estilos.pregunta}>
				<h2 className={estilos.enunciado}>{reto.enunciado}</h2>
				{reto.fragmentoCodigo !== null && <FragmentoCodigo codigo={reto.fragmentoCodigo} />}
				{respuesta === null && <p className={estilos.instruccion}>{TEXTOS.eligeRespuesta}</p>}
				<ListaOpciones
					reto={reto}
					opcionElegida={opcionElegida}
					respuesta={respuesta}
					estaBloqueada={estado !== 'pregunta'}
					alElegir={setOpcionElegida}
				/>
			</section>
			{respuesta === null && (
				<PanelEnvio
					modo={modo}
					estado={estado}
					puedeEnviar={puedeEnviar}
					alEnviar={() => alEnviar(opcionElegida)}
				/>
			)}
			{respuesta !== null && (
				<TarjetaResultado modo={modo} respuesta={respuesta} alTerminar={alTerminar} alSiguiente={alSiguiente} />
			)}
		</div>
	);
}
