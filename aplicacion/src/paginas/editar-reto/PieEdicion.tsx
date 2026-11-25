/**
 * @file PieEdicion.tsx
 * @description Pie de Editar reto: la nota, "Cancelar" y "Guardar y marcar como revisado". Si el guardado falla, muestra
 * el error con "Reintentar"; los cambios siguen en pantalla.
 * @requerimientos RF-56 | HU-29
 */
import { Aviso } from '../../componentes/base/Aviso';
import { Boton } from '../../componentes/base/Boton';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import type { EstadoGuardado } from '../../tipos/docente';

import estilos from './PieEdicion.module.css';

const TEXTOS = TEXTOS_INTERFAZ.editarReto;

interface PropsPieEdicion {
	estadoGuardado: EstadoGuardado;
	alCancelar: () => void;
	alGuardar: () => void;
}

export function PieEdicion({ estadoGuardado, alCancelar, alGuardar }: PropsPieEdicion) {
	// Mientras se guarda, el botón se deshabilita para no enviar dos veces.
	const estaGuardando = estadoGuardado === 'guardando';

	return (
		<footer className={estilos.pie}>
			{estadoGuardado === 'error' && (
				<div className={estilos.error}>
					<Aviso texto={TEXTOS.errorGuardar} />
					<Boton variante="texto" alPulsar={alGuardar}>
						{TEXTOS.reintentar}
					</Boton>
				</div>
			)}
			<div className={estilos.acciones}>
				<p className={estilos.nota}>{TEXTOS.nota}</p>
				<Boton variante="secundario" alPulsar={alCancelar}>
					{TEXTOS.cancelar}
				</Boton>
				<Boton variante="primario" alPulsar={alGuardar} estaDeshabilitado={estaGuardando}>
					{TEXTOS.guardar}
				</Boton>
			</div>
		</footer>
	);
}
