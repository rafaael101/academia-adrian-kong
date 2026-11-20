/**
 * @file ErrorCarga.tsx
 * @description Error al cargar una pantalla, con el botón que repite la carga.
 * @requerimientos RI-05 | transversal
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { Boton } from './Boton';

import estilos from './ErrorCarga.module.css';

const TEXTOS = TEXTOS_INTERFAZ.errorCarga;

interface PropsErrorCarga {
	texto: string;
	alReintentar: () => void;
}

export function ErrorCarga({ texto, alReintentar }: PropsErrorCarga) {
	return (
		<div className={estilos.error} role="alert">
			<p>{`${texto} ${TEXTOS.revisaConexion}`}</p>
			<Boton variante="secundario" alPulsar={alReintentar}>
				{TEXTOS.reintentar}
			</Boton>
		</div>
	);
}
