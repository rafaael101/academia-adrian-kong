/**
 * @file PanelEnvio.tsx
 * @description La mascota y el botón para enviar la respuesta, con el aviso si el envío falla.
 * @requerimientos RF-09, RF-11, RF-50 | HU-09, HU-10
 */
import { Aviso } from '../../componentes/base/Aviso';
import { Boton } from '../../componentes/base/Boton';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { GloboMascota } from './GloboMascota';

import type { Modo } from '../../tipos/practica';
import type { EstadoPractica } from '../../tipos/retos';

import estilos from './PanelEnvio.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsPanelEnvio {
	modo: Modo;
	estado: EstadoPractica;
	puedeEnviar: boolean;
	alEnviar: () => void;
}

export function PanelEnvio({ modo, estado, puedeEnviar, alEnviar }: PropsPanelEnvio) {
	const tieneError = estado === 'error_envio';

	return (
		<aside className={estilos.panel}>
			<GloboMascota texto={modo === 'normal' ? TEXTOS.globoNormal : TEXTOS.globoEntrenamiento} />
			<div className={estilos.enviar}>
				{tieneError && <Aviso texto={TEXTOS.noEnviado} />}
				<Boton
					variante="primario"
					estaDeshabilitado={estado === 'enviando' || !puedeEnviar}
					alPulsar={alEnviar}
				>
					{tieneError ? TEXTOS.reintentar : TEXTOS.enviar}
				</Boton>
			</div>
		</aside>
	);
}
