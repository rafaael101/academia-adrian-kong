/**
 * @file ContenidoReto.tsx
 * @description El reto en pantalla: enunciado, código, opciones y la columna de la mascota.
 * @requerimientos RF-08, RF-23 | HU-08, HU-15
 */
import { useState } from 'react';

import { Boton } from '../../componentes/base/Boton';
import { FragmentoCodigo } from '../../componentes/dominio/FragmentoCodigo';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { GloboMascota } from './GloboMascota';
import { ListaOpciones } from './ListaOpciones';

import type { RetoPublico } from '../../tipos/retos';

import estilos from './ContenidoReto.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsContenidoReto {
	reto: RetoPublico;
}

export function ContenidoReto({ reto }: PropsContenidoReto) {
	const [opcionElegida, setOpcionElegida] = useState<number | null>(null);

	// TODO(AAK-54): Enviar la respuesta. Mientras tanto el botón está deshabilitado.
	function manejarEnvio() {}

	return (
		<div className={estilos.contenido}>
			<section className={estilos.pregunta}>
				<h2 className={estilos.enunciado}>{reto.enunciado}</h2>
				{reto.fragmentoCodigo !== null && <FragmentoCodigo codigo={reto.fragmentoCodigo} />}
				<p className={estilos.instruccion}>{TEXTOS.eligeRespuesta}</p>
				<ListaOpciones reto={reto} opcionElegida={opcionElegida} alElegir={setOpcionElegida} />
			</section>
			<aside className={estilos.lateral}>
				<GloboMascota texto={TEXTOS.globoNormal} />
				<div className={estilos.enviar}>
					<Boton variante="primario" estaDeshabilitado alPulsar={manejarEnvio}>
						{TEXTOS.enviar}
					</Boton>
				</div>
			</aside>
		</div>
	);
}
