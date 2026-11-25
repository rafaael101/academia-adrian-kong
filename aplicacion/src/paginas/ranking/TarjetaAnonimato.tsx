/**
 * @file TarjetaAnonimato.tsx
 * @description Interruptor de la participación anónima con su texto y su error.
 * @requerimientos RF-31, RNF-08 | HU-26
 */
import { Aviso } from '../../componentes/base/Aviso';
import { Boton } from '../../componentes/base/Boton';
import { Interruptor } from '../../componentes/base/Interruptor';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';

import estilos from './TarjetaAnonimato.module.css';

const TEXTOS = TEXTOS_INTERFAZ.ranking;

interface PropsTarjetaAnonimato {
	alias: string;
	esAnonimo: boolean;
	estaGuardando: boolean;
	tieneError: boolean;
	alCambiar: () => void;
}

export function TarjetaAnonimato({ alias, esAnonimo, estaGuardando, tieneError, alCambiar }: PropsTarjetaAnonimato) {
	return (
		<section className={estilos.tarjeta}>
			<div className={estilos.encabezado}>
				<h2 className={estilos.titulo}>{TEXTOS.participacionAnonima}</h2>
				<Interruptor
					nombre={TEXTOS.participacionAnonima}
					estaEncendido={esAnonimo}
					estaDeshabilitado={estaGuardando}
					alCambiar={alCambiar}
				/>
			</div>
			<p className={estilos.texto}>{`${esAnonimo ? TEXTOS.activada : TEXTOS.desactivada} ${alias}.`}</p>
			{tieneError && (
				<div className={estilos.error}>
					<Aviso texto={TEXTOS.noCambiado} />
					<Boton variante="secundario" alPulsar={alCambiar}>
						{TEXTOS.reintentar}
					</Boton>
				</div>
			)}
		</section>
	);
}
