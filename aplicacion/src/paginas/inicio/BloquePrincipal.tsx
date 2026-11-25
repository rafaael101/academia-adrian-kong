/**
 * @file BloquePrincipal.tsx
 * @description Bloque de Inicio con "Jugar": la última práctica o la invitación al primer reto.
 * @requerimientos RF-44 | HU-07
 */
import { useNavigate } from 'react-router';

import { Boton } from '../../componentes/base/Boton';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { TarjetaPractica } from './TarjetaPractica';

import type { ResumenPractica } from '../../hooks/useUltimaPractica';
import type { Materia } from '../../tipos/catalogo';

import estilos from './BloquePrincipal.module.css';

const TEXTOS = TEXTOS_INTERFAZ.inicio;

interface PropsBloquePrincipal {
	resumen: ResumenPractica | null;
	primeraMateria: Materia;
	diasRacha: number;
}

export function BloquePrincipal({ resumen, primeraMateria, diasRacha }: PropsBloquePrincipal) {
	const navegar = useNavigate();
	const diasSeguidos = diasRacha === 1 ? TEXTOS.diaSeguido : TEXTOS.diasSeguidos;

	function manejarJugar() {
		if (resumen === null) {
			navegar(`${RUTAS.materias}/${primeraMateria.id}`);
			return;
		}
		// La marca viaja en el estado de navegación y no en la ruta, para que la precarga se use una sola vez.
		navegar(`${RUTAS.materias}/${resumen.practica.materiaId}`, { state: { debePrecargar: true } });
	}

	return (
		<section className={estilos.bloque}>
			<div className={estilos.textos}>
				{resumen === null && (
					<>
						<h1 className={estilos.titulo}>{TEXTOS.primerReto}</h1>
						<p className={estilos.texto}>{TEXTOS.eligeMateria}</p>
					</>
				)}
				{resumen !== null && diasRacha > 0 && (
					<h1 className={estilos.titulo}>{`${TEXTOS.llevas} ${diasRacha} ${diasSeguidos}`}</h1>
				)}
				{resumen !== null && <TarjetaPractica resumen={resumen} />}
				<Boton variante="primario" alPulsar={manejarJugar}>
					{TEXTOS.jugar}
				</Boton>
			</div>
			<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
		</section>
	);
}
