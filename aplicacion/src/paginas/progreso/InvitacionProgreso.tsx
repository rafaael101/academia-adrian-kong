/**
 * @file InvitacionProgreso.tsx
 * @description Invitación a resolver el primer reto cuando todavía no hay progreso.
 * @requerimientos RF-17 | HU-23
 */
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import estilos from './InvitacionProgreso.module.css';

const TEXTOS = TEXTOS_INTERFAZ.progreso;

export function InvitacionProgreso() {
	return (
		<section className={estilos.invitacion}>
			<h1 className={estilos.titulo}>{TEXTOS.vacioTitulo}</h1>
			<p className={estilos.texto}>{TEXTOS.vacioTexto}</p>
		</section>
	);
}
