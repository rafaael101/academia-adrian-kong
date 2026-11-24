/**
 * @file PaginaCreaTuPerfil.tsx
 * @description Pantalla donde el estudiante nuevo elige su semestre y sus áreas de interés antes de llegar a Inicio.
 * @requerimientos RF-03, RF-04, RF-49, RI-06 | HU-01, HU-03
 */
import { useState } from 'react';

import { Aviso } from '../../componentes/base/Aviso';
import { Boton } from '../../componentes/base/Boton';
import { BarraSuperior } from '../../componentes/dominio/BarraSuperior';
import { SEMESTRES } from '../../constantes/reglasJuego';
import { RUTAS } from '../../constantes/rutas';
import { TEXTOS_INTERFAZ } from '../../constantes/textosInterfaz';
import { useGuardarPerfil } from '../../hooks/useGuardarPerfil';
import { useSesion } from '../../hooks/useSesion';
import { elegirArea } from '../../logica/elegirArea';
import { BurbujaBienvenida } from './BurbujaBienvenida';
import { ListaAreas } from './ListaAreas';
import { OpcionPerfil } from './OpcionPerfil';

import type { Area } from '../../tipos/perfil';

import estilos from './PaginaCreaTuPerfil.module.css';

const TEXTOS = TEXTOS_INTERFAZ.creaTuPerfil;

export function PaginaCreaTuPerfil() {
	const { cerrarSesion } = useSesion();
	const { estaGuardando, tieneError, guardar } = useGuardarPerfil();
	const [semestre, setSemestre] = useState<number | null>(null);
	const [areas, setAreas] = useState<string[]>([]);
	const [estaIndeciso, setEstaIndeciso] = useState(false);
	const [debeElegirSemestre, setDebeElegirSemestre] = useState(false);
	const [areaRechazada, setAreaRechazada] = useState<Area | null>(null);

	const textoAviso = obtenerTextoAviso(areaRechazada, debeElegirSemestre, tieneError);
	// El botón dice "Reintentar" solo mientras se ve el aviso de que el perfil no se guardó.
	const esReintento = tieneError && areaRechazada === null;

	function manejarSemestre(semestreElegido: number) {
		setSemestre(semestreElegido);
		setDebeElegirSemestre(false);
	}

	function manejarArea(area: Area) {
		const areasNuevas = elegirArea(areas, area.id);
		if (areasNuevas === null) {
			setAreaRechazada(area);
			setDebeElegirSemestre(false);
			return;
		}
		setAreas(areasNuevas);
		setEstaIndeciso(false);
		setAreaRechazada(null);
	}

	function manejarAunNoSe() {
		setEstaIndeciso(!estaIndeciso);
		setAreas([]);
		setAreaRechazada(null);
	}

	function manejarEmpezar() {
		setAreaRechazada(null);
		if (semestre === null) {
			setDebeElegirSemestre(true);
			return;
		}
		guardar(semestre, areas);
	}

	return (
		<>
			<BarraSuperior destinoLogo={RUTAS.creaTuPerfil}>
				<Boton variante="texto" alPulsar={cerrarSesion}>
					{TEXTOS_INTERFAZ.sesion.cerrarSesion}
				</Boton>
			</BarraSuperior>
			<main className={estilos.pagina}>
				<aside>
					<BurbujaBienvenida />
					<img className={estilos.mascota} src="/imagenes/mascota-platanos.png" alt="" />
				</aside>
				<section className={estilos.panel}>
					<h1 className={estilos.titulo}>{TEXTOS.titulo}</h1>

					<div className={estilos.encabezado}>
						<h2 className={estilos.pregunta}>{TEXTOS.preguntaSemestre}</h2>
						<p className={estilos.detalle}>{TEXTOS.obligatorio}</p>
					</div>
					<div className={estilos.semestres}>
						{SEMESTRES.map((opcion) => (
							<OpcionPerfil
								key={opcion}
								forma="semestre"
								texto={`${opcion}${TEXTOS.sufijoSemestre}`}
								estado={opcion === semestre ? 'elegida' : 'normal'}
								alPulsar={() => manejarSemestre(opcion)}
							/>
						))}
					</div>

					<div className={estilos.encabezado}>
						<h2 className={estilos.pregunta}>{TEXTOS.preguntaAreas}</h2>
						<p className={estilos.detalle}>{`${TEXTOS.contadorAreas} ${areas.length}.`}</p>
					</div>
					<ListaAreas
						areasElegidas={areas}
						areaRechazada={areaRechazada}
						estaIndeciso={estaIndeciso}
						alPulsarArea={manejarArea}
						alPulsarAunNoSe={manejarAunNoSe}
					/>
					<p className={estilos.nota}>{TEXTOS.notaAunNoSe}</p>

					<div className={estilos.pie}>
						{textoAviso !== null && (
							<div className={estilos.aviso}>
								<Aviso texto={textoAviso} />
							</div>
						)}
						<Boton variante="primario" estaDeshabilitado={estaGuardando} alPulsar={manejarEmpezar}>
							{esReintento ? TEXTOS.reintentar : TEXTOS.empezar}
						</Boton>
					</div>
				</section>
			</main>
		</>
	);
}

// Solo se ve un aviso a la vez. Los de validación van primero porque, si existen junto con el error de
// guardado, aparecieron después de él: se borran cada vez que se pulsa el botón de guardar.
function obtenerTextoAviso(
	areaRechazada: Area | null,
	debeElegirSemestre: boolean,
	tieneError: boolean,
): string | null {
	if (areaRechazada !== null) {
		return `${TEXTOS.maximoAreas} ${areaRechazada.nombre}.`;
	}
	if (debeElegirSemestre) {
		return TEXTOS.faltaSemestre;
	}
	if (tieneError) {
		return TEXTOS.noGuardado;
	}
	return null;
}
