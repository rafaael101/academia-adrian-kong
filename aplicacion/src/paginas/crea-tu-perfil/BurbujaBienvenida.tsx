/**
 * @file BurbujaBienvenida.tsx
 * @description Burbuja de diálogo con la que la mascota da la bienvenida al estudiante nuevo.
 * @requerimientos RF-04, RF-49 | HU-03
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import estilos from './BurbujaBienvenida.module.css';

const TEXTOS = TEXTOS_INTERFAZ.creaTuPerfil;

export function BurbujaBienvenida() {
	return (
		<div className={estilos.burbuja}>
			<h2 className={estilos.titulo}>{TEXTOS.bienvenida}</h2>
			<p className={estilos.texto}>{TEXTOS.presentacion}</p>
			<div className={estilos.punta} />
		</div>
	);
}
