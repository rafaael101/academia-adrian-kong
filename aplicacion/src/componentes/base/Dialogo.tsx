/**
 * @file Dialogo.tsx
 * @description Diálogo que pide confirmar una salida. La equis hace lo mismo que el botón de seguir.
 * @requerimientos RI-05 | transversal
 */
import { Boton } from './Boton';

import type { ReactNode } from 'react';

import estilos from './Dialogo.module.css';

interface PropsDialogo {
	titulo: string;
	texto: string;
	textoSeguir: string;
	textoSalir?: string;
	alSeguir: () => void;
	alSalir?: () => void;
	children?: ReactNode;
}

export function Dialogo({ titulo, texto, textoSeguir, textoSalir, alSeguir, alSalir, children }: PropsDialogo) {
	return (
		<div className={estilos.velo}>
			<div className={estilos.dialogo} role="dialog" aria-modal="true" aria-label={titulo}>
				<div className={estilos.encabezado}>
					<h2 className={estilos.titulo}>{titulo}</h2>
					<button type="button" className={estilos.cerrar} aria-label={textoSeguir} onClick={alSeguir}>
						<img src="/iconos/cerrar.svg" alt="" />
					</button>
				</div>
				{children}
				<p className={estilos.texto}>{texto}</p>
				<div className={estilos.botones}>
					{alSalir !== undefined && (
						<Boton variante="secundario" alPulsar={alSalir}>
							{textoSalir}
						</Boton>
					)}
					<Boton variante="primario" alPulsar={alSeguir}>
						{textoSeguir}
					</Boton>
				</div>
			</div>
		</div>
	);
}
