/**
 * @file PanelEnvio.tsx
 * @description La mascota y el botón para enviar la respuesta, con el aviso si el envío falla.
 * @requerimientos RF-09, RF-50 | HU-09
 */
import { Aviso } from '../../componentes/base/Aviso';
import { Boton } from '../../componentes/base/Boton';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { GloboMascota } from './GloboMascota';

import type { EstadoPractica } from '../../tipos/retos';

import estilos from './PanelEnvio.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsPanelEnvio {
	estado: EstadoPractica;
	puedeEnviar: boolean;
	alEnviar: () => void;
}

export function PanelEnvio({ estado, puedeEnviar, alEnviar }: PropsPanelEnvio) {
	const tieneError = estado === 'error_envio';

	return (
		<aside className={estilos.panel}>
			<GloboMascota texto={TEXTOS.globoNormal} />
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
