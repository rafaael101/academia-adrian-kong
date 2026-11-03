/**
 * @file PaginaCreaTuPerfil.tsx
 * @description Pantalla de llegada del estudiante sin perfil. Por ahora solo tiene el logo y el enlace para cerrar sesión.
 * @requerimientos RF-03, RI-06 | HU-01
 */
import { Boton } from '../../componentes/base/Boton';
import { BarraSuperior } from '../../componentes/dominio/BarraSuperior';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useSesion } from '../../hooks/useSesion';

export function PaginaCreaTuPerfil() {
	const { cerrarSesion } = useSesion();

	return (
		<>
			<BarraSuperior destinoLogo={RUTAS.creaTuPerfil}>
				<Boton variante="texto" alPulsar={cerrarSesion}>
					{TEXTOS_INTERFAZ.sesion.cerrarSesion}
				</Boton>
			</BarraSuperior>
			<main />
		</>
	);
}
