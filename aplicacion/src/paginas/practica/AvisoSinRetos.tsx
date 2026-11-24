/**
 * @file AvisoSinRetos.tsx
 * @description Aviso de que los temas elegidos no tienen retos de la modalidad.
 * @requerimientos RF-08 | HU-08
 */
import { Boton } from '../../componentes/base/Boton';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import estilos from './AvisoSinRetos.module.css';

const TEXTOS = TEXTOS_INTERFAZ.reto;

interface PropsAvisoSinRetos {
	alElegirTemas: () => void;
}

export function AvisoSinRetos({ alElegirTemas }: PropsAvisoSinRetos) {
	return (
		<div className={estilos.aviso}>
			<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
			<p className={estilos.texto}>{TEXTOS.sinRetos}</p>
			<Boton variante="primario" alPulsar={alElegirTemas}>
				{TEXTOS.elegirTemas}
			</Boton>
		</div>
	);
}
